"""Monta de una vez los vídeos de varios jefes: música del juego, entrada, final y montaje.
Uso: python tanda.py <carpeta de trabajo> [<id> …]   (sin ids, todos). Antes: grabar_ficha.mjs de cada jefe en <trabajo>/fichas2/<id>
Los temas se copian del WoW instalado (musica_juego.py) y se encadenan: el último acaba con la muerte del jefe.
"""
import json, subprocess as sp, sys
from pathlib import Path
import numpy as np
from scipy.io import wavfile
from avisos import AVISOS
AQUI = Path(__file__).resolve().parent; REPO = AQUI.parents[1]; SR = 48000
GRAB = Path("D:/Grabaciones/RAID MIDNIGHT/warcraft-forever"); SAL = Path("D:/Grabaciones/YouTube Jefes"); MUS = SAL/"musica/World of Warcraft"
f, r = "wowf", "wow"
# id: (inicio del nombre de la grabación, nombre corto, momento del mapa, temas en orden [(versión, id, nombre)])
JEFES = {
    "chillhowl": ("2026-12-19 22-45-28", "Aullido Gélido", 1, [(f, 8280456, "alpine_c"), (f, 8280452, "alpine_a"), (f, 8280454, "alpine_b")]),
    "anciano-garranudo": ("2026-12-19 23-24-38", "Garranudo", 2, [(f, 8200650, "zulaman_battle_5"), (f, 8200646, "zulaman_battle_3"), (f, 8200648, "zulaman_battle_4")]),
    "khalith": ("2026-12-19 22-57-37", "Khalith", 0, [(f, 8270582, "silken_path_e"), (r, 53610, "naxxramas_spider_boss_2")]),
    "amethrax": ("2026-12-19 23-09-44", "Amethrax", 1, [(r, 229988, "ulduar_stone_battle"), (r, 293867, "ulduar_action_03")]),
    "pozo-de-las-penas": ("2026-12-19 22-50-42", "Pozo de las Penas", 2, [(f, 8270383, "wetlands_c"), (f, 8270379, "wetlands_a"), (f, 8270385, "wetlands_d"), (f, 8270381, "wetlands_b")]),
    "ravus-y-darlissa": ("2026-12-20 00-30-07", "Ravus y Darlissa", 2, [(r, 350045, "crimson_hall_2"), (r, 350065, "crimson_hall_1"), (r, 350015, "sindragosa_strings")]),
    "dellynar": ("2026-12-20 00-08-03", "Del'lynar", 2, [(f, 8284602, "ruins_c"), (f, 8284598, "ruins_a"), (f, 8284604, "ruins_d"), (f, 8284600, "ruins_b")]),
    "bandalar": ("2026-12-23 22-50-22", "Bandalar", 1, [(f, 8270371, "forest_a"), (f, 8270377, "forest_d"), (f, 8270373, "forest_b")]),
    "anciano-de-la-descomposicion": ("2026-12-23 23-37-02", "Descomposición", 2, [(r, 8035884, "rotmire_boss_a"), (r, 8035890, "rotmire_boss_d")]),
    "batallon-tiempo-perdido": ("2026-12-23 23-46-12", "el Batallón", 1, [(f, 8180905, "battle_4"), (f, 8180909, "battle_6"), (f, 8180907, "battle_5"), (f, 8180899, "battle_1"), (f, 8180901, "battle_2")]),
    "sylvestris": ("2026-12-24 00-02-20", "Sylvestris", 2, [(r, 316406, "tournament_battle_1"), (r, 316409, "tournament_battle_5")]),
    "viejo-acechapenumbras": ("2026-12-23 22-58-08", "Acechapenumbras", 1, [(f, 8280853, "horror_c"), (f, 8280849, "horror_a"), (f, 8280855, "horror_d"), (f, 8280851, "horror_b")]),
    "gharalis": ("2026-12-23 23-06-25", "Gharalis", 1, [(r, 1612918, "tomb_of_sargeras_a"), (r, 1612920, "tomb_of_sargeras_h1"), (r, 1612919, "tomb_of_sargeras_b"), (r, 1612921, "tomb_of_sargeras_h2")]),
    "kathris": ("2026-12-22 23-46-31", "Kathris", 1, [(r, 1780922, "waycrest_manor_b"), (r, 1780921, "waycrest_manor_a"), (r, 2144189, "waycrest_manor_c")]),
    "anara": ("2026-12-23 00-48-27", "Anara", 1, [(r, 298904, "algalon_battle_2"), (r, 298908, "algalon_battle_1")]),
    "anciano-minderel": ("2026-12-24 00-40-49", "Minderel", 1, [(f, 8280458, "alpine_d"), (f, 8158686, "summit_of_eternity"), (f, 8280857, "dungeon_boss_a"), (f, 8280873, "dungeon_boss_c"), (f, 8284574, "dungeon_boss_b"), (f, 8284576, "dungeon_boss_d")]),
}
DATOS = json.loads((REPO/"src/content/data/forever-jefes.json").read_text("utf-8"))["raids"]

