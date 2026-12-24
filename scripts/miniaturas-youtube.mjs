// Miniaturas de YouTube (1920×1080) de los jefes de las bandas de Forever: Cavernas del Túmulo, Cima Hyjal y Onyxia.
// Uso: node scripts/miniaturas-youtube.mjs [id …]   → informes/miniaturas-jefes/<id>.jpg (no se publican en la web)
// Fondo = public/jefes/<id>.webp (o `fondo`, en informes/miniaturas-jefes/fondos/) desenfocado; figura = informes/miniaturas-jefes/figuras/<id>.webp (sin fondo).
// Si existe fondos/<id>.jpg (la sala del jefe, sin interfaz) va ese fondo nítido y sin rayos: estilo elegido por Mishuko el 24-12-2026 para Cavernas del Túmulo. `luz` = cuánto se aclara.
// La esquina de abajo a la derecha va sin texto: ahí pone YouTube la duración.
// --capas=<carpeta> → además, cada pieza en su PNG, para la entrada animada de los vídeos (scripts/videos-jefes/entrada_final.py).
// Colocación de los logos: --logos=0…6 (ver LOGOS) → <id>-logos-<n>.jpg; sin la opción usa la 3 (elegida por Mishuko).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const W = 1920, H = 1080;
const DIR = 'informes/miniaturas-jefes';
const FUENTE = 'Barlow Condensed';
const LIMA = '#d9f014', TINTA = '#0b0f02';

const HYJAL = { raid: 'RAID · CIMA HYJAL', fondo: 'cima-hyjal' };

// lineas = nombre; color = rayos y halo; alto = altura de la figura; x/y = centro y borde superior de la figura
const JEFES = {
  chillhowl: { n: 1, lineas: ['AULLIDO', 'GÉLIDO'], color: '#1a9fe8', luz: 1.6, alto: 1010, x: 1370, y: 90 },
  'anciano-garranudo': { n: 2, lineas: ['ANCIANO', 'GARRANUDO'], color: '#ff9a2e', luz: 1.9, alto: 1180, x: 1440, y: 40 },
  khalith: { n: 3, lineas: ['KHALITH'], color: '#e83a6a', luz: 1.5, alto: 900, x: 1430, y: 90 },
  amethrax: { n: 4, lineas: ['AMETHRAX'], color: '#b53dff', luz: 1.7, alto: 1330, x: 1430, y: 25 },
  'pozo-de-las-penas': { n: 5, lineas: ['POZO DE', 'LAS PENAS'], color: '#18c8b4', luz: 1.6, alto: 960, x: 1370, y: 70 },
  'ravus-y-darlissa': { n: 6, lineas: ['RAVUS Y', 'DARLISSA'], color: '#ff3da8', luz: 1.7, alto: 860, x: 1520, y: 135 },
  dellynar: { n: 7, lineas: ['DEL’LYNAR'], color: '#8a4dff', luz: 1.8, alto: 1750, x: 1430, y: 30 },
  sonya: { n: 8, lineas: ['SONYA'], color: '#6a7cff', luz: 1.9, alto: 1750, x: 1430, y: 30 },
  umbrinoth: { n: 9, lineas: ['UMBRINOTH'], color: '#5bff3a', alto: 1200, x: 1480, y: 40 },
  // Cima Hyjal: nombres del logro 62034. Sin número: solo el primero y el último son fijos, el resto se elige por el camino
  bandalar: { ...HYJAL, lineas: ['BANDALAR'], color: '#ff8a1f', alto: 1600, x: 1450, y: 30 },
  'viejo-acechapenumbras': { ...HYJAL, lineas: ['VIEJO', 'ACECHAPENUMBRAS'], color: '#7dff3a', alto: 1200, x: 1470, y: 30 },
  'batallon-tiempo-perdido': { ...HYJAL, lineas: ['BATALLÓN', 'TIEMPO PERDIDO'], color: '#35b6ff', alto: 930, x: 1395, y: 130 },
  sylvestris: { ...HYJAL, lineas: ['SYLVESTRIS'], color: '#ffc21f', alto: 1750, x: 1470, y: 30 },
  anara: { ...HYJAL, lineas: ['ANARA'], color: '#3ad0ff', alto: 1750, x: 1440, y: 30 },
  'anciano-minderel': { ...HYJAL, lineas: ['ANCIANO', 'MINDEREL'], color: '#b53dff', alto: 1700, x: 1460, y: 30 },
  'rastreador-ventoleve': { ...HYJAL, lineas: ['RASTREADOR', 'VENTOLEVE'], color: '#20e0c0', alto: 1750, x: 1470, y: 30 },
  'anciano-de-la-descomposicion': { ...HYJAL, lineas: ['ANCIANO DE LA', 'DESCOMPOSICIÓN'], color: '#a8d820', alto: 1250, x: 1470, y: 30 },
  gharalis: { ...HYJAL, lineas: ['GHARALIS'], color: '#ff3d7a', alto: 980, x: 1410, y: 80 },
  kathris: { ...HYJAL, lineas: ['KATHRIS'], color: '#4a8cff', chico: true, alto: 1350, x: 1440, y: 30 },
  'consejo-de-las-espinas': { ...HYJAL, lineas: ['CONSEJO DE', 'LAS ESPINAS'], color: '#ff3da8', alto: 1000, x: 1490, y: 235 },
  nythus: { ...HYJAL, lineas: ['NYTHUS'], color: '#5bff3a', alto: 1350, x: 1450, y: 30 },
  'el-rey-salvaje': { ...HYJAL, lineas: ['EL REY', 'SALVAJE'], color: '#ff6a1f', alto: 1750, x: 1460, y: 30 },
  onyxia: { raid: 'RAID · GUARIDA DE ONYXIA', fondo: 'onyxia', lineas: ['ONYXIA'], color: '#ff4a1f', alto: 830, x: 1400, y: 170 },
};

