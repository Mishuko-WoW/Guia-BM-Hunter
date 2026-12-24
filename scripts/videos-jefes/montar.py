"""Vídeo de un jefe para YouTube: tapa el recuadro de Archon, quita el sonido del juego, pone música y, si se dan, entrada y final.
Uso: python montar.py "<grabación.mp4>" "<salida.mp4>" <segundo de la muerte> "<canción>" [<entrada.mov> <final.mov> <segundo del corte> [<avisos.mov> <segundo en que empiezan>]]
El corte es cuando salta el logro (unos 2-3 s tras la muerte): ahí entra el final. Entrada y final: entrada_final.py.
Canciones y créditos: D:/Grabaciones/YouTube Jefes/musica · Python: Desktop/Proyecto TikTok/herramientas/.venv
"""
import subprocess as sp, sys, tempfile
from pathlib import Path
AQUI = Path(__file__).parent
video, salida, muerte, cancion, *extra = sys.argv[1:]
Path(salida).parent.mkdir(parents=True, exist_ok=True)
largo = lambda f: float(sp.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f], text=True))
dur = largo(video); BT = "scale=out_color_matrix=bt709:out_range=tv"
if extra: entrada, final, corte, *aviso = extra; corte = float(corte); dur = corte + largo(final)
with tempfile.TemporaryDirectory() as t:
    a = sp.Popen([sys.executable, AQUI/"panel.py", f"{t}/panel"])
    b = sp.Popen([sys.executable, AQUI/"cancion.py", cancion, f"{t}/m.wav", str(dur), muerte, *([str(corte-1)] if extra else [])])
    if a.wait() or b.wait(): sys.exit("Falló el panel o la música")
    ent = ["-hwaccel", "cuda", "-i", video, "-stream_loop", "-1", "-framerate", "30", "-i", f"{t}/panel/%03d.png", "-i", f"{t}/m.wav"]
    fil = f"[1]{BT},format=yuv420p[p];[0:v][p]overlay=0:794:shortest=1[j];"; aud = "[2]loudnorm=I=-15:TP=-1.5:LRA=20,aresample=48000"
    if extra:
        ent += ["-i", entrada, "-i", str(Path(entrada).with_suffix(".wav")), "-i", final]
        if aviso: ent += ["-i", aviso[0]]; fil += f"[6]{BT},format=yuva420p,setpts=PTS+{aviso[1]}/TB[w];[j][w]overlay=eof_action=pass[jw];"
        fil += (f"[{'jw' if aviso else 'j'}]trim=0:{corte+.6},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=30[k];[3]{BT},format=yuva420p[e];[5]{BT},format=yuva420p,setpts=PTS+{corte}/TB[f];"
                f"[k][e]overlay=eof_action=pass[l];[l][f]overlay=eof_action=pass,format=yuv420p[v];{aud}[m];[4:a]aresample=48000[g];[m][g]amix=2:duration=first:normalize=0,alimiter=limit=0.85:level=0[a]")
    else: fil += f"[j]format=yuv420p[v];{aud}[a]"
    sp.run(["ffmpeg", "-v", "error", "-y", *ent, "-filter_complex", fil, "-map", "[v]", "-map", "[a]", "-t", str(dur), "-map_metadata", "-1", "-r", "60",
        "-c:v", "h264_nvenc", "-preset", "p4", "-rc", "vbr", "-cq", "19", "-b:v", "0", "-maxrate", "50M", "-bufsize", "100M", "-profile:v", "high", "-g", "120", "-bf", "2",
        "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709", "-color_range", "tv", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", salida], check=True)
