"""Panel de Mishuko que tapa el recuadro «ARCHON · RECORD YOUR GAME» de las grabaciones (1920x1080).
Uso: python panel.py <carpeta de salida>  -> 000.png ... (bucle perfecto de 10 s a 30 fps, 418x286)
"""
import math, random, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageChops

KIT = Path.home() / "Desktop/Proyecto TikTok"
W, H, K, N = 418, 286, 3, 300
LIMA, TEXTO = (196, 215, 11), (236, 238, 228)

def letra(peso, t): return ImageFont.truetype(str(KIT / f"herramientas/fuentes/BarlowCondensed-{peso}.ttf"), round(t * K))
def s(*v): return [round(x * K) for x in v]
def corte(x, y, w, h, c): return [tuple(s(*p)) for p in ((x, y), (x+w-c, y), (x+w, y+c), (x+w, y+h), (x+c, y+h), (x, y+h-c))]

def fondo():
    y, x = np.mgrid[0:H*K, 0:W*K].astype(float); x /= W*K; y /= H*K
    base = np.array([9, 12, 8.]) + np.array([20, 27, 13.]) * (1 - y)[..., None]
    halo = np.exp(-(((x-.22)/.34)**2 + ((y-.32)/.42)**2))[..., None]
    img = base + halo * np.array([62, 72, 6.])
    img += (((x*1.46 + y) % .12) < .045)[..., None] * (np.clip(x-.35, 0, 1) * (1-y))[..., None] * np.array([26, 30, 4.])
    return Image.fromarray(img.clip(0, 255).astype("uint8")).convert("RGBA")

def web(d, x, y, r):
    g = round(2.4*K)
    d.ellipse(s(x-r, y-r, x+r, y+r), outline=LIMA, width=g)
    d.ellipse(s(x-r*.45, y-r, x+r*.45, y+r), outline=LIMA, width=g)
    d.line(s(x-r, y, x+r, y), fill=LIMA, width=g)

def tiktok(im, x, y, h):
    def nota(col, dx, dy):
        c = Image.new("RGBA", im.size); d = ImageDraw.Draw(c); u = h/24; X, Y = x-h/2+dx, y-h/2+dy
        a = lambda *v: s(*[(X if i % 2 == 0 else Y)+q*u for i, q in enumerate(v)])
        d.rectangle(a(12.4, 1, 16.4, 16.5), fill=col)
        d.ellipse(a(3.2, 9.2, 16.4, 22.6), fill=col); d.ellipse(a(7.2, 13.2, 12.4, 18.6), fill=(0, 0, 0, 0))
        d.rectangle(a(12.4, 1, 16.4, 16), fill=col)
        d.pieslice(a(12.4, -6.2, 27.4, 9.6), 90, 180, fill=col); d.pieslice(a(16.4, -4.4, 25.4, 5.6), 90, 180, fill=(0, 0, 0, 0))
        im.alpha_composite(c)
    nota((37, 244, 238, 255), -1.3, -1); nota((254, 44, 85, 255), 1.3, 1); nota((255, 255, 255, 255), 0, 0)

def estatico():                                             # diseño B, elegido por Mishuko el 23-12-2026
    im = fondo(); d = ImageDraw.Draw(im); x = 190
    d.text(s(x, 88), "GUÍA HUNTER BM", font=letra("ExtraBold", 31), fill=TEXTO, anchor="lm")
    d.rectangle(s(x, 113, x+46, 116), fill=LIMA)
    web(d, x+10, 151, 10); tiktok(im, x+10, 191, 23); d = ImageDraw.Draw(im)
    d.text(s(x+30, 151), "guiahunterbm.com", font=letra("Bold", 27), fill=LIMA, anchor="lm")
    d.text(s(x+30, 191), "@mishuko.wow", font=letra("SemiBold", 27), fill=TEXTO, anchor="lm")
    d.rectangle(s(0, 0, W, 2), fill=LIMA); d.rectangle(s(W-2, 0, W, H), fill=LIMA)
    return im.resize((W, H), Image.LANCZOS)

def main(sal):
    sal.mkdir(parents=True, exist_ok=True)
    base = estatico()
    logo = Image.open(KIT / "brutos/marca/logo.png").convert("RGBA").resize((168, 168), Image.LANCZOS)
    aura = Image.new("L", (W, H)); ImageDraw.Draw(aura).ellipse((9, 57, 181, 229), fill=255); aura = aura.filter(ImageFilter.GaussianBlur(11))
    filas = Image.new("L", (W, H)); d = ImageDraw.Draw(filas)
    d.rectangle((0, 3, W-3, H), fill=90); d.ellipse((15, 63, 175, 223), fill=255)
    yy, xx = np.mgrid[0:H, 0:W]; mf = np.asarray(filas)/255
    random.seed(7); motas = [(random.random(), random.random(), random.choice((1, 2)), random.uniform(1.2, 2.4)) for _ in range(16)]
    for i in range(N):
        f = i/N; im = base.copy()
        p = .30 + .22*math.sin(2*math.pi*f*3)
        im.paste(Image.new("RGBA", (W, H), (*LIMA, 255)), (0, 0), aura.point(lambda v: int(v*p)))
        chispa = Image.new("RGBA", (W, H)); dc = ImageDraw.Draw(chispa)
        for mx, my, v, r in motas:
            q = (my + f*v) % 1; X = mx*W + 7*math.sin(2*math.pi*(f*2+mx)); Y = H*(1-q)
            dc.ellipse((X-r, Y-r, X+r, Y+r), fill=(220, 239, 58, int(150*math.sin(math.pi*q))))
        im.alpha_composite(chispa); im.alpha_composite(logo, (11, 59))
        c = -150 + (f*10/1.6)*760 if f < .16 else 9999          # destello: 1 vez cada 10 s
        br = np.exp(-(((xx + yy*.5) - c)/26)**2)*mf*85
        a = np.asarray(im.convert("RGB")).astype(float) + br[..., None]*np.array([1, 1, .7])
        Image.fromarray(a.clip(0, 255).astype("uint8")).save(sal / f"{i:03d}.png", compress_level=1)

if __name__ == "__main__": main(Path(sys.argv[1]))
