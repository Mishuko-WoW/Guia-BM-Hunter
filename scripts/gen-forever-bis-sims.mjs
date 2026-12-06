// Genera src/content/data/forever-bis-sims.json: BiS pre-raid simulado del Cazador de Bestias de Forever en sus
// tres variantes (Máximo con reputación de Lanza Negra/Theramore, Máximo con Valle de Alterac y Barato), con las
// mejores opciones de cada ranura (diferencia de DPS), los conjuntos y el enlace a la simulación de wowsims.
//
// Uso: node scripts/gen-forever-bis-sims.mjs
// - Datos: las simulaciones públicas de WoWSims Forever que recoge la guía de toxickevinferm (data.js). Se leen
//   como JSON (no se ejecuta su código). Configuraciones «Turret · BM» (Gato + Invocar halcón).
// - Nombres de PNJ, misiones y zonas en español: Wowhead Forever es-ES (una petición cada ~0,3 s).
// - Al terminar dice qué objetos faltan en forever-bis-catalogo.json:
//   node scripts/gen-forever-catalogo.mjs <ids>
// En la web no se cita la fuente (norma de Forever): solo el enlace a la simulación de wowsims.
import fs from 'node:fs';

const FUENTE = 'https://toxickevinferm.github.io/hunter-guide/data.js';
const OUT = 'src/content/data/forever-bis-sims.json';
const CATALOGO = 'src/content/data/forever-bis-catalogo.json';
const UA = { headers: { 'User-Agent': 'guia-bm-hunter/1.0' } };
const espera = (ms) => new Promise((r) => setTimeout(r, ms));

const VARIANTES = {
  'max-lanza': { clave: 'bmturret-max', presupuesto: 'max', rep: 'lanza' },
  'max-av': { clave: 'bmturret-max-av', presupuesto: 'max', rep: 'av' },
  barato: { clave: 'bmturret-cheap', presupuesto: 'barato', rep: null },
};
const POR_DEFECTO = 'max-av'; // la que se abre al entrar en la página
const RANURA = {
  head: 'cabeza', neck: 'cuello', shoulder: 'hombros', back: 'espalda', chest: 'pecho', wrist: 'munecas',
  hands: 'manos', waist: 'cintura', legs: 'piernas', feet: 'pies', finger1: 'anillo1', finger2: 'anillo2',
  trinket1: 'abalorio1', trinket2: 'abalorio2', main_hand: 'principal', ranged: 'distancia',
};
// Grupo de opciones de cada ranura (el arma cuerpo a cuerpo es un arma de dos manos: solo da estadísticas)
const GRUPO = { ...Object.fromEntries(Object.keys(RANURA).map((k) => [k, k])), main_hand: 'two_hand' };
const N_OPCIONES = 6;

// Vendedores de una capital de facción que tienen pareja en la otra facción (comprobado en Wowhead, «Vendido por»).
// Los datos solo citan uno: sin esto parecería que la otra facción no puede comprarlo.
const OTRA_FACCION = {
  Mokvar: 'Deliana (Forjaz)', // conjunto de maestro de bestias (226881-226888), comprobado 2026-12-06
};
const CAPITALES = new Set(['Orgrimmar', 'Thunder Bluff', 'Undercity', 'Stormwind City', 'Stormwind', 'Ironforge', 'Darnassus']);

// ─── Traducción de orígenes ───
const LUGAR = {
  Stratholme: 'Stratholme', Scholomance: 'Scholomance', 'Dire Maul': 'La Masacre', 'Blackrock Spire': 'Cumbre de Roca Negra',
  'Blackrock Depths': 'Profundidades de Roca Negra', Maraudon: 'Maraudon', "The Temple of Atal'Hakkar": "El Templo de Atal'Hakkar",
  Feralas: 'Feralas', 'Burning Steppes': 'Las Estepas Ardientes', "Un'Goro Crater": "Cráter de Un'Goro", Azshara: 'Azshara',
  Orgrimmar: 'Orgrimmar', 'The Barrens': 'Los Baldíos', 'Alterac Valley': 'Valle de Alterac', 'Alterac Mountains': 'Montañas de Alterac',
  'Stranglethorn Vale': 'Vega de Tuercespina', 'Arathi Highlands': 'Tierras Altas de Arathi',
};
const REPUTACION = {
  'Darkspear Raiders': 'los Trols Lanza Negra (Alianza: Theramore)', 'Frostwolf Clan': 'el Clan Lobo Gélido (Alianza: Guardia Pico Tormenta)',
  'Stormpike Guard': 'la Guardia Pico Tormenta', 'The Defilers': 'Los Rapiñadores (Alianza: Liga de Arathor)', 'League of Arathor': 'la Liga de Arathor',
};
const NIVEL_REP = { Exalted: 'Exaltado', Revered: 'Reverenciado', Honored: 'Honorable', Friendly: 'Amistoso' };
const OFICIO = { Leatherworking: 'Peletería', Blacksmithing: 'Herrería', Tailoring: 'Sastrería', Engineering: 'Ingeniería', Enchanting: 'Encantamiento' };

