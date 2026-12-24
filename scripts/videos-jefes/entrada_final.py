"""Entrada (3 s, la miniatura cobra vida) y final (19 s, la web) de los vídeos de jefes, con transparencia para ponerlos encima.
Uso: python entrada_final.py entrada <salida.mov> <carpeta de capas> <miniatura.jpg>   (capas: node scripts/miniaturas-youtube.mjs <id> --capas=<carpeta>)
     python entrada_final.py final <salida.mov> "<Nombre corto>" <carpeta de grabar_ficha.mjs> <momento> <segundo del mapa> <miniatura del siguiente.jpg> <id>
La entrada tapa la cuenta atrás del pull (no alarga el vídeo) y deja <salida>.wav con el sonido del telón.
El primer fotograma es la miniatura tal cual (pedido por Mishuko): quien la pulsa la ve arrancar en el mismo sitio.
El final deja hueco para la pantalla final de YouTube (admite los últimos 5-20 s):
vídeo sugerido en x 1110-1830, y 298-706 · botón de suscribirse en el círculo del logo (centro 1215, 822; 200 px).
Abajo, el recorrido de la raid (caras y orden de forever-jefes.json): el actual marcado y el siguiente resaltado.
"""
import json, math, random, subprocess as sp, sys, tempfile
from pathlib import Path
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
import panel
from panel import KIT, LIMA, TEXTO, letra, s, corte, web, tiktok
panel.K = 2
W, H, FPS = 1920, 1080, 60
TINTA, GRIS = (10, 13, 9), (178, 187, 166)
LOGO = Image.open(KIT/"brutos/marca/logo.png").convert("RGBA")
sale = lambda p: 1-(1-min(1, max(0, p)))**3
io = lambda p: (lambda q: q*q*(3-2*q))(min(1, max(0, p)))
def rebote(p): p = min(1, max(0, p)); return 1 + 2.2*(p-1)**3 + 1.2*(p-1)**2

