"""Entrada (3 s, la miniatura cobra vida) y final (19 s, la web) de los vídeos de jefes, con transparencia para ponerlos encima.
Uso: python entrada_final.py entrada <salida.mov> <carpeta de capas> <miniatura.jpg>   (capas: node scripts/miniaturas-youtube.mjs <id> --capas=<carpeta>)
     python entrada_final.py final <salida.mov> "<Nombre corto>" <carpeta de grabar_ficha.mjs> <momento> <segundo del mapa> <miniatura del siguiente.jpg>
La entrada tapa la cuenta atrás del pull (no alarga el vídeo) y deja <salida>.wav con el sonido del telón.
El primer fotograma es la miniatura tal cual (pedido por Mishuko): quien la pulsa la ve arrancar en el mismo sitio.
El final deja hueco para la pantalla final de YouTube (admite los últimos 5-20 s):
vídeo sugerido en x 1110-1830, y 298-706 · botón de suscribirse en el círculo del logo (centro 1215, 850; 200 px).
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
MAPA0, VEL = 5.4, 2.1                                        # cuándo empieza a moverse el mapa y a qué velocidad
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
    corto, web_, mom, ini, mini, crudo = d; G["fondo"] = fondo()
    m = json.loads((Path(web_)/"mapa.json").read_text()); e = 916/1240
    pag = Image.open(Path(web_)/"ficha.png").convert("RGB"); pag = pag.crop((60, 0, pag.width-60, pag.height)); pag = pag.resize((916, round(pag.height*e)), Image.LANCZOS)
    mw, mh = round(m["w"]*e), round(m["h"]*e); G.update(mx=round((m["x"]-60)*e), my=round(m["y"]*e), mh=mh, mapa=np.memmap(crudo, np.uint8, "r").reshape(-1, mh, mw, 3))
    def barra(im, d):
        d.polygon(corte(0, 0, 924, 566, 20), fill=(22, 29, 19), outline=LIMA, width=5)
        for i in range(3): d.ellipse(s(24+i*24, 17, 38+i*24, 31), fill=(72, 88, 58))
        d.rectangle(s(120, 10, 890, 38), fill=(10, 13, 9)); d.text(s(136, 24), "guiahunterbm.com", font=letra("SemiBold", 24), fill=GRIS, anchor="lm")
    v = Image.open(mini).convert("RGBA").resize((712, 400), Image.LANCZOS)
    hueco = capa(720, 408, lambda im, d: d.rectangle(s(0, 0, 720, 408), fill=LIMA)); hueco.paste(v, (4, 4))
    def redes(im, d): tiktok(im, 20, 30, 40); ImageDraw.Draw(im).text(s(50, 30), "@mishuko.wow", font=letra("SemiBold", 40), fill=GRIS, anchor="lm")
    G.update(pag=pag, barra=capa(924, 566, barra), hueco=hueco, t1=rotulo("¿TE TOCA ", "Black", 118), t2=rotulo(f"{corto.upper()}?", "Black", 118, LIMA),
             sub=rotulo("Su guía completa para Hunter BM, en mi web", "SemiBold", 45, TEXTO), url=placa("guiahunterbm.com", 84, 924, 112),
             sig=rotulo("SIGUIENTE JEFE", "Black", 50), logo=halo(200), sus=rotulo("SUSCRÍBETE", "Black", 78), tk=capa(400, 60, redes))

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
def final(t):
    im = G["fondo"].copy(); motas(im, t); q = lambda i, d=.5: sale((t-i)/d)
    p = q(.35); pon(im, G["t1"], 90, 70+50*(1-p), p); pon(im, G["t2"], 90+G["t1"].width-4, 70+50*(1-p), p)
    p = q(.5); pon(im, G["sub"], 90, 206+40*(1-p), p)
    p = q(.6, .6); dy = 80*(1-p); mira = G["my"]+G["mh"]-514+4                              # portada → mapa en marcha → tarjetas → cooldowns y consejo
    baja = io((t-1.9)/1.4)*250 + io((t-4.4)/1.5)*(mira-250) + io((t-12.4)/1.4)*(G["my"]+G["mh"]+4-mira) + io((t-15.3)/1.5)*375
    b = G["barra"].copy(); y = min(baja, G["pag"].height-516); y0 = int(y); v = G["pag"].crop((0, y0, 916, y0+516))
    if G["my"]-516 < y < G["my"]+G["mh"]:
        i = min(len(G["mapa"])-1, max(0, int((t-MAPA0)*FPS))); v.paste(Image.fromarray(np.asarray(G["mapa"][i])), (G["mx"], G["my"]-y0))
    b.paste(v.transform((916, 514), Image.AFFINE, (1, 0, 0, 0, 1, y-y0), Image.BILINEAR), (4, 46)); b.putalpha(G["barra"].getchannel("A")); pon(im, b, 90, 290+dy, p)
    p = q(.85); u = G["url"]; z = 1+.018*max(0, math.sin((t-1.4)*2.6)) if t > 1.4 else 1; n = (round(u.width*z), round(u.height*z))
    pon(im, u.resize(n, Image.BICUBIC) if z > 1 else u, 552-n[0]/2, 936-n[1]/2+60*(1-p), p)
    p = q(1.0); pon(im, G["sig"], 1106, 224, p); pon(im, G["hueco"], 1110+90*(1-p), 298, p)
    p = q(1.15); pon(im, G["logo"], 1055, 690, p); pon(im, G["sus"], 1345+60*(1-p), 776, p); pon(im, G["tk"], 1350+60*(1-p), 876, p)
    return barrido(im, t/.55, True) if t < .55 else im
def uno(i): return (entrada if G["modo"] == "entrada" else final)(i/FPS).tobytes()

if __name__ == "__main__":
    modo, salida, *datos = sys.argv[1:]
    with tempfile.TemporaryDirectory() as tmp:
        if modo == "entrada": sonido(str(Path(salida).with_suffix(".wav")))
        else:
            m = json.loads((Path(datos[1])/"mapa.json").read_text()); e = 916/1240; crudo = f"{tmp}/mapa.rgb"
            sp.run(["ffmpeg", "-v", "error", "-y", "-ss", datos[3], "-i", f"{datos[1]}/mapa-{datos[2]}.mp4", "-vf", f"setpts=PTS/{VEL},fps={FPS},scale={round(m['w']*e)}:{round(m['h']*e)}:flags=lanczos", "-t", "8.6", "-f", "rawvideo", "-pix_fmt", "rgb24", crudo], check=True); datos.append(crudo)
        ff = sp.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "qtrle", salida], stdin=sp.PIPE)
        with Pool(6, prepara, (modo, *datos)) as p:
            for f in p.imap(uno, range(int(DUR[modo]*FPS)), 4): ff.stdin.write(f)
            p.close(); p.join()
        ff.stdin.close(); sys.exit(ff.wait())
