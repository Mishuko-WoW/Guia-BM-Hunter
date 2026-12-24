"""Avisos dentro del combate (español grande, inglés debajo) que señalan un error y cómo hacerlo bien.
Uso: python avisos.py <id> <vídeo del jefe> <salida.mov> [<muestra.mp4> <desde> <hasta>]
La salida lleva transparencia y empieza en AVISOS[id]["desde"]; montar.py la pone encima. Con muestra, saca solo ese trozo ya montado.
Los segundos son los del vídeo terminado (los mismos que los de la grabación).
"""
import math, subprocess as sp, sys
import numpy as np
from PIL import Image, ImageDraw
import panel
from panel import LIMA, TEXTO, letra, s, corte
panel.K = 2
W, H, FPS = 1920, 1080, 30
ROJO, TINTA, GRIS = (232, 72, 52), (10, 13, 9), (196, 204, 186)
sale = lambda p: 1-(1-min(1, max(0, p)))**3
# "arriba": la flecha sale por encima de la tarjeta
# cada aviso: (desde, hasta, color, etiqueta, [líneas en español], inglés, marca) · marca: "mascota" | ("aro", x, y, rx, ry) | ("caja", x0, y0, x1, y1) | None
AVISOS = {
    "chillhowl": dict(desde=44, hasta=79, x=56, y=392, verde=(60.4, 77.4), reloj=(60.6, 75.4), lista=[
        (45.2, 50.2, LIMA, "BIEN · GOOD", ["LA TRAIGO CONMIGO", "ANTES DEL SALTO"], "I call my pet back before the leap", None),
        (60.6, 67.8, ROJO, "ERROR MÍO · MY MISTAKE", ["SE ME OLVIDA", "MANDARLA DE VUELTA"], "I forget to send my pet back in", "mascota"),
        (68.0, 75.2, LIMA, "QUÉ HACER · WHAT TO DO", ["TRAS EL SALTO, MACRO", "DE MASCOTA AL ATAQUE"], "After the leap, press your pet attack macro", "mascota"),
        (75.5, 78.3, LIMA, "AHORA SÍ · THERE WE GO", ["¡DE VUELTA AL JEFE!"], "Pet back on the boss", "mascota")]),
    "anciano-garranudo": dict(desde=129, hasta=145, x=56, y=430, lista=[
        (130.3, 133.7, ROJO, "EJEMPLO: ASÍ NO · DON'T DO THIS", ["ÁREAS CON LOS", "ELEMENTALES EN PIE"], "AoE while the earth elementals are up", ("caja", 812, 786, 1108, 824)),
        (133.9, 138.3, ROJO, "EJEMPLO: ASÍ NO · DON'T DO THIS", ["¿RESULTADO? VIENEN", "TODOS A POR TI"], "They all come straight for you", ("aro", 1005, 500, 205, 125)),
        (138.6, 144.2, LIMA, "LO CORRECTO · DO THIS", ["MATA EL TÓTEM Y", "MUEREN TODOS"], "Kill the totem and they all die with it", None)]),
    "khalith": dict(desde=5, hasta=14, x=1236, y=400, arriba=True, lista=[
        (5.6, 12.8, LIMA, "CONSEJO · TIP", ["ASPECTO SALVAJE:", "CASI OBLIGATORIO"], "Aspect of the Wild is a must here (Nature damage)", ("aro", 1530, 25, 24, 22))]),
    "pozo-de-las-penas": dict(desde=5, hasta=24, x=1236, y=400, arriba=True, lista=[
        (6.2, 11.4, ROJO, "AQUÍ NO · NOT ON THIS BOSS", ["ASPECTO SALVAJE:", "NO SIRVE DE NADA"], "Aspect of the Wild: useless, no Nature damage", ("aro", 1530, 25, 24, 22)),
        (11.6, 17.4, LIMA, "POR QUÉ LO LLEVO · WHY I USE IT", ["PROBÁBAMOS LOS DAÑOS:", "HABÍA POCA INFO"], "We were testing the damage, info was scarce", None),
        (17.6, 23.0, LIMA, "LO CORRECTO · DO THIS", ["LLEVA ASPECTO", "DEL HALCÓN"], "Use Aspect of the Hawk instead", None)]),
    "amethrax": dict(desde=49, hasta=58, x=56, y=430, lista=[
        (49.8, 57.2, LIMA, "CONSEJO · TIP", ["AQUÍ LO INTERESANTE", "ES FINGIR MUERTE"], "Feign Death here, right before the punch", ("caja", 566, 752, 820, 786))]),
}