// Logos: [izquierda, arriba, altura] del canal y del juego
const LOGOS = {
  0: { canal: [50, 830, 226], juego: [310, 844, 200] },
  1: { canal: [40, 762, 300], juego: [370, 766, 296] },
  2: { canal: [440, 850, 200], juego: [36, 742, 326] },
  3: { canal: [1655, 28, 236], juego: [40, 742, 326] },
  4: { canal: [40, 762, 300], juego: [1590, 24, 250] },
  5: { canal: [830, 540, 270], juego: [40, 742, 326] },
  6: { canal: [400, 756, 308], juego: [1590, 24, 250] },
};

const svg = (w, h, dentro) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${dentro}</svg>`);

/** Texto con borde grueso, recortado a su tamaño y encajado en `ancho` × `alto` */
async function texto(t, { ancho, alto, relleno, borde = 0 }) {
  const w = 400 + t.length * 260;
  const img = await sharp(svg(w, 620, `
    <defs><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset=".35" stop-color="#fff"/><stop offset=".85" stop-color="${LIMA}"/></linearGradient></defs>
    <text x="150" y="450" font-family="${FUENTE}" font-weight="900" font-style="italic" font-size="420" fill="${relleno ?? 'url(#r)'}"
      ${borde ? `stroke="#050505" stroke-width="${borde}" stroke-linejoin="round" paint-order="stroke"` : ''}>${t}</text>`)).png().toBuffer();
  return sharp(await sharp(img).trim({ threshold: 1 }).png().toBuffer()).resize(ancho, alto, { fit: 'inside' }).png().toBuffer({ resolveWithObject: true });
}

/** Silueta de la figura, ensanchada `g` píxeles y de un color */
async function silueta(fig, w, h, g, color) {
  const alfa = await sharp(fig).extractChannel(3).blur(g / 2).linear(12, -12 * 26).toColourspace('b-w').raw().toBuffer();
  return sharp({ create: { width: w, height: h, channels: 3, background: color } }).joinChannel(alfa, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
}

async function miniatura(id, version) {
  const j = JEFES[id];
  // Fondo: la escena del jefe desenfocada, viva y con rayos que salen de detrás de la figura
  const rayos = Array.from({ length: 18 }, (_, i) => {
    const a = (i * Math.PI) / 9, b = a + Math.PI / 20, R = 2400;
    return `<path d="M${j.x} 520L${j.x + Math.cos(a) * R} ${520 + Math.sin(a) * R}L${j.x + Math.cos(b) * R} ${520 + Math.sin(b) * R}Z"/>`;
  }).join('');
  const sala = `${DIR}/fondos/${id}.jpg`, conSala = fs.existsSync(sala);
  const tinte = svg(W, H, `<rect width="${W}" height="${H}" fill="${j.color}" fill-opacity=".6"/>`);
  const fondo = conSala
    ? await sharp(await sharp(sala).resize(W, H, { fit: 'cover' }).linear(j.luz ?? 1.7, 14).toBuffer()).modulate({ saturation: 1.45, brightness: 1.25 }).composite([{ input: tinte, blend: 'soft-light' }]).toBuffer()
    : await sharp(j.fondo ? `${DIR}/fondos/${j.fondo}.webp` : `public/jefes/${id}.webp`).resize(W, H, { fit: 'cover' }).blur(26).modulate({ saturation: 1.7, brightness: 1.15 }).toBuffer();
  const luz = svg(W, H, `
    <defs>
      <radialGradient id="h" gradientUnits="userSpaceOnUse" cx="${j.x}" cy="520" r="900"><stop offset="0" stop-color="#fff" stop-opacity="${conSala ? .6 : .75}"/><stop offset=".3" stop-color="${j.color}" stop-opacity="${conSala ? .6 : .75}"/><stop offset="1" stop-color="${j.color}" stop-opacity="0"/></radialGradient>
      <linearGradient id="s"><stop offset="0" stop-color="#000" stop-opacity="${conSala ? .3 : .78}"/><stop offset=".62" stop-color="#000" stop-opacity="0"/></linearGradient>
    </defs>
    ${conSala ? '' : `<g fill="${j.color}" fill-opacity=".28">${rayos}</g>`}<rect width="${W}" height="${H}" fill="url(#h)"/><rect width="${W}" height="${H}" fill="url(#s)"/>`);

  // Figura con contorno blanco y sombra
  const M = 60;
  const f = await sharp(`${DIR}/figuras/${id}.webp`).resize({ height: j.alto }).modulate({ saturation: 1.25, brightness: 1.12 }).sharpen()
    .extend({ top: M, bottom: M, left: M, right: M, background: '#0000' }).png().toBuffer({ resolveWithObject: true });
  const { width: fw, height: fh } = f.info;
  const lienzo = { create: { width: W, height: H, channels: 4, background: '#0000' } };
  const fx = Math.round(j.x - fw / 2), fy = j.y - M;
  const corta = async (b, dx = 0, dy = 0) => { // recorta lo que se sale de la miniatura
    const x = fx + dx, y = fy + dy, l = Math.max(0, -x), t = Math.max(0, -y);
    return { input: await sharp(b).extract({ left: l, top: t, width: Math.min(fw - l, W - Math.max(0, x)), height: Math.min(fh - t, H - Math.max(0, y)) }).png().toBuffer(), left: Math.max(0, x), top: Math.max(0, y) };
  };
  const figura = await sharp(lienzo).composite([
    await corta(await silueta(f.data, fw, fh, 26, '#050505'), 14, 14),
    await corta(await silueta(f.data, fw, fh, 18, '#ffffff')),
    await corta(f.data),
  ]).png().toBuffer();

  // Textos: nombre enorme, cinta «POV HUNTER BM» y etiqueta con la raid; todo el bloque, girado
  const una = j.lineas.length === 1;
  const nombres = await Promise.all(j.lineas.map((t) => texto(t, { ancho: 1090, alto: una ? 330 : 236, borde: 62 })));
  const cinta = await texto('POV HUNTER BM', { ancho: 700, alto: 104, relleno: TINTA });
  const raid = await texto(j.raid ?? `JEFE ${j.n} · CAVERNAS DEL TÚMULO`, { ancho: 700, alto: 50, relleno: '#ffffff' });
  const altoN = nombres.reduce((s, n) => s + n.info.height - 14, 0);
  const cajaRaid = 86, cajaCinta = 164, total = cajaRaid + 16 + altoN + 20 + cajaCinta;
  const capas = [], cw = 1180;
  let y = 60;
  const banda = (w, h, color) => svg(w, h, `<path d="M22 0H${w}L${w - 22} ${h}H0Z" fill="${color}"/>`);
  const rw = raid.info.width + 90;
  capas.push({ input: banda(rw, cajaRaid, TINTA), left: 40, top: y }, { input: raid.data, left: 85, top: y + Math.round((cajaRaid - raid.info.height) / 2) });
  y += cajaRaid + 16;
  for (const n of nombres) { capas.push({ input: n.data, left: 20, top: y }); y += n.info.height - 14; }
  y += 20;
  const kw = cinta.info.width + 110;
  capas.push({ input: banda(kw, cajaCinta, '#050505'), left: 50, top: y + 12 }, { input: banda(kw, cajaCinta, LIMA), left: 40, top: y }, { input: cinta.data, left: 95, top: y + Math.round((cajaCinta - cinta.info.height) / 2) });
  const bloque = await sharp({ create: { width: cw, height: total + 120, channels: 4, background: '#0000' } }).composite(capas).png().toBuffer();
  const girado = await sharp(bloque).rotate(-4, { background: '#0000' }).png().toBuffer({ resolveWithObject: true });

  const { canal, juego } = LOGOS[version ?? 3];
  const forever = !version && (!una || altoN > 280 || j.chico) ? [44, 802, 266] : juego; // bloque de texto alto: Forever más pequeño para no pisar la cinta
  const logo = await sharp(`${DIR}/figuras/logo.webp`).resize({ height: canal[2] }).png().toBuffer();
  const imgJuego = await sharp('public/brand/realms/forever.webp').resize({ height: forever[2] }).png().toBuffer();
  const sale = path.join(DIR, `${id}${version ? `-logos-${version}` : ''}.jpg`);
  await sharp(fondo).composite([
    { input: luz },
    { input: figura },
    { input: girado.data, left: 30, top: Math.round((una ? 440 : 390) - girado.info.height / 2) },
    { input: logo, left: canal[0], top: canal[1] },
    { input: imgJuego, left: forever[0], top: forever[1] },
  ]).jpeg({ quality: 90, mozjpeg: true }).toFile(sale);
  if (carpeta) {
    fs.mkdirSync(carpeta, { recursive: true });
    const arriba = Math.round((una ? 440 : 390) - girado.info.height / 2);
    const trozo = async (nombre, piezas) => {
      const b = await sharp({ create: { width: cw, height: total + 120, channels: 4, background: '#0000' } }).composite(piezas).png().toBuffer();
      await sharp(lienzo).composite([{ input: await sharp(b).rotate(-4, { background: '#0000' }).png().toBuffer(), left: 30, top: arriba }]).png().toFile(path.join(carpeta, `${nombre}.png`));
    };
    await Promise.all([
      sharp(fondo).png().toFile(path.join(carpeta, 'fondo.png')), sharp(figura).toFile(path.join(carpeta, 'figura.png')),
      trozo('raid', capas.slice(0, 2)), trozo('nombre', capas.slice(2, -3)), trozo('cinta', capas.slice(-3)),
      sharp(lienzo).composite([{ input: logo, left: canal[0], top: canal[1] }]).png().toFile(path.join(carpeta, 'canal.png')),
      sharp(lienzo).composite([{ input: imgJuego, left: forever[0], top: forever[1] }]).png().toFile(path.join(carpeta, 'juego.png')),
    ]);
    fs.writeFileSync(path.join(carpeta, 'datos.json'), JSON.stringify({ x: j.x, color: j.color }));
  }
  console.log(`${sale} (${Math.round(fs.statSync(sale).size / 1024)} KB)`);
}

const args = process.argv.slice(2);
const version = args.find((a) => a.startsWith('--logos='))?.slice(8);
const carpeta = args.find((a) => a.startsWith('--capas='))?.slice(8);
const pedidos = args.filter((a) => !a.startsWith('--'));
await Promise.all((pedidos.length ? pedidos : Object.keys(JEFES)).map((id) => miniatura(id, version)));
