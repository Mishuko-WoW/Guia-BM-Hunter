# -*- coding: utf-8 -*-
"""
Genera src/content/data/forever-bis-alternativas.json: para cada ranura del BiS pre-raid de Forever,
las mejores piezas ordenadas de mejor a peor para el Cazador BM a nivel 60 («si no puedes conseguir
la mejor…»). La pieza elegida de cada ranura sigue en forever-bis-equipo.json (editor local).

De dónde salen: los datos del addon Forever Leveling BiS instalado en el PC de Mishuko
(objetos, fuentes, pesos de estadística a nivel 60, valor de los efectos y bonus de conjunto,
calculados por el autor del addon con wowsims). Se puntúa igual que el addon: estadísticas ×
pesos + DPS y velocidad del arma + efectos. Sin JcJ (como el addon por defecto) y sin botín de banda.

Uso:  python scripts/gen-forever-alternativas.py
      (volver a ejecutarlo cuando se actualice el addon desde CurseForge)
Después: node scripts/gen-forever-catalogo.mjs <ids nuevos> y node scripts/gen-forever-objetos.mjs
(el script imprime los ids que faltan en el catálogo).
"""
import io
import json
import os
import re
import sys

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
ADDON = r"C:\World of Warcraft\_forever_\Interface\AddOns\ForeverLevelingBiS"
REPO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(REPO, 'src', 'content', 'data', 'forever-bis-alternativas.json')
EQUIPO = os.path.join(REPO, 'src', 'content', 'data', 'forever-bis-equipo.json')
CATALOGO = os.path.join(REPO, 'src', 'content', 'data', 'forever-bis-catalogo.json')
N_OPCIONES = 4  # alternativas por ranura (además de la elegida)

# Piezas fabricadas con materiales de banda (Núcleo fundido, Zul'Gurub…): no son pre-raid
CON_MATERIALES_DE_BANDA = {18282, 19163, 19157, 22191, 19685, 19687, 19690, 19688, 19689, 19686}


# ───────────────────────── lector de literales Lua ─────────────────────────
def lua(s, i=0):
    def ws(i):
        while i < len(s) and s[i] in ' \t\r\n':
            i += 1
        return i

    def val(i):
        i = ws(i)
        c = s[i]
        if c == '{':
            i += 1
            arr, d = [], {}
            while True:
                i = ws(i)
                if s[i] == '}':
                    return (d if d else arr), i + 1
                if s[i] == '[':
                    k, i = val(i + 1)
                    i = ws(i)
                    i = ws(i + 1)  # ]
                    v, i = val(i + 1)  # =
                    d[k] = v
                else:
                    m = re.match(r'[A-Za-z_]\w*\s*=(?!=)', s[i:])
                    if m:
                        v, i2 = val(i + m.end())
                        d[m.group(0).split('=')[0].strip()] = v
                        i = i2
                    else:
                        v, i = val(i)
                        arr.append(v)
                i = ws(i)
                if s[i] in ',;':
                    i += 1
        if c == '"':
            j, out = i + 1, ''
            while s[j] != '"':
                if s[j] == '\\':
                    out += s[j + 1]
                    j += 2
                else:
                    out += s[j]
                    j += 1
            return out, j + 1
        m = re.match(r'-?\d+(\.\d+)?', s[i:])
        if m:
            t = m.group(0)
            return (float(t) if '.' in t else int(t)), i + m.end()
        for w, v in (('true', True), ('false', False), ('nil', None)):
            if s.startswith(w, i):
                return v, i + len(w)
        raise ValueError(s[i:i + 40])

    return val(i)


def leer(archivo):
    return open(os.path.join(ADDON, archivo), encoding='utf-8').read()


def tabla(texto, nombre):
    return lua(texto, texto.index('{', texto.index(nombre)))[0]


# ───────────────────────── datos del addon ─────────────────────────
toc = leer('ForeverLevelingBiS.toc')
VERSION = re.search(r'## Version: (\S+)', toc).group(1)
items_txt = leer(r'Data\Items.lua')
GENERADO = re.search(r'generated = "([^"]+)"', items_txt).group(1)
ITEMS = tabla(items_txt, 'ns.Items =')

mw = leer(r'Data\ModelWeights.lua')
bloque = mw[mw.index('HUNTER = {'):]
bloque = bloque[bloque.index('beastmastery'):]
linea = next(l for l in bloque.split('\n') if 'upTo = 60' in l)
PESOS = lua(linea, linea.index('{', linea.index('stats =')))[0]
REF = lua(linea, linea.index('{', linea.index('speedRef =')))[0]

EFECTOS = {}
for m in re.finditer(r'\[(\d+)\] = \{ --[^\n]*\n(.*?)\n    \},', leer(r'Data\ItemEffects.lua'), re.S):
    h = re.search(r'HUNTER = \{ beastmastery = (\{[^}]*\})', m.group(2))
    if h:
        EFECTOS[int(m.group(1))] = lua(h.group(1))[0]

