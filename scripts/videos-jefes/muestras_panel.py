"""Muestras del panel (fijas) para elegir diseño. Uso: python muestras_panel.py <captura.png> <carpeta de salida>"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
from panel import KIT, W, H, K, LIMA, TEXTO, letra, s, corte, fondo, web, tiktok
GRIS = (165, 174, 154)
LOGO = Image.open(KIT / "brutos/marca/logo.png").convert("RGBA")

def nuevo():
    im = fondo(); d = ImageDraw.Draw(im); return im, d
def logo(im, cx, cy, t):
    a = Image.new("L", im.size); ImageDraw.Draw(a).ellipse(s(cx-t/2, cy-t/2, cx+t/2, cy+t/2), fill=105)
    a = a.filter(ImageFilter.GaussianBlur(10*K)); im.paste(Image.new("RGBA", im.size, (*LIMA, 255)), (0, 0), a)
    im.alpha_composite(LOGO.resize((round(t*K),)*2, Image.LANCZOS), tuple(s(cx-t/2, cy-t/2)))
def marco(d): d.rectangle(s(0, 0, W, 2), fill=LIMA); d.rectangle(s(W-2, 0, W, H), fill=LIMA)
def enlace(im, d, x, y, cual, t, icono=True, centro=False):
    txt = {"web": "guiahunterbm.com", "tt": "@mishuko.wow"}[cual]; f = letra("SemiBold" if cual == "tt" else "Bold", t)
    an = d.textlength(txt, font=f)/K; r = t*.36; hueco = r*2+10 if icono else 0
    if centro: x -= (an+hueco)/2
    if icono: web(d, x+r, y, r) if cual == "web" else tiktok(im, x+r, y, t*.86)
    d = ImageDraw.Draw(im); d.text(s(x+hueco, y), txt, font=f, fill=LIMA if cual == "web" else TEXTO, anchor="lm")

def a():   # logo grande centrado y los dos enlaces debajo
    im, d = nuevo(); logo(im, W/2, 97, 172)
    enlace(im, d, W/2, 212, "web", 32, centro=True); enlace(im, d, W/2, 252, "tt", 26, centro=True); marco(d); return im
def b():   # logo a la izquierda, texto a la derecha
    im, d = nuevo(); logo(im, 95, 143, 168); x = 194
    d.text(s(x, 88), "GUÍA HUNTER BM", font=letra("ExtraBold", 31), fill=TEXTO, anchor="lm")
    d.rectangle(s(x, 113, x+46, 116), fill=LIMA)
    enlace(im, d, x, 151, "web", 27); enlace(im, d, x, 191, "tt", 27); marco(d); return im
def c():   # el de la prueba 1, aligerado
    im, d = nuevo(); logo(im, 88, 92, 146); x = 178
    d.text(s(x, 76), "GUÍA HUNTER", font=letra("ExtraBold", 37), fill=TEXTO, anchor="lm")
    d.text(s(x, 113), "BM FOREVER", font=letra("ExtraBold", 37), fill=LIMA, anchor="lm")
    d.line(s(24, 184, W-24, 184), fill=(74, 86, 24), width=K)
    enlace(im, d, 24, 215, "web", 28); enlace(im, d, 24, 252, "tt", 28); marco(d); return im
def dd():  # logo grande y una franja abajo con los enlaces
    im, d = nuevo(); logo(im, W/2, 113, 204)
    d.rectangle(s(0, 236, W, H), fill=(6, 8, 5)); d.line(s(0, 236, W, 236), fill=(112, 124, 14), width=K)
    enlace(im, d, 16, 262, "web", 25); enlace(im, d, 238, 262, "tt", 25); marco(d); return im
def e():   # minimo: solo logo y web
    im, d = nuevo(); logo(im, W/2, 112, 200)
    enlace(im, d, W/2, 246, "web", 34, icono=False, centro=True); marco(d); return im
cap, sal = Image.open(sys.argv[1]).convert("RGB"), Path(sys.argv[2]); sal.mkdir(parents=True, exist_ok=True)
hoja = Image.new("RGB", (3*640+40, 2*500+30), (20, 22, 18)); dh = ImageDraw.Draw(hoja)
from PIL import ImageFont
F = ImageFont.truetype(str(KIT/"herramientas/fuentes/BarlowCondensed-Black.ttf"), 40)
for i, (n, f) in enumerate(zip("ABCDE", (a, b, c, dd, e))):
    p = f().resize((W, H), Image.LANCZOS).convert("RGB"); v = cap.copy(); v.paste(p, (0, 794)); v.save(sal/f"panel-{n}.jpg", quality=93)
    x, y = 10+(i % 3)*650, 10+(i//3)*510
    hoja.paste(v.crop((0, 640, 640, 1080)), (x, y+50)); dh.text((x+4, y), f"PANEL {n}", font=F, fill=LIMA)
hoja.save(sal/"todos.jpg", quality=93)
