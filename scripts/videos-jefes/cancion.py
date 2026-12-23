"""Ajusta una canción a un vídeo: la repite si es corta y hace que su final caiga con la muerte del jefe.
Uso: python cancion.py <canción> <salida.wav> <duración s> <segundo de la muerte del jefe> [segundo en que vuelve a empezar para el final]
Se coloca de atrás hacia delante: la última vuelta acaba con el jefe y cada vuelta entra sobre la cola de la anterior.
"""
import subprocess as sp, sys
import numpy as np
from scipy.io import wavfile
SR = 48000
origen, sal, dur, muerte = sys.argv[1], sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
a = np.frombuffer(sp.check_output(["ffmpeg", "-v", "error", "-i", origen, "-ac", "2", "-ar", str(SR), "-f", "f32le", "-"]), np.float32).reshape(-1, 2).astype(float)
b = SR // 10
db = np.array([20*np.log10(np.sqrt((a[i:i+b]**2).mean()) + 1e-9) for i in range(0, len(a)-b, b)]); medio = np.percentile(db, 60)
ini = max(0, np.argmax(db > medio-22) * b - b)                   # sin el silencio del principio
final = (len(db) - np.argmax(db[::-1] > medio-8)) * b             # donde acaba la música (lo demás es cola)
n = int(dur*SR); out = np.zeros((n, 2)); pos = int((muerte+1.5)*SR) - final; cortes = []
a[:ini] = 0; a[ini:ini+b//4] *= np.linspace(0, 1, b//4)[:, None]
while True:
    d, h = max(0, pos), min(n, pos+len(a))
    if h > d: out[d:h] += a[d-pos:h-pos]
    if pos + ini <= 0: break
    cortes.append(round((pos+ini)/SR, 1)); pos = pos + ini - final
if len(sys.argv) > 5:                                           # otra vuelta, algo más baja, bajo la pantalla final
    i = int(float(sys.argv[5])*SR); h = min(n, i+len(a)); out[i-int(.4*SR):i] *= np.linspace(1, .35, int(.4*SR))[:, None]; out[i:] *= .35; out[i:h] += a[:h-i]*.85
t = np.arange(n)/SR
out *= (np.minimum(1, t/2) * np.clip((dur-t)/3, 0, 1))[:, None]
wavfile.write(sal, SR, (out/max(1, abs(out).max())*.98*32767).astype("int16"))
print("vueltas nuevas en los segundos", sorted(cortes), "| final de la canción", round(final/SR, 1))
