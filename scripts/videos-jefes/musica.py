"""Música original (sintetizada aquí, sin muestras de nadie) para los vídeos de jefes.
Uso: python musica.py <salida.wav> <duración s> <segundo de la muerte del jefe>
La música sube por tramos y su golpe final cae justo cuando muere el jefe.
"""
import sys
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 48000
sal, DUR, FIN = sys.argv[1], float(sys.argv[2]), float(sys.argv[3])
BARRAS = max(16, round(FIN / 2.4 / 8) * 8); BAR = FIN / BARRAS; NEG = BAR / 4
rng = np.random.default_rng(3)
n = int(DUR * SR) + 1
bus = {k: np.zeros((n, 2)) for k in ("pad", "arp", "bajo", "perc", "mel")}
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
filt = lambda x, f, t="low", o=2: sosfilt(butter(o, f, t, fs=SR, output="sos"), x, axis=0)

def pon(b, x, t, v=1., pan=0.):
    i = int(t * SR)
    if i >= n: return
    x = x[:n - i]
    bus[b][i:i+len(x)] += x[:, None] * v * np.array([np.cos((pan+1)*np.pi/4), np.sin((pan+1)*np.pi/4)]) * 1.414

def sierra(f, t, arm=14, caida=1.25):
    return sum(np.sin(2*np.pi*f*k*t + k) / k**caida for k in range(1, arm+1) if f*k < 9000)

cache = {}
def nota(tipo, m, d):
    k = (tipo, m, round(d, 3))
    if k in cache: return cache[k]
    t = np.arange(int(d * SR)) / SR; f = hz(m)
    if tipo == "pad":
        x = sum(sierra(f*(1+c), t+j, 9, 1.5) for j, c in enumerate((-.0035, 0, .004)))/3
        x *= np.minimum(1, t/.35) * np.minimum(1, (d-t)/.5)
    elif tipo == "arp":
        x = sum(np.sin(2*np.pi*f*h*t) * a * np.exp(-t*(5+3*h)) for h, a in ((1, 1), (2, .5), (3, .28), (4, .12)))
        x *= np.minimum(1, t/.004) * np.minimum(1, (d-t)/.03)
    elif tipo == "bajo":
        x = np.tanh(1.5*(np.sin(2*np.pi*f*t) + .35*np.sin(4*np.pi*f*t) + .12*np.sin(6*np.pi*f*t)))
        x *= np.minimum(1, t/.008) * np.exp(-t*1.6) * np.minimum(1, (d-t)/.03)
    else:                                                     # melodía tipo cuerda/trompa
        vib = .0035*np.sin(2*np.pi*5*t)*np.minimum(1, t/.5)
        fase = 2*np.pi*f*(t + np.cumsum(vib)/SR)
        x = sum(np.sin(fase*h)/h**1.7 for h in range(1, 8)) * np.minimum(1, t/.09) * np.minimum(1, (d-t)/.18)
    cache[k] = x; return x

def tambor(f0, d, aire):
    t = np.arange(int(d*SR))/SR
    x = np.sin(2*np.pi*(f0*t + f0*.9*(1-np.exp(-t*28))/28)) * np.exp(-t*4.2/d)
    return x + aire*filt(rng.standard_normal(len(t)), 1800)*np.exp(-t*30)
BOMBO, TIMBAL, TIMBAL2 = tambor(48, .7, .5), tambor(78, .5, .7), tambor(104, .4, .7)
tt = np.arange(int(.22*SR))/SR
CAJA = filt(rng.standard_normal(len(tt)), [900, 7000], "band")*np.exp(-tt*20) + .5*np.sin(2*np.pi*185*tt)*np.exp(-tt*24)
CHAR = filt(rng.standard_normal(int(.06*SR)), 7500, "high")*np.exp(-np.arange(int(.06*SR))/SR*70)
tg = np.arange(int(4*SR))/SR
GOLPE = np.tanh(1.6*(np.sin(2*np.pi*(36*tg + 40*(1-np.exp(-tg*9))/9))*np.exp(-tg*1.3) + .35*filt(rng.standard_normal(len(tg)), 900)*np.exp(-tg*2.6)))
tr = np.arange(int(2*BAR*SR))/SR; u = tr/tr[-1]
r = rng.standard_normal(len(tr)); SUBE = (filt(r, 1200)*(1-u) + filt(r, [1500, 6500], "band")*u)*u**2.4