def fondo():
    y, x = np.mgrid[0:H, 0:W].astype(float); x /= W; y /= H
    img = np.array([8, 11, 7.]) + np.array([16, 22, 10.])*(1-y)[..., None]
    img += np.exp(-(((x-.27)/.33)**2+((y-.42)/.5)**2))[..., None]*np.array([48, 57, 5.])
    img += ((((x*1.78+y) % .16) < .06)*np.clip(x-.3, 0, 1)*(1.1-y))[..., None]*np.array([26, 31, 4.])
    im = Image.fromarray(img.clip(0, 255).astype("uint8")).convert("RGBA")
    g = LOGO.resize((1250, 1250)).filter(ImageFilter.GaussianBlur(16)); g.putalpha(g.getchannel("A").point(lambda v: v*22//255))
    im.alpha_composite(g, (760, 0), (0, 85)); return im
def capa(w, h, fn):
    im = Image.new("RGBA", (w*2, h*2)); fn(im, ImageDraw.Draw(im)); return im.resize((w, h), Image.LANCZOS)
def rotulo(txt, peso, t, col=TEXTO):
    f = letra(peso, t); w = int(f.getlength(txt)/2)+8
    return capa(w, int(t*1.3), lambda im, d: d.text(s(4, t*.65), txt, font=f, fill=col, anchor="lm"))
def placa(txt, t, w=None, h=None, icono=False):
    f = letra("Black", t); an = f.getlength(txt)/2; w = w or int(an+t*1.1); h = h or int(t*1.35)
    return capa(w, h, lambda im, d: (d.polygon(corte(0, 0, w, h, h*.22), fill=LIMA), d.text(s(w/2, h*.49), txt, font=f, fill=TINTA, anchor="mm")))
def halo(t):
    a = Image.new("L", (t+120,)*2); ImageDraw.Draw(a).ellipse((60, 60, t+60, t+60), fill=170); a = a.filter(ImageFilter.GaussianBlur(26))
    im = Image.new("RGBA", a.size, (*LIMA, 0)); im.putalpha(a); im.alpha_composite(LOGO.resize((t, t), Image.LANCZOS), (60, 60)); return im
def pon(im, c, x, y, a=1.):
    if a <= 0: return
    if a < 1: c = c.copy(); c.putalpha(c.getchannel("A").point(lambda v: int(v*a)))
    x, y = round(x), round(y); im.alpha_composite(c, (max(0, x), max(0, y)), (max(0, -x), max(0, -y)))
def motas(im, t):
    c = Image.new("RGBA", (W, H)); d = ImageDraw.Draw(c); random.seed(5)
    for _ in range(46):
        x, y, v, r = random.random()*W, random.random(), random.uniform(.05, .13), random.uniform(1.5, 4); q = (y+t*v) % 1
        X, Y = x+14*math.sin(t*1.3+x), H*(1-q); d.ellipse((X-r, Y-r, X+r, Y+r), fill=(220, 239, 58, int(140*math.sin(math.pi*q))))
    im.alpha_composite(c)
def barrido(im, p, entra):
    """Cortina diagonal con canto lima: `entra` = va tapando el vídeo; si no, lo va descubriendo."""
    inc = 420; X = -inc-90 + io(p)*(W+inc+180)
    m = Image.new("L", (W, H), 0 if entra else 255); d = ImageDraw.Draw(m)
    d.polygon([(-9, 0), (X+inc, 0), (X, H), (-9, H)], fill=255 if entra else 0)
    im.putalpha(m); b = Image.new("RGBA", (W*2, H*2)); db = ImageDraw.Draw(b)
    for a0, a1, col in ((0, 46, (*LIMA, 255)), (58, 70, (*LIMA, 170))):
        g = 1 if entra else -1; db.polygon([(2*(X+inc+a0*g), 0), (2*(X+inc+a1*g), 0), (2*(X+a1*g), 2*H), (2*(X+a0*g), 2*H)], fill=col)
    im.alpha_composite(b.resize((W, H), Image.LANCZOS)); return im

G = {}
DUR = {"entrada": 3.0, "final": 19.0}
VW, VH, CAB = 980, 592, 66                                    # ventana de la web: ancho, alto y cabecera
MAPA0, VEL = 2.9, 2.1                                        # cuándo empieza a moverse el mapa y a qué velocidad
def prepara(modo, *d):
    G.update(modo=modo)
    if modo == "entrada":
        G["mini"] = Image.open(d[1]).convert("RGBA").resize((W, H)); c = Path(d[0]); G.update({n: Image.open(c/f"{n}.png").convert("RGBA") for n in ("fondo", "figura", "raid", "nombre", "cinta", "canal", "juego")})
        G.update(json.loads((c/"datos.json").read_text())); col = tuple(int(G["color"][i:i+2], 16) for i in (1, 3, 5)); G["col"] = col
        y, x = np.mgrid[0:H, 0:W].astype(float); q = np.hypot(x-G["x"], y-520)/900
        blanco, tinte = np.interp(q, [0, .3], [1, 0]), np.interp(q, [0, .3, 1], [.75, .75, 0])
        h = np.zeros((H, W, 4)); h[..., :3] = blanco[..., None]*255+(1-blanco[..., None])*np.array(col); h[..., 3] = tinte*255
        n = np.zeros((H, W, 4)); n[..., 3] = np.interp(x/W, [0, .62], [.78*255, 0])
        G.update(luz=Image.fromarray(h.astype("uint8")), noche=Image.fromarray(n.astype("uint8")))
        im = Image.new("L", (1200, 1200)); dd = ImageDraw.Draw(im); k = 1200/4800
        for i in range(18): dd.polygon([(600, 600)]+[(600+math.cos(a)*850, 600+math.sin(a)*850) for a in (i*math.pi/9, i*math.pi/9+math.pi/20)], fill=71)
        G["rayos"] = im; return
    corto, web_, mom, ini, mini, id_, crudo = d; G["fondo"] = fondo()
    m = json.loads((Path(web_)/"mapa.json").read_text()); z = m["zonas"]; mw, mh = medidas(m)
    G.update(m=m, pag=Image.open(Path(web_)/"ficha.png").convert("RGB"), mapa=np.memmap(crudo, np.uint8, "r").reshape(-1, mh, mw, 3))
    # Cámara: baja por la página sin acercarse (así lo quiere Mishuko): menú, carrusel y portada → mapa → tarjetas → cooldowns → qué llevar y macros
    x0, an = z["jf-hero"]["x"]-14, z["jf-hero"]["w"]+28; al = an*VH/VW; ys = [z["mk-tabs"]["y"]-14, m["y"]+m["h"]-al+6, z["jf-tareas"]["y"]-16, z["jf-cds"]["y"]-72]
    ts = [(0, 2.5), (3.7, 8.4), (9.5, 11.5), (12.6, 14.6), (16.2, 19)]
    if "macros" in z: ys.append(max(ys[3], min(z["macros"]["y"]-24, z["jf-video"]["y"]-al-70)))     # el último scroll acaba en las macros
    else: ys.append(max(ys[3], z["jf-video"]["y"]-al-70)); ts[3:] = [(12.6, 13), (17, 19)]              # sin macros: baja despacio hasta ver entero qué llevar
    G["cam"] = [(t, x0, y, an) for (a, c), y in zip(ts, ys) for t in (a, c)]
    def barra(im, d):
        d.polygon(corte(0, 0, VW+8, VH+CAB+4, 20), fill=(22, 29, 19), outline=LIMA, width=5)
        for i in range(3): d.ellipse(s(26+i*28, 25, 42+i*28, 41), fill=(72, 88, 58))
        d.polygon(corte(122, 8, VW-134, 50, 12), fill=LIMA); d.text(s(122+(VW-134)/2, 31), "guiahunterbm.com", font=letra("Black", 43), fill=TINTA, anchor="mm")
    v = Image.open(mini).convert("RGBA").resize((712, 400), Image.LANCZOS)
    hueco = capa(720, 408, lambda im, d: d.rectangle(s(0, 0, 720, 408), fill=LIMA)); hueco.paste(v, (4, 4))
    def redes(im, d): tiktok(im, 20, 30, 40); ImageDraw.Draw(im).text(s(50, 30), "@mishuko.wow", font=letra("SemiBold", 40), fill=GRIS, anchor="lm")
    te = 100
    while (letra("Black", te).getlength("¿TE TOCA "+corto.upper()+"?"))/2 > VW: te -= 2
    G.update(barra=capa(VW+8, VH+CAB+4, barra), hueco=hueco, t1=rotulo("¿TE TOCA ", "Black", te), t2=rotulo(f"{corto.upper()}?", "Black", te, LIMA),
             sub=rotulo("Su guía completa para Hunter BM, en mi web", "SemiBold", 42, TEXTO), sig=rotulo("SIGUIENTE JEFE", "Black", 50), logo=halo(200), sus=rotulo("SUSCRÍBETE", "Black", 78), tk=capa(400, 60, redes))
    tira(id_)

REPO = Path(__file__).resolve().parents[2]
def medidas(m): return round(m["w"]*VW/(m["zonas"]["jf-hero"]["w"]+28)), round(m["h"]*VW/(m["zonas"]["jf-hero"]["w"]+28))
def tira(id_):
    """Recorrido de la raid: una cara por jefe, en el orden de la web."""
    raid = next(r for r in json.loads((REPO/"src/content/data/forever-jefes.json").read_text("utf-8"))["raids"] if any(j["id"] == id_ for j in r.get("jefes", [])))
    js = raid["jefes"]; k = next(i for i, j in enumerate(js) if j["id"] == id_); paso = min(150, 1450/len(js)); x0 = 1788-paso*(len(js)-1); caras = []
    for i, j in enumerate(js):
        t = 104 if i == k+1 else 92 if i == k else 72; n = t*2
        c = Image.open(REPO/f"public/jefes/{j['id']}-cara.webp").convert("RGB").resize((n, n), Image.LANCZOS)
        if i not in (k, k+1): c = Image.blend(Image.new("RGB", c.size, (18, 24, 15)), c.convert("L").convert("RGB") if i > k else c, .5 if i > k else .62)
        im = Image.new("RGBA", (n, n)); q = Image.new("L", (n, n)); ImageDraw.Draw(q).ellipse((3, 3, n-4, n-4), fill=255); im.paste(c, (0, 0), q)
        ImageDraw.Draw(im).ellipse((2, 2, n-3, n-3), outline=(*(LIMA if i <= k+1 else (84, 98, 70)), 255), width=9 if i == k+1 else 7 if i == k else 4)
        if i < k: d = ImageDraw.Draw(im); d.ellipse((n-54, n-54, n-4, n-4), fill=LIMA); d.line((n-42, n-29, n-32, n-19, n-16, n-39), fill=TINTA, width=8, joint="curve")   # los anteriores, con su marca
        caras.append((x0+paso*i, t, im.resize((t, t), Image.LANCZOS)))
    def tampon(im, d):
        d.polygon(corte(5, 5, 170, 60, 12), fill=TINTA); d.polygon(corte(9, 9, 162, 52, 10), fill=LIMA); d.polygon(corte(14, 14, 152, 42, 8), outline=TINTA, width=5)
        d.text(s(90, 34), "HECHO", font=letra("Black", 40), fill=TINTA, anchor="mm")
    G["sello"] = capa(180, 70, tampon).rotate(13, Image.BICUBIC, expand=True)
    b = Image.new("L", (240, 240)); ImageDraw.Draw(b).ellipse((60, 60, 180, 180), fill=235); a = Image.new("RGBA", b.size, (*LIMA, 0)); a.putalpha(b.filter(ImageFilter.GaussianBlur(20)))
    G.update(caras=caras, k=k, brillo=a, raid=rotulo(raid["nombre"].upper(), "Black", 44), num=rotulo(f"JEFE {k+1} DE {len(js)}", "SemiBold", 34, LIMA),
             nom=rotulo(js[k+1]["nombre"].upper(), "ExtraBold", 27, LIMA) if k+1 < len(js) else None)
def pinta_tira(im, t):
    q = lambda i, d=.45: sale((t-i)/d); Y = 988; c = G["caras"]; k = G["k"]; d = ImageDraw.Draw(im)
    p = q(1.2); pon(im, G["raid"], 60, Y-46+30*(1-p), p); pon(im, G["num"], 60, Y+2+30*(1-p), p)
    fin = c[0][0]+(c[-1][0]-c[0][0])*q(1.3, .9); d.line((c[0][0], Y, fin, Y), fill=(70, 84, 58), width=5)
    SELLO, SIG = 2.3, 3.1                                                # cuándo cae el sello y cuándo le toca al siguiente
    x = c[k][0]+(c[k+1][0]-c[k][0])*q(SELLO+.45, .4) if k+1 < len(c) else c[k][0]
    d.line((c[0][0], Y, min(fin, x), Y), fill=LIMA, width=5); golpe = t-SELLO-.16
    for i, (x, n, cara) in enumerate(c):
        p = q(1.3+.06*i); dy = 0
        if i == k and 0 < golpe < .4: dy = 7*math.sin(golpe*42)*(1-golpe/.4)  # la cara tiembla con el golpe
        if i == k+1:
            r = max(0, min(1, (t-SIG)/.3)); la = max(0, math.sin((t-SIG)*4.2))**3 if t > SIG else 0; pon(im, G["brillo"], x-120, Y-120, r*(.55+.45*la))
            for h in (0, .5):                                              # dos ondas que salen de la cara
                u = ((t-SIG)*.67+h) % 1
                if t > SIG+h*1.5: R = n/2+30*u; o = Image.new("RGBA", (180, 180)); ImageDraw.Draw(o).ellipse((90-R, 90-R, 90+R, 90+R), outline=(*LIMA, int(220*(1-u))), width=4); pon(im, o, x-90, Y-90)
            e = round(n*(.76+.24*rebote((t-SIG)/.45)+.06*la)) if t > SIG else round(n*.76); cara = cara.resize((e, e), Image.BICUBIC); n = e
        pon(im, cara, x-n/2, Y-n/2+dy+40*(1-p), p)
    if G["nom"]: w = G["nom"].width; pon(im, G["nom"], min(1860-w, max(400, c[k+1][0]-w/2)), Y+56, q(SIG))
    if t > SELLO:                                                        # el sello cae grande y se queda pegado en la cara del jefe del vídeo
        u = min(1, (t-SELLO)/.16); e = 1+1.9*(1-u)**2; v = G["sello"]; f = v.resize((round(v.width*e*.66), round(v.height*e*.66)), Image.BICUBIC) if u < 1 else v.resize((round(v.width*.66), round(v.height*.66)), Image.LANCZOS)
        if 0 < golpe < .45:
            R = 46+70*sale(golpe/.45); o = Image.new("RGBA", (260, 260)); ImageDraw.Draw(o).ellipse((130-R, 130-R, 130+R, 130+R), outline=(*LIMA, int(255*(1-golpe/.45))), width=7); pon(im, o, c[k][0]-130, Y-130)
        pon(im, f, c[k][0]-f.width/2, Y+20-f.height/2, min(1, u*1.6))

def zoom(c, z, cx, cy, dx=0, dy=0):
    if abs(z-1) < 1e-4 and not dx and not dy: return c
    return c.transform((W, H), Image.AFFINE, (1/z, 0, cx-(cx+dx)/z, 0, 1/z, cy-(cy+dy)/z), Image.BILINEAR)
def entrada(t):
    X = G["x"]; v = io((t-.2)/2.6); u = max(0, t-.25)            # v = avance suave de la cámara; empieza parado
    late = lambda i, d=.42: math.sin(math.pi*min(1, max(0, (t-i)/d)))  # latido: sube y vuelve a su sitio
    im = zoom(G["fondo"], 1+.05*v, X, 520).copy()
    ray = Image.new("RGBA", (W, H), (*G["col"], 0)); k = 1200/4800
    ray.putalpha(G["rayos"].rotate(-11*u*min(1, u/.6), Image.BILINEAR).transform((W, H), Image.AFFINE, (k, 0, 600-X*k, 0, k, 600-520*k), Image.BILINEAR)); im.alpha_composite(ray)
    im.alpha_composite(G["luz"]); im.alpha_composite(G["noche"])
    c = Image.new("RGBA", (W, H)); dc = ImageDraw.Draw(c); random.seed(9)  # brasas del color del jefe
    for _ in range(60):
        a, f, g = random.uniform(0, 6.283), random.random(), random.uniform(2, 6); q = (f+t*.42) % 1; R = 160+1150*q
        x, y = X+math.cos(a)*R, 520+math.sin(a)*R*.8-90*q; dc.ellipse((x-g, y-g, x+g, y+g), fill=(*[min(255, h+110) for h in G["col"]], int(230*math.sin(math.pi*q)*min(1, u/.5))))
    im.alpha_composite(c)
    im.alpha_composite(zoom(G["figura"], 1+.075*v, X, 760, -10*v))
    im.alpha_composite(zoom(G["raid"], 1+.03*v, 60, 430))
    n = zoom(G["nombre"], 1+.03*v+.055*late(.55), 600, 440); s0 = (t-.6)/.7
    if 0 < s0 < 1:                                                # brillo que cruza el nombre
        y, x = np.mgrid[0:H, 0:W]; g = np.exp(-(((x+y*.45)-(150+1500*s0))/42)**2)*np.asarray(n.getchannel("A"))*.72
        b = Image.new("RGBA", (W, H), (255, 255, 255, 0)); b.putalpha(Image.fromarray(g.astype("uint8"))); n = n.copy(); n.alpha_composite(b)
    im.alpha_composite(n); im.alpha_composite(zoom(G["cinta"], 1+.03*v+.05*late(.8), 500, 640))
    im.alpha_composite(zoom(G["canal"], 1+.07*late(1.15), 1773, 146)); im.alpha_composite(zoom(G["juego"], 1+.06*late(1.3), 230, 905))
    if t < .35: im = Image.blend(G["mini"], im, io((t-.08)/.27))   # arranca con la miniatura exacta
    return barrido(im, (t-2.45)/.55, False) if t > 2.45 else im
def sonido(ruta):
    """Solo el aire del telón al abrirse (Mishuko no quiere más sonidos en la entrada)."""
    from scipy.io import wavfile
    from scipy.signal import butter, sosfilt
    sr = 48000; o = np.zeros(int(3.6*sr)); u = np.linspace(0, 1, int(.62*sr)); i = int(2.42*sr)
    o[i:i+len(u)] = sosfilt(butter(2, [500, 5200], "band", fs=sr, output="sos"), np.random.default_rng(1).standard_normal(len(u)))*np.sin(np.pi*u)**2
    wavfile.write(ruta, sr, (np.stack([o, o], 1)/abs(o).max()*.42*32767).astype("int16"))
def ventana(t):
    """Lo que se ve de la web en el segundo t: página más mapa en movimiento."""
    k = G["cam"]; n = max(i for i, c in enumerate(k) if c[0] <= t); u, v = k[n], k[min(n+1, len(k)-1)]; p = io((t-u[0])/max(.01, v[0]-u[0])); x, y, w = (u[i]+(v[i]-u[i])*p for i in (1, 2, 3))
    h = w*VH/VW; im = G["pag"].resize((VW, VH), Image.BICUBIC, box=(x*2, y*2, (x+w)*2, (y+h)*2)); m = G["m"]; e = VW/w
    if y < m["y"]+m["h"] and y+h > m["y"]:
        f = Image.fromarray(np.asarray(G["mapa"][min(len(G["mapa"])-1, max(0, int((t-MAPA0)*FPS)))])); g = f.width/m["w"]
        im.paste(f.transform((VW, VH), Image.AFFINE, (g/e, 0, (x-m["x"])*g, 0, g/e, (y-m["y"])*g), Image.BICUBIC), (0, 0),
                 Image.new("L", f.size, 255).transform((VW, VH), Image.AFFINE, (g/e, 0, (x-m["x"])*g, 0, g/e, (y-m["y"])*g)))
    return im
def final(t):
    im = G["fondo"].copy(); motas(im, t); q = lambda i, d=.5: sale((t-i)/d)
    p = q(.35); y = 90-G["t1"].height/2; pon(im, G["t1"], 60, y+50*(1-p), p); pon(im, G["t2"], 60+G["t1"].width-4, y+50*(1-p), p)
    p = q(.5); pon(im, G["sub"], 60, 146+40*(1-p), p)
    p = q(.6, .6); b = G["barra"].copy(); b.paste(ventana(t), (4, CAB)); b.putalpha(G["barra"].getchannel("A")); pon(im, b, 60, 212+80*(1-p), p)
    p = q(1.0); pon(im, G["sig"], 1106, 224, p); pon(im, G["hueco"], 1110+90*(1-p), 298, p)
    p = q(1.15); pon(im, G["logo"], 1055, 662, p); pon(im, G["sus"], 1345+60*(1-p), 748, p); pon(im, G["tk"], 1350+60*(1-p), 848, p)
    pinta_tira(im, t)
    return barrido(im, t/.55, True) if t < .55 else im
def uno(i): return (entrada if G["modo"] == "entrada" else final)(i/FPS).tobytes()

if __name__ == "__main__":
    modo, salida, *datos = sys.argv[1:]
    with tempfile.TemporaryDirectory() as tmp:
        if modo == "entrada": sonido(str(Path(salida).with_suffix(".wav")))
        else:
            m = json.loads((Path(datos[1])/"mapa.json").read_text()); mw, mh = medidas(m); crudo = f"{tmp}/mapa.rgb"
            sp.run(["ffmpeg", "-v", "error", "-y", "-ss", datos[3], "-i", f"{datos[1]}/mapa-{datos[2]}.mp4", "-vf", f"setpts=PTS/{VEL},fps={FPS},scale={mw}:{mh}:flags=lanczos", "-t", "8.6", "-f", "rawvideo", "-pix_fmt", "rgb24", crudo], check=True); datos.append(crudo)
        ff = sp.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "qtrle", salida], stdin=sp.PIPE)
        with Pool(6, prepara, (modo, *datos)) as p:
            for f in p.imap(uno, range(int(DUR[modo]*FPS)), 4): ff.stdin.write(f)
            p.close(); p.join()
        ff.stdin.close(); sys.exit(ff.wait())