def tarjeta(col, tag, es, en):
    fe, fi, ft = letra("Black", 52), letra("SemiBold", 31), letra("Bold", 25); an = lambda f, t: f.getlength(t)/2
    w = round(max([an(fe, t) for t in es]+[an(fi, en), an(ft, tag)+30])+58); h = 62+54*len(es)+52
    im = Image.new("RGBA", (w*2, h*2)); d = ImageDraw.Draw(im)
    d.polygon(corte(0, 14, w, h-14, 22), fill=(*TINTA, 232)); d.rectangle(s(0, 14, 7, h-22), fill=col)
    tw = an(ft, tag)+30; d.polygon(corte(18, 0, tw, 36, 9), fill=col); d.text(s(18+tw/2, 17.5), tag, font=ft, fill=TINTA if col == LIMA else (255, 255, 255), anchor="mm")
    for i, t in enumerate(es): d.text(s(28, 70+54*i), t, font=fe, fill=TEXTO, anchor="lm")
    d.text(s(28, h-30), en, font=fi, fill=GRIS, anchor="lm"); return im.resize((w, h), Image.LANCZOS)

def busca_mascota(video, a, b):
    """Centro de la mascota (verde) en cada fotograma; si un efecto la tapa, se queda donde estaba."""
    x0, y0, w, h = 640, 380, 520, 320
    r = np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-ss", str(a), "-t", str(b-a), "-i", video, "-vf", f"fps={FPS},crop={w}:{h}:{x0}:{y0}", "-f", "rawvideo", "-pix_fmt", "rgb24", "-"]), np.uint8).reshape(-1, h, w, 3).astype(int)
    pts, p = [], None
    for f in r:
        R, G, B = f[..., 0], f[..., 1], f[..., 2]; m = (G > R*1.5) & (G > B*1.5) & (G > 35)
        if p is not None: yy, xx = np.ogrid[:h, :w]; m &= np.hypot(xx-p[0], yy-p[1]) < 85
        y, x = np.nonzero(m)
        if len(x) > 60: q = (np.median(x), np.median(y)); p = q if p is None else (p[0]*.7+q[0]*.3, p[1]*.7+q[1]*.3)
        pts.append(p)
    pr = next(q for q in pts if q); return [((q or pr)[0]+x0, (q or pr)[1]+y0) for q in pts]

def marca(im, col, forma, cx, cy, rx, ry, desde, p, t):
    """Aro o caja que late, con una flecha que sale de la tarjeta."""
    lat = 1+.05*math.sin(t*2*math.pi*1.4); rx, ry = rx*lat*(1.5-.5*p), ry*lat*(1.5-.5*p)
    X0, Y0 = int(max(0, min(desde[0], cx-rx)-30)), int(max(0, min(desde[1], cy-ry)-30)); X1, Y1 = int(min(W, max(desde[0], cx+rx)+30)), int(min(H, max(desde[1], cy+ry)+30))
    c = Image.new("RGBA", ((X1-X0)*2, (Y1-Y0)*2)); d = ImageDraw.Draw(c); q = lambda x, y: ((x-X0)*2, (y-Y0)*2)
    ang = math.atan2(cy-desde[1], cx-desde[0]); borde = 1/math.hypot(math.cos(ang)/rx, math.sin(ang)/ry) if forma == "aro" else min(rx/max(1e-6, abs(math.cos(ang))), ry/max(1e-6, abs(math.sin(ang))))
    fx, fy = cx-math.cos(ang)*(borde+14), cy-math.sin(ang)*(borde+14); ex, ey = desde[0]+(fx-desde[0])*p, desde[1]+(fy-desde[1])*p
    bx, by = ex-math.cos(ang)*24, ey-math.sin(ang)*24; n = (-math.sin(ang), math.cos(ang))
    for extra, cc in ((5, (*TINTA, 170)), (0, (*col, 255))):                      # borde oscuro debajo para que se vea sobre la nieve
        caja = [*q(cx-rx-extra/2, cy-ry-extra/2), *q(cx+rx+extra/2, cy+ry+extra/2)]; g = (6+extra)*2
        d.ellipse(caja, outline=cc, width=g) if forma == "aro" else d.rounded_rectangle(caja, 16, outline=cc, width=g)
        d.line([q(*desde), q(bx, by)], fill=cc, width=(7+extra)*2); e = 15+extra*.8
        d.polygon([q(ex+math.cos(ang)*extra, ey+math.sin(ang)*extra), q(bx+n[0]*e, by+n[1]*e), q(bx-n[0]*e, by-n[1]*e)], fill=cc)
    if p < 1: c.putalpha(c.getchannel("A").point(lambda v: int(v*p)))
    im.alpha_composite(c.resize((X1-X0, Y1-Y0), Image.LANCZOS), (X0, Y0))