# Re menor. Acordes: (bajo, notas)
A = [(38, (57, 62, 65)), (34, (58, 62, 65)), (41, (57, 60, 65)), (36, (55, 60, 64))]
B = [(43, (58, 62, 67)), (38, (57, 62, 65)), (34, (58, 62, 65)), (33, (57, 61, 64))]
MEL = [[(74, 2), (77, 1), (76, 1)], [(74, 3), (72, 1)], [(72, 2), (69, 1), (72, 1)], [(76, 3), (74, 1)],
       [(74, 2), (79, 1), (77, 1)], [(77, 2), (76, 1), (74, 1)], [(74, 2), (77, 2)], [(76, 2), (73, 2)]]
# energía de cada grupo de 8 compases: 0 ambiente, 1 pulso, 2 ritmo, 3 todo
base = [0, 1, 2, 2, 3, 3, 1, 2, 3, 3, 2, 3, 3]
g = BARRAS // 8
nivel = [base[round(i*(len(base)-1)/(g-1))] for i in range(g)]
for b in range(BARRAS):
    T = b*BAR; e = nivel[b//8]; q = b % 8; raiz, ac = (A if q < 4 else B)[q % 4]
    for i, m in enumerate(ac): pon("pad", nota("pad", m, BAR+.45), T, .20, (-.6, 0, .6)[i])
    pon("pad", nota("pad", raiz+12, BAR+.45), T, .16)
    dib = [ac[0], ac[1], ac[2], ac[1]+12, ac[2], ac[1], ac[0]+12, ac[2]]
    if e >= 1:
        for i in range(16 if e == 3 else 8):
            p = BAR/(16 if e == 3 else 8)
            pon("arp", nota("arp", dib[i % 8]+12, .5), T+i*p, (.20 if i % 4 else .28)*rng.uniform(.85, 1.05), .55*np.sin(i*1.9+b))
        for i in range(8): pon("bajo", nota("bajo", raiz, NEG/2*.95), T+i*NEG/2, .30 if i % 2 else .36)
    else: pon("bajo", nota("bajo", raiz, BAR), T, .28)
    if e == 1: pon("perc", BOMBO, T, .55); pon("perc", TIMBAL, T+2.5*NEG, .25)
    if e >= 2:
        for i in (0, 1, 2, 3) if e == 3 else (0, 2): pon("perc", BOMBO, T+i*NEG, .75)
        for i in (1, 3): pon("perc", CAJA, T+i*NEG, .42)
        for i in range(8): pon("perc", CHAR, T+(i+.5)*NEG/2 if e == 3 else T+i*NEG/2, .16, .3)
        for i, z, v in ((1.5, TIMBAL, .36), (2.75, TIMBAL2, .28), (3.5, TIMBAL, .38)): pon("perc", z, T+i*NEG, v, -.3)
    if e == 3 or (e == 2 and b//8 >= g//2):
        t = T
        for m, d in MEL[q]:
            pon("mel", nota("mel", m, d*NEG*1.04), t, .24); 
            if e == 3: pon("mel", nota("mel", m-12, d*NEG*1.04), t, .15, .3)
            t += d*NEG
    if q == 7:
        for i in range(8): pon("perc", TIMBAL if i % 2 else TIMBAL2, T+2*NEG+i*NEG/4, .18+.05*i, .4-.1*i)
    if q == 6: pon("perc", SUBE, T, .22)
    if q == 0 and e >= 2: pon("perc", GOLPE, T, .5)
pon("perc", GOLPE, FIN, .9); pon("bajo", nota("bajo", 26, 5), FIN, .4)
for m, p in ((50, 0), (57, -.5), (62, .5), (66, -.3), (69, .3), (74, 0)): pon("pad", nota("pad", m, DUR-FIN+1 if DUR-FIN > 2 else 3), FIN, .2, p)

ti = np.arange(int(2.6*SR))/SR
ir = filt(rng.standard_normal((len(ti), 2)), 5200)*np.exp(-ti*2.6)[:, None]; ir /= np.sqrt((ir**2).sum(0))
bus["pad"] = filt(bus["pad"], 2600); bus["mel"] = filt(bus["mel"], 3800)
mezcla = sum(bus.values())
envio = bus["pad"]*.35 + bus["arp"]*.45 + bus["mel"]*.5 + filt(bus["perc"], 250, "high")*.18
mezcla = mezcla + np.stack([fftconvolve(envio[:, c], ir[:, c])[:n] for c in (0, 1)], 1)
mezcla = filt(mezcla, 28, "high")
t = np.arange(n)/SR
mezcla *= (np.minimum(1, t/1.5) * np.clip((DUR-t)/4, 0, 1))[:, None]
mezcla = np.tanh(mezcla/np.percentile(abs(mezcla), 99.7)*.55)
wavfile.write(sal, SR, (mezcla/abs(mezcla).max()*.89*32767).astype("int16"))
print("compases", BARRAS, "bpm", round(240/BAR, 1), "niveles", nivel)