def grabacion(id_):
    """Vídeo y segundo de la muerte (el registro cierra algo antes de que se vea el «ha sido derrotado»)."""
    d = next(GRAB.glob(JEFES[id_][0]+"*Kill")); m = json.loads((d/"metadata.json").read_text("utf-8"))
    return next(d.glob("*.mp4")), (m["fight"]["endTime"]-m["fight"]["startTime"]+m["videos"][0]["startTimeOffsetMs"])/1000+.9
def temas(ids):
    for v in (f, r):
        faltan = sorted({f"{i}={n}" for x in ids for (w, i, n) in JEFES[x][3] if w == v and not list(MUS.glob(n+".*"))})
        if faltan: sp.run([sys.executable, AQUI/"musica_juego.py", MUS, v, *faltan], check=True)
def mezcla(id_, sal):
    """Encadena los temas a la misma fuerza, fundiendo 1,5 s entre uno y otro."""
    out = np.zeros((0, 2)); x = int(1.5*SR); b = SR//10
    for _, _, n in JEFES[id_][3]:
        a = np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", str(next(MUS.glob(n+".*"))), "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]), np.float32).reshape(-1, 2).astype(float)
        db = np.array([20*np.log10(np.sqrt((a[i:i+b]**2).mean())+1e-9) for i in range(0, len(a)-b, b)]); alto = np.flatnonzero(db > np.percentile(db, 60)-20)
        a = a[alto[0]*b:min(len(a), (alto[-1]+2)*b)]; a = a*(.13/np.sqrt((a**2).mean()))
        if len(out): r1 = np.linspace(0, np.pi/2, x)[:, None]; out[-x:] = out[-x:]*np.cos(r1)+a[:x]*np.sin(r1); out = np.concatenate([out, a[x:]])
        else: out = a
    wavfile.write(sal, SR, (out/max(1, abs(out).max()/.98)*32767).astype("int16")); return len(out)/SR

def monta(id_, T):
    raid = next(q for q in DATOS if any(j["id"] == id_ for j in q.get("jefes", []))); js = raid["jefes"]; k = next(i for i, j in enumerate(js) if j["id"] == id_)
    nombre, sig = js[k]["nombre"], js[k+1]["id"]; _, corto, mom, lista = JEFES[id_]; video, muerte = grabacion(id_); corte = round(muerte+{"chillhowl": 1.5, "amethrax": 1.5, "anciano-garranudo": .9}.get(id_, 2.4), 2)   # en esos tres, el botín tapa la pantalla enseguida
    archivo = nombre.replace(":", ""); W = T/"tanda"/id_; W.mkdir(parents=True, exist_ok=True); mini = REPO/f"informes/miniaturas-jefes/{id_}.jpg"
    sp.run(["node", "scripts/miniaturas-youtube.mjs", id_, f"--capas={W/'capas'}"], cwd=REPO, check=True, stdout=sp.DEVNULL)
    m, seg, _ = sp.check_output([sys.executable, T/"movido.py", T/"fichas2"/id_], text=True).split()
    ef = [sys.executable, AQUI/"entrada_final.py"]; largo = mezcla(id_, W/"m.wav")
    sp.run([*ef, "entrada", W/"e.mov", W/"capas", mini], check=True)
    sp.run([*ef, "final", W/"f.mov", corto, T/"fichas2"/id_, m, seg, REPO/f"informes/miniaturas-jefes/{sig}.jpg", id_], check=True)
    av = []
    if id_ in AVISOS: sp.run([sys.executable, AQUI/"avisos.py", id_, video, W/"a.mov"], check=True); av = [W/"a.mov", str(AVISOS[id_]["desde"])]
    sale = SAL/f"{archivo} - POV Hunter BM.mp4"
    sp.run([sys.executable, AQUI/"montar.py", video, sale, str(muerte), W/"m.wav", W/"e.mov", W/"f.mov", str(corte), *av], check=True, stdout=sp.DEVNULL)
    (SAL/f"{archivo} - miniatura.jpg").write_bytes(mini.read_bytes())
    for x in ("e.mov", "f.mov", "a.mov"): (W/x).unlink(missing_ok=True)
    print(f"{id_} | muerte {muerte:.1f} | música {largo:.0f} s | mapa {m} desde {seg}", flush=True)

if __name__ == "__main__":
    T = Path(sys.argv[1]); ids = sys.argv[2:] or list(JEFES); temas(ids)
    for i in ids:
        try: monta(i, T)
        except Exception as e: print("FALLO", i, repr(e)[:400], flush=True)