# Bonus de conjunto: el valor del conjunto completo (o de 2 piezas) se reparte entre sus piezas
CONJUNTO = {}
for m in re.finditer(r'\["([^"]+)"\] = \{ id = \d+, size = (\d+), items = \{ ([\d, ]+) \}, values = \{(.*?)\n    \} \},',
                     leer(r'Data\SetBonuses.lua'), re.S):
    h = re.search(r'HUNTER = \{ beastmastery = \{ (.*?) \}(?:, \w+ = |\s*\})', m.group(4))
    if not h:
        continue
    piezas = [int(x) for x in m.group(3).split(',')]
    escalones = {int(k): lua(v)[0] for k, v in re.findall(r'\[(\d)\] = (\{[^}]*\})', h.group(1))}
    if 2 in escalones:  # solo el bonus de 2 piezas: el más fácil de juntar en pre-raid
        for p in piezas:
            CONJUNTO[p] = (m.group(1), {k: v / 2 for k, v in escalones[2].items()})

nombres_txt = leer(r'Data\Names_esES.lua')
ES = {}
for seccion in ('item', 'quest', 'npc'):
    a = nombres_txt.index('\n' + seccion + ' = {')
    ES[seccion] = lua(nombres_txt, nombres_txt.index('{', a))[0]

ZONAS = {2017: 'Stratholme', 2057: 'Scholomance', 2557: 'La Masacre', 1583: 'Cumbre de Roca Negra',
         1584: 'Profundidades de Roca Negra', 33: 'Vega de Tuercespina', 2597: 'Valle de Alterac',
         28: 'Tierras de la Peste del Oeste', 139: 'Tierras de la Peste del Este', 618: 'Cuna del Invierno',
         490: "Cráter de Un'Goro", 361: 'Frondavil', 1377: 'Silithus', 16: 'Azshara', 357: 'Feralas',
         440: 'Tanaris', 46: 'Las Estepas Ardientes', 51: 'La Garganta de Fuego', 17: 'Los Baldíos',
         15: 'Marjal Revolcafango', 616: 'Monte Hyjal'}
PROFESION = {'Leatherworking': 'Peletería', 'Blacksmithing': 'Herrería', 'Engineering': 'Ingeniería',
             'Tailoring': 'Sastrería', 'Jewelcrafting': 'Joyería'}

# ───────────────────────── puntuación (como Scoring.lua) ─────────────────────────
RANGED = {15, 25, 26}


def puntos(iid, it):
    s = 0.0
    stats = dict(it.get('stats') or {})
    for k, v in (EFECTOS.get(iid) or {}).items():
        if isinstance(v, (int, float)):
            stats[k] = stats.get(k, 0) + v
    if iid in CONJUNTO:
        for k, v in CONJUNTO[iid][1].items():
            stats[k] = stats.get(k, 0) + v
    for k, v in stats.items():
        s += v * PESOS.get(k, 0)
    arma = it.get('weapon')
    if arma and arma.get('dps'):
        dist = it['slot'] in RANGED
        clave = 'rangedSpeed' if dist else 'speed'
        vel = (arma['speed'] - REF.get(clave, 2.8)) * 10 * PESOS[clave] if PESOS.get(clave) and arma.get('speed') else 0
        s += max(0, arma['dps'] * PESOS.get('rangedDps' if dist else 'dps', 0) + vel)
    return s


# ───────────────────────── qué puede llevar y conseguir ─────────────────────────
ARMAS_CAZADOR = {0, 1, 2, 3, 6, 7, 8, 10, 13, 15, 18}
PVP_FACCIONES = {509, 510, 729, 730, 889, 890}
PVP_VENDEDORES = {13216, 13217, 13218, 13219}
LADO_REP = {2798: 2, 2799: 1, 509: 1, 510: 2, 729: 2, 730: 1, 889: 2, 890: 1}
HONOR = 1792


def es_jcj(f):
    if f.get('type') != 'vendor':
        return False
    if f.get('repFaction') in PVP_FACCIONES or f.get('npcId') in PVP_VENDEDORES:
        return True
    return any(c.get('currency') == HONOR for c in (f.get('costs') or []))


def puede_llevar(iid, it):
    if iid in CON_MATERIALES_DE_BANDA or it.get('rand') or it.get('reqLevel', 0) > 60:
        return False
    if it.get('classMask') and not (it['classMask'] & 4):
        return False
    c, sc = it.get('class'), it.get('subclass')
    if c == 4:
        return sc in (-6, -4, -3, -2, 0, 1, 2, 3) and it.get('slot') not in (14, 23, 28)
    if c == 2:
        return sc in ARMAS_CAZADOR
    return False


