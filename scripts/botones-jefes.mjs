// Imágenes de los botones de jefe (/forever/bandas/ y la tira de cada ficha), a juego con las miniaturas de YouTube.
// Uso: node scripts/botones-jefes.mjs [id …]  → public/jefes/<id>-fondo.webp, <id>-figura.webp y <id>-boton.webp
// Entradas en informes/miniaturas-jefes/: figuras/<id>.webp (jefe recortado) y fondos/<id>.jpg (su sala; si falta, el de su raid).
// Color y encuadre de cada jefe: src/content/data/forever-jefes-botones.json (x = centro del cuerpo en %, alto = % del panel).
import fs from 'node:fs';
import sharp from 'sharp';

const DIR = 'informes/miniaturas-jefes';
const DATOS = JSON.parse(fs.readFileSync('src/content/data/forever-jefes-botones.json', 'utf8'));
const svg = (w, h, t) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${t}</svg>`);

async function boton(id) {
  const d = DATOS[id];
  const sala = [`${DIR}/fondos/${id}.jpg`, `${DIR}/fondos/${d.fondo}.jpg`].find((f) => fs.existsSync(f));
  const fondo = async (w, h) => sharp(await sharp(sala).resize(w, h, { fit: 'cover' }).linear(d.luz ?? 1.7, 14).toBuffer())
    .modulate({ saturation: 1.45, brightness: 1.2 })
    .composite([{ input: svg(w, h, `<rect width="${w}" height="${h}" fill="${d.color}" fill-opacity=".6"/>`), blend: 'soft-light' }]).toBuffer();
  await sharp(await fondo(900, 600)).webp({ quality: 72 }).toFile(`public/jefes/${id}-fondo.webp`);

  // Figura con borde blanco fino
  const M = 10;
  const meta = await sharp(`${DIR}/figuras/${id}.webp`).metadata();
  const alto = meta.width / meta.height > 1.3 ? 600 : 700;
  const f = await sharp(`${DIR}/figuras/${id}.webp`).resize({ height: alto }).modulate({ saturation: 1.25, brightness: 1.15 }).sharpen()
    .extend({ top: M, bottom: M, left: M, right: M, background: '#0000' }).png().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = f.info;
  const alfa = await sharp(f.data).extractChannel(3).blur(2.2).linear(10, -10 * 26).toColourspace('b-w').raw().toBuffer();
  const borde = await sharp({ create: { width: w, height: h, channels: 3, background: '#ffffff' } }).joinChannel(alfa, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
  const figura = await sharp(borde).composite([{ input: f.data }]).png().toBuffer();
  await sharp(figura).webp({ quality: 80 }).toFile(`public/jefes/${id}-figura.webp`);

  // Botón pequeño ya montado (560×326): figura a la derecha del centro
  const W = 560, H = 326;
  const fh = Math.round(H * (d.boton ?? 1.2)), fig = await sharp(figura).resize({ height: fh }).png().toBuffer({ resolveWithObject: true });
  const x = Math.round(W * 0.56 - (fig.info.width * d.x) / 100), y = 12;
  const l = Math.max(0, -x), corte = { left: l, top: 0, width: Math.min(fig.info.width - l, W - Math.max(0, x)), height: Math.min(fh, H - y) };
  await sharp(await fondo(W, H)).composite([{ input: await sharp(fig.data).extract(corte).toBuffer(), left: Math.max(0, x), top: y }])
    .webp({ quality: 80 }).toFile(`public/jefes/${id}-boton.webp`);
  console.log(id);
}
const ids = process.argv.slice(2);
await Promise.all((ids.length ? ids : Object.keys(DATOS)).map(boton));