const cache = new Map();
const json = async (url) => {
  try { const r = await fetch(url, UA); return r.ok ? await r.json() : null; } catch { return null; }
};
// Nombre es-ES de un PNJ (tipo 1), misión (5) o zona (7) buscando el nombre inglés en Wowhead Forever
const enEspanol = async (nombre, tipo) => {
  const k = `${tipo}:${nombre}`;
  if (cache.has(k)) return cache.get(k);
  let es = nombre;
  const s = await json(`https://www.wowhead.com/forever/search/suggestions-template?q=${encodeURIComponent(nombre)}`);
  await espera(300);
  const r = s?.results?.find((x) => x.type === tipo && x.name.toLowerCase() === nombre.toLowerCase());
  if (r) {
    const t = await json(`https://nether.wowhead.com/forever/tooltip/${{ 1: 'npc', 5: 'quest', 7: 'zone' }[tipo]}/${r.id}?locale=6`);
    await espera(300);
    if (t?.name && !/^\[.*\]$/.test(t.name)) es = t.name;
  }
  cache.set(k, es);
  return es;
};
const lugar = async (en) => LUGAR[en] ?? (await enEspanol(en, 7));

const origen = async (src) => {
  let m;
  if ((m = src.match(/^Alliance only · (.*)$/))) return `Solo Alianza · ${await origen(m[1])}`;
  if ((m = src.match(/^Crafted: (.*)$/))) return OFICIO[m[1]] ?? m[1];
  if ((m = src.match(/^Drop: Trash \((.*)\)$/))) return `${await lugar(m[1])} · enemigos normales`;
  if ((m = src.match(/^Drop: Multiple NPCs \((.*)\)$/))) return `${await lugar(m[1])} · varios enemigos`;
  if ((m = src.match(/^Drop: Balcony Minibosses \((.*)\)$/))) return `${await lugar(m[1])} · minijefes del balcón`;
  if ((m = src.match(/^Drop: Tribute \((.*)\)$/))) return `${await lugar(m[1])} · cofre del Tributo (ruta norte)`;
  if ((m = src.match(/^Drop: (.*) \((.*)\)$/))) return `${await lugar(m[2])} · ${await enEspanol(m[1], 1)}`;
  if ((m = src.match(/^Quest: 1200 Tickets - (.*)$/))) return 'Feria de la Luna Negra · 1200 boletos';
  if ((m = src.match(/^Quest: (.*)$/))) return `Misión «${await enEspanol(m[1], 5)}»`;
  if ((m = src.match(/^Vendor: (.*) \((.*)\)$/))) {
    const base = `Vendedor · ${await enEspanol(m[1], 1)} (${await lugar(m[2])})`;
    const otro = OTRA_FACCION[m[1]];
    if (otro) return `${base} o ${otro}`;
    if (CAPITALES.has(m[2])) console.warn(`Vendedor en capital de facción sin pareja: ${m[1]} (${m[2]}). Mira en Wowhead (Vendido por) si la otra facción lo vende y añádelo a OTRA_FACCION.`);
    return base;
  }
  if ((m = src.match(/^Reputation: (.*) (Exalted|Revered|Honored|Friendly)$/))) return `${NIVEL_REP[m[2]]} con ${REPUTACION[m[1]] ?? m[1]}`;
  if (/^World drop/.test(src)) return 'Botín del mundo (casa de subastas)';
  if (/^PvP: Premier/.test(src)) return 'JcJ · equipo Premier (honor)';
  if (/^New Forever item/.test(src)) return 'Objeto nuevo de Forever (origen aún sin confirmar)';
  console.warn('Origen sin traducir:', src);
  return src;
};

// Conjuntos: nota inglesa → español
const conjunto = (nota = '') => {
  if (/^Beastmaster/.test(nota)) return { nombre: 'Armadura de maestro de bestias (4 piezas)', bonus: '3 piezas: +8 de maná cada 5 s. 4 piezas: Perspicacia repentina (algunos Tiros automáticos devuelven maná).', donde: 'Vendedor de cazadores: Mokvar (Orgrimmar) o Deliana (Forjaz)' };
  if (/^PvP set/.test(nota)) return { nombre: 'Conjunto JcJ Premier (2 piezas)', bonus: '2 piezas: +20 de agilidad.', donde: 'Honor (equipo Premier)' };
  if (/^Devilsaur/.test(nota)) return { nombre: 'Armadura de demosaurio (2 piezas)', bonus: '2 piezas: +2 % de golpe.', donde: 'Peletería' };
  return { nombre: nota, bonus: '', donde: '' };
};