def fuentes(it):
    """Fuentes válidas (sin JcJ) con su lado: 1 Alianza, 2 Horda, 0 los dos."""
    out = []
    for f in it.get('sources') or []:
        if es_jcj(f):
            continue
        if f.get('reqClass') and f['reqClass'] != 4:
            continue
        lado = LADO_REP.get(f.get('repFaction'), f.get('side'))
        out.append((f, lado if lado in (1, 2) else 0))
    return out


def faccion(fs):
    lados = {l for _, l in fs}
    if 0 in lados or lados >= {1, 2}:
        return None
    return 'alianza' if lados == {1} else 'horda'


def zona(f):
    return ZONAS.get(f.get('zoneId')) or f.get('zone') or ''


def origen(fs):
    f = fs[0][0]
    t = f.get('type')
    npc = ES['npc'].get(f.get('npcId')) or f.get('npc') or ''
    if t == 'crafted':
        return PROFESION.get(f.get('profession'), f.get('profession', 'Fabricado'))
    if t == 'quest':
        q = ES['quest'].get(f.get('id')) or f.get('name', '')
        z = zona(f)
        return f'Misión «{q}»' + (f' · {z}' if z else '')
    if t == 'vendor':
        z = zona(f)
        return f'Vendedor · {npc}' + (f' ({z})' if z else '')
    if t in ('drop', 'boe'):
        z = zona(f)
        if npc == 'Trash' or f.get('npc') == 'Trash' or not npc:
            return f'{z} · enemigos normales' if z else 'Botín del mundo (se liga al equiparlo)'
        return f'{z} · {npc}' if z else f'Botín · {npc}'
    return ''


# ───────────────────────── ranking por ranura ─────────────────────────
RANURA_SLOTS = {
    'cabeza': {1}, 'cuello': {2}, 'hombros': {3}, 'espalda': {16}, 'pecho': {5, 20}, 'munecas': {9},
    'manos': {10}, 'cintura': {6}, 'piernas': {7}, 'pies': {8}, 'anillo1': {11}, 'anillo2': {11},
    'abalorio1': {12}, 'abalorio2': {12}, 'principal': {17, 13, 21}, 'secundaria': {13, 22},
    'distancia': {15, 26},
}


def main():
    equipo = json.load(open(EQUIPO, encoding='utf-8'))
    elegidas = {r: (v or {}).get('id') for r, v in equipo['fases']['preraid']['ranuras'].items()}
    candidatos = []
    for iid, it in ITEMS.items():
        if not puede_llevar(iid, it):
            continue
        fs = fuentes(it)
        if not fs:
            continue
        candidatos.append((round(puntos(iid, it), 1), iid, it, fs))
    candidatos.sort(key=lambda x: -x[0])

    salida, faltan, informe = {}, set(), []
    for ranura, slots in RANURA_SLOTS.items():
        ya = {elegidas.get(ranura)}
        if ranura.startswith(('anillo', 'abalorio')):  # únicos: no repetir el de la otra ranura
            ya |= {elegidas.get(ranura[:-1] + '1'), elegidas.get(ranura[:-1] + '2')}
        lista = [c for c in candidatos if c[2]['slot'] in slots]
        top = lista[0] if lista else None
        opciones = []
        for p, iid, it, fs in lista:
            if iid in ya:
                continue
            o = {'id': iid, 'origen': origen(fs)}
            fa = faccion(fs)
            if fa:
                o['faccion'] = fa
            opciones.append(o)
            if len([x for x in opciones if 'faccion' not in x]) >= N_OPCIONES or len(opciones) >= N_OPCIONES + 2:
                break
        salida[ranura] = opciones
        faltan |= {o['id'] for o in opciones}
        nuestra = elegidas.get(ranura)
        pos = next((n for n, c in enumerate(lista, 1) if c[1] == nuestra), None)
        informe.append(f"{ranura:11} nuestra: {ITEMS.get(nuestra, {}).get('name', '—')} (puesto {pos}) · "
                       f"addon: {top[2]['name'] if top else '—'} {('[' + (faccion(top[3]) or '') + ']') if top and faccion(top[3]) else ''}")

    datos = {
        '_ayuda': ('Alternativas por ranura del BiS pre-raid de Forever, de mejor a peor, sin la pieza elegida '
                   '(esa está en forever-bis-equipo.json). GENERADO con python scripts/gen-forever-alternativas.py '
                   'desde el addon Forever Leveling BiS: no editar a mano. faccion = solo para esa facción.'),
        'fuente': f'Forever Leveling BiS {VERSION} (datos del {GENERADO})',
        'preraid': salida,
    }
    with open(SALIDA, 'w', encoding='utf-8', newline='\n') as f:
        json.dump(datos, f, ensure_ascii=False, indent=2)
        f.write('\n')
    catalogo = json.load(open(CATALOGO, encoding='utf-8'))
    nuevos = sorted(i for i in faltan if str(i) not in catalogo)
    print('\n'.join(informe))
    print('\nIDs que faltan en el catálogo:', ' '.join(map(str, nuevos)) or 'ninguno')


if __name__ == '__main__':
    main()