def fotogramas(id_, video):
    A = AVISOS[id_]; pts = busca_mascota(video, *A["verde"]) if "verde" in A else []; tj = [tarjeta(*a[2:6]) for a in A["lista"]]; vacio = Image.new("RGBA", (W, H))
    fr = letra("Black", 34)
    for i in range(round((A["hasta"]-A["desde"])*FPS)):
        t = A["desde"]+i/FPS; im = vacio
        for a, c in zip(A["lista"], tj):
            if not a[0] <= t < a[1]: continue
            im = vacio.copy(); p, f = sale((t-a[0])/.35), sale((a[1]-t)/.25); x, y = A["x"], A["y"]
            m = a[6]; cc = c
            if m:
                if m == "mascota": cx, cy = pts[min(len(pts)-1, max(0, round((t-A["verde"][0])*FPS)))]; forma, rx, ry = "aro", 62, 58
                elif m[0] == "aro": forma, cx, cy, rx, ry = m
                else: forma = "caja"; cx, cy, rx, ry = (m[1]+m[3])/2, (m[2]+m[4])/2, (m[3]-m[1])/2, (m[4]-m[2])/2
                pm = sale((t-a[0]-.2)/.4)*f
                if pm > .02: marca(im, a[2], forma, cx, cy, rx, ry, (min(x+c.width-60, max(x+60, cx)), y+8) if A.get("arriba") else (x+c.width+12, min(y+c.height-40, max(y+60, cy))), pm, t)
                r0, r1 = A.get("reloj", (9e9, 0))
                if m == "mascota" and r0 <= t < r1:
                    txt = f"PARADA {int(t-r0)} s"; w = fr.getlength(txt)/2+28; b = Image.new("RGBA", (int(w*2), 92)); d = ImageDraw.Draw(b)
                    d.polygon(corte(0, 0, w, 45, 10), fill=(*ROJO, 255)); d.text(s(w/2, 22), txt, font=fr, fill=(255, 255, 255), anchor="mm")
                    im.alpha_composite(b.resize((int(w), 46), Image.LANCZOS), (int(cx+86), int(cy-23)))
            if p*f < 1: cc = c.copy(); cc.putalpha(c.getchannel("A").point(lambda v: int(v*p*f)))
            im.alpha_composite(cc, (max(0, round(x-90*(1-p))), y))
        yield im

def main(id_, video, salida, *muestra):
    A = AVISOS[id_]
    p = sp.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "qtrle", salida], stdin=sp.PIPE)
    for im in fotogramas(id_, video): p.stdin.write(im.tobytes())
    p.stdin.close()
    if p.wait(): sys.exit("Falló el aviso")
    if muestra:
        sal, a, b = muestra[0], float(muestra[1]), float(muestra[2])
        sp.run(["ffmpeg", "-v", "error", "-y", "-ss", str(a), "-t", str(b-a), "-i", video, "-i", salida, "-filter_complex",
            f"[1]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p,setpts=PTS+{A['desde']-a}/TB[a];[0:v][a]overlay=eof_action=pass,format=yuv420p[v]", "-map", "[v]", "-map", "0:a", "-r", "60",
            "-c:v", "h264_nvenc", "-preset", "p4", "-rc", "vbr", "-cq", "23", "-b:v", "0", "-maxrate", "20M", "-bufsize", "40M", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
            "-af", f"afade=in:d=0.4,afade=out:st={b-a-.6}:d=0.6", "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", sal], check=True)

if __name__ == "__main__": main(*sys.argv[1:])
