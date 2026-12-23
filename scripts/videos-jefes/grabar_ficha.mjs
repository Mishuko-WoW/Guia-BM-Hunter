// Captura la ficha de un jefe entera y graba su mapa animado (para el final de los vídeos).
// Uso: node grabar_ficha.mjs <url de la ficha> <carpeta de salida> <momento 0…n | todos> <segundos> [explicaciones que se salta]
// Deja ficha.png, mapa.json ({x, y, w, h, fps}) y mapa-<n>.mp4. Necesita la web en local y Edge o Chrome.
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const [url, sal, cual, seg, salta = 0] = process.argv.slice(2);
fs.mkdirSync(sal, { recursive: true });
const exe = ['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Google/Chrome/Application/chrome.exe'].find(fs.existsSync);
const W = 1360, H = 1000, FPS = 60, espera = (ms) => new Promise((r) => setTimeout(r, ms));

async function sesion(puerto, trabajo) {
  const perfil = path.resolve(sal, `perfil-${puerto}`);
  const nav = spawn(exe, ['--headless=new', '--hide-scrollbars', `--user-data-dir=${perfil}`, `--remote-debugging-port=${puerto}`, `--window-size=${W},${H}`, 'about:blank'], { stdio: 'ignore' });
  try {
    let t; for (let i = 0; i < 40 && !t; i++) { await espera(250); t = await fetch(`http://127.0.0.1:${puerto}/json`).then((r) => r.json()).then((l) => l.find((p) => p.type === 'page')).catch(() => null); }
    const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
    let n = 0; const pend = new Map(), oye = {};
    ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { const [ok, no] = pend.get(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); } else oye[m.method]?.(m.params); };
    const cdp = (method, params = {}) => new Promise((ok, no) => { pend.set(++n, [ok, no]); ws.send(JSON.stringify({ id: n, method, params })); });
    const js = async (expression) => (await cdp('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })).result.value;
    await cdp('Page.enable'); await cdp('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await cdp('Page.navigate', { url }); await espera(3500);
    await js(`(async()=>{for(let y=0;y<document.body.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,90))}scrollTo(0,0)})()`);
    await trabajo({ cdp, js, oye }); ws.close();
  } finally { nav.kill(); }
}
const caja = `(()=>{const r=document.querySelector('.jf-mapa').getBoundingClientRect();return {x:r.x,y:r.y+scrollY,w:r.width,h:r.height,n:document.querySelectorAll('.jf-momentos button').length}})()`;
let c;
await sesion(9331, async ({ cdp, js }) => {
  await espera(600); c = await js(caja);
  const { data } = await cdp('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width: W, height: await js('document.documentElement.scrollHeight'), scale: 1 } });
  fs.writeFileSync(path.join(sal, 'ficha.png'), Buffer.from(data, 'base64')); fs.writeFileSync(path.join(sal, 'mapa.json'), JSON.stringify({ ...c, fps: FPS }));
});
const lista = cual === 'todos' ? Array.from({ length: c.n }, (_, i) => i) : [Number(cual)];
await Promise.all(lista.map((m) => sesion(9340 + m, async ({ cdp, js, oye }) => {
  const dir = path.join(sal, `f${m}`); fs.mkdirSync(dir, { recursive: true }); const cuadros = [];
  await js(`scrollTo({top:${Math.round(c.y - 60)},behavior:'instant'})`); await espera(500);
  oye['Page.screencastFrame'] = (p) => { const f = `${cuadros.length}.jpg`; cuadros.push([p.metadata.timestamp, f]); fs.writeFileSync(path.join(dir, f), Buffer.from(p.data, 'base64')); cdp('Page.screencastFrameAck', { sessionId: p.sessionId }); };
  await js(`document.querySelectorAll('.jf-momentos button')[${m}].click()`); await espera(400);
  for (let i = 0; i < salta; i++) { await js(`document.querySelector('.jf-mapa [data-salto="1"]').click()`); await espera(250); }
  if (salta > 0) await js(`document.querySelector('.jf-mapa [data-pausa]').click()`); // al saltar, el mapa se queda en pausa
  await cdp('Page.startScreencast', { format: 'jpeg', quality: 93, everyNthFrame: 1 }); await espera(seg * 1000); await cdp('Page.stopScreencast');
  const y = await js('scrollY'); let k = 0; const t0 = cuadros[0][0]; const lin = [];
  for (let i = 0; i < seg * FPS; i++) { while (k + 1 < cuadros.length && cuadros[k + 1][0] - t0 <= i / FPS) k++; lin.push(`file '${path.resolve(dir, cuadros[k][1]).replaceAll('\\', '/')}'\nduration ${1 / FPS}`); }
  fs.writeFileSync(path.join(dir, 'l.txt'), lin.join('\n'));
  const par = (v) => Math.round(v / 2) * 2;
  spawnSync('ffmpeg', ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(dir, 'l.txt'), '-vf', `crop=${par(c.w)}:${par(c.h)}:${Math.round(c.x)}:${Math.round(c.y - y)}`, '-r', `${FPS}`, '-c:v', 'libx264', '-crf', '14', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', path.join(sal, `mapa-${m}.mp4`)], { stdio: 'inherit' });
  console.log('momento', m, 'cuadros', cuadros.length, 'en', (cuadros.at(-1)[0] - t0).toFixed(1), 's');
})));
console.log(c);