// ─── Lectura ───
const txt = await (await fetch(FUENTE, UA)).text();
const G = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
const fecha = (G.method.match(/WoWSims Forever \((\d{4}-\d{2}-\d{2})/) ?? [])[1] ?? null;

const usados = new Set();
const variantes = {};
for (const [id, v] of Object.entries(VARIANTES)) {
  const l = G.loadouts[v.clave];
  if (!l) throw new Error(`Falta la configuración ${v.clave} en los datos`);
  const ranuras = {};
  for (const [k, g] of Object.entries(l.gear)) if (RANURA[k]) { ranuras[RANURA[k]] = g[0]; usados.add(g[0]); }
  const opciones = {};
  for (const [k, r] of Object.entries(RANURA)) {
    const gr = l.groups.find((x) => x.id === GRUPO[k]);
    if (!gr) continue;
    const filas = [];
    for (const row of gr.rows) {
      const ids = Object.values(row.move).map((m) => m[0]);
      if (ids.length !== 1 || row.x) continue; // solo cambios de una pieza y sin condición (bioma/tipo de criatura)
      const it = G.items[ids[0]];
      if (v.presupuesto === 'barato' && it?.tier === 'max' && !row.max) continue;
      if (ids[0] === ranuras[r]) continue;
      filas.push({ id: ids[0], dps: Math.round(row.d * 10) / 10, margen: Math.round(row.m * 10) / 10 });
      usados.add(ids[0]);
      if (filas.length >= N_OPCIONES) break;
    }
    opciones[r] = filas;
  }
  const sets = l.groups.find((x) => x.id === 'sets');
  const conjuntos = (sets?.rows ?? []).map((row) => {
    const piezas = Object.entries(row.move).map(([k, m]) => (usados.add(m[0]), { ranura: RANURA[k], id: m[0] }));
    return { ...conjunto(row.note), piezas, dps: Math.round(row.d * 10) / 10 };
  });
  variantes[id] = {
    presupuesto: v.presupuesto, rep: v.rep, dps: Math.round(l.dps), golpe: (l.hit.match(/([\d.]+)% ranged/) ?? [])[1] ?? null,
    sim: l.simLink, talentos: l.talentLink, ranuras, opciones, conjuntos,
    largo: l.long ? { piezas: Object.entries(l.long.pieces).map(([k, m]) => (usados.add(m[0]), { ranura: RANURA[k], id: m[0] })), a: l.long.at.map((x) => ({ t: x.t, dps: x.d })) } : null,
  };
}

const objetos = {};
for (const id of [...usados].sort((a, b) => a - b)) {
  const it = G.items[id];
  if (!it) continue;
  const origenes = [];
  for (const s of it.sources) origenes.push(await origen(s));
  objetos[id] = {
    // La reputación primero (es lo que hay que conseguir); el vendedor que la vende, después
    origen: [...new Set(origenes)].sort((a, b) => /^(Exaltado|Honorable|Reverenciado|Amistoso)/.test(b) - /^(Exaltado|Honorable|Reverenciado|Amistoso)/.test(a)).join(' · o '),
    ...(it.side === 'Horde' ? { faccion: 'horda' } : it.side === 'Alliance' ? { faccion: 'alianza' } : {}),
    ...(it.alliance ? { alianza: it.alliance.id } : {}),
    stats: [...it.white.map(([s, n]) => `${n} ${s}`), ...it.green.filter((g) => /^Equip:/.test(g)).map((g) => g.replace(/^Equip: /, ''))],
    ...(it.set ? { conjunto: it.set } : {}),
  };
  if (it.alliance) usados.add(it.alliance.id);
}

fs.writeFileSync(OUT, JSON.stringify({
  _ayuda: 'GENERADO con node scripts/gen-forever-bis-sims.mjs (simulaciones de WoWSims Forever). No editar a mano: los textos propios (por qué cada pieza) van en forever-bis.json → porque.',
  fecha, porDefecto: POR_DEFECTO, variantes, objetos,
}, null, 2) + '\n');

// forever-bis-equipo.json (pre-raid) = la variante por defecto, para que Stats, el editor local y el vigilante
// diario vean la misma lista que la web. Munición y carcaj no los simula: se quedan como estén.
const EQUIPO = 'src/content/data/forever-bis-equipo.json';
const equipo = JSON.parse(fs.readFileSync(EQUIPO, 'utf8'));
const defecto = variantes[POR_DEFECTO];
for (const [r, id] of Object.entries(defecto.ranuras)) equipo.fases.preraid.ranuras[r] = { id, origen: objetos[id].origen };
equipo.fases.preraid.ranuras.secundaria = null;
fs.writeFileSync(EQUIPO, JSON.stringify(equipo, null, 2) + '\n');

const cat = JSON.parse(fs.readFileSync(CATALOGO, 'utf8'));
const faltan = [...usados].filter((id) => !cat[id]);
console.log(`Listo: ${Object.keys(objetos).length} objetos, simulación del ${fecha}.`);
if (faltan.length) console.log(`Faltan en el catálogo: node scripts/gen-forever-catalogo.mjs ${faltan.join(' ')}`);
