// Imágenes de los botones de jefe (/forever/bandas/ y la tira de cada ficha), a juego con las miniaturas de YouTube.
// Uso: node scripts/botones-jefes.mjs [id …]  → public/jefes/<id>-fondo.webp, <id>-figura.webp, <id>-boton.webp y <id>-cabecera.webp (cabecera de la ficha)
// Entradas en informes/miniaturas-jefes/: figuras/<id>.webp (jefe recortado) y fondos/<id>.jpg (su sala; si falta, el de su raid).
// Color y encuadre de cada jefe: src/content/data/forever-jefes-botones.json (x = centro del cuerpo en %, alto = % del panel, sube = % de su alto que se sube para centrar la cara (subeMovil = lo mismo, en móvil), brillo = luz del jefe, suave = fondo apagado).
import fs from 'node:fs';
import sharp from 'sharp';

const DIR = 'informes/miniaturas-jefes';
const DATOS = JSON.parse(fs.readFileSync('src/content/data/forever-jefes-botones.json', 'utf8'));
/** Desenfoque del fondo de la cabecera, para que el jefe y los textos destaquen */
const DESENFOQUE = Number(process.env.DESENFOQUE ?? 4);
const svg = (w, h, t) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${t}</svg>`);

/** Partículas de luz nítidas, más juntas hacia la derecha (`motas` en los datos: la sala de Sonya) */
function motas(w, h) {
  let n = 7;
  const azar = () => (n = (n * 16807) % 2147483647) / 2147483647;
  return svg(w, h, Array.from({ length: 420 }, () => {
    const x = w * (0.42 + 0.58 * Math.sqrt(azar())), y = h * 0.9 * azar(), r = 0.8 + 2.4 * azar() ** 3;
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="#fffbe6" fill-opacity="${(0.45 + 0.5 * azar()).toFixed(2)}"/>`;
  }).join(''));
}

async function boton(id) {
  const d = DATOS[id];
  const sala = [`${DIR}/fondos/${id}.jpg`, `${DIR}/fondos/${d.fondo}.jpg`].find((f) => fs.existsSync(f));
  // `suave` (Cima Hyjal): fondo apagado y algo desenfocado, y sombra detrás del jefe, para que destaque él
  const fondo = async (w, h) => {
    const base = sharp(await sharp(sala).resize(w, h, { fit: 'cover' }).linear(d.luz ?? 1.7, d.suave ? 0 : 14).toBuffer())
      .modulate(d.suave ? { saturation: 0.8, brightness: 0.62 } : { saturation: 1.45, brightness: 1.2 })
      .composite([{ input: svg(w, h, `<rect width="${w}" height="${h}" fill="${d.color}" fill-opacity="${d.suave ? 0.4 : 0.6}"/>`), blend: 'soft-light' }]);
    return d.suave ? sharp(await base.toBuffer()).blur(w / 260).toBuffer() : base.toBuffer();
  };
  /** Sombra de una figura ya recortada, del mismo tamaño que ella */
  const sombra = async (trozo) => {
    const { width, height } = await sharp(trozo).metadata();
    const alfa = await sharp(trozo).extractChannel(3).blur(16).linear(0.85, 0).toColourspace('b-w').raw().toBuffer();
    return sharp({ create: { width, height, channels: 3, background: '#000000' } }).joinChannel(alfa, { raw: { width, height, channels: 1 } }).png().toBuffer();
  };
  const capas = async (input, left, top) => [...(d.suave ? [{ input: await sombra(input), left, top }] : []), { input, left, top }];
  await sharp(await fondo(900, 600)).webp({ quality: 72 }).toFile(`public/jefes/${id}-fondo.webp`);

  // Figura con borde blanco fino; `alto` en píxeles
  const recorta = async (alto, origen = `${DIR}/figuras/${id}.webp`) => {
  const M = 10;
  const f = await sharp(origen).resize({ height: alto }).modulate({ saturation: 1.25, brightness: d.brillo ?? 1.15 }).sharpen()
    .extend({ top: M, bottom: M, left: M, right: M, background: '#0000' }).png().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = f.info;
  const alfa = await sharp(f.data).extractChannel(3).blur(2.2).linear(10, -10 * 26).toColourspace('b-w').raw().toBuffer();
  const borde = await sharp({ create: { width: w, height: h, channels: 3, background: '#ffffff' } }).joinChannel(alfa, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer();
  return sharp(borde).composite([{ input: f.data }]).png().toBuffer({ resolveWithObject: true });
  };
  const meta = await sharp(`${DIR}/figuras/${id}.webp`).metadata(), forma = meta.width / meta.height;
  const { data: figura } = await recorta(forma > 1.3 ? 600 : 700);
  await sharp(figura).webp({ quality: 80 }).toFile(`public/jefes/${id}-figura.webp`);

  // Botón pequeño ya montado (560×326): figura a la derecha del centro
  const W = 560, H = 326;
  const fh = Math.round(H * (d.boton ?? 1.2)), fig = await sharp(figura).resize({ height: fh }).png().toBuffer({ resolveWithObject: true });
  const x = Math.round(W * 0.56 - (fig.info.width * d.x) / 100), y = 12;
  const l = Math.max(0, -x), corte = { left: l, top: 0, width: Math.min(fig.info.width - l, W - Math.max(0, x)), height: Math.min(fh, H - y) };
  await sharp(await fondo(W, H)).composite(await capas(await sharp(fig.data).extract(corte).png().toBuffer(), Math.max(0, x), y))
    .webp({ quality: 80 }).toFile(`public/jefes/${id}-boton.webp`);

  // Cabecera de la ficha (1400×816): el jefe grande; los altos y estrechos, cortados por las piernas
  const CW = 1400, CH = 816, propia = `${DIR}/figuras/${id}-cabecera.webp`; // figura solo para la cabecera (Batallón: los pequeños, más grandes)
  const g = await recorta(Math.round(d.cabecera ? CH * d.cabecera : forma < 0.6 ? CH * 1.5 : forma < 1 ? CH * 1.12 : Math.min(CH * 0.92, 1000 / forma)), fs.existsSync(propia) ? propia : undefined);
  const gx = Math.round(CW * 0.57 - (g.info.width * d.x) / 100), gy = Math.max(20, Math.round((CH - g.info.height) / 2));
  const gl = Math.max(0, -gx);
  const trozo = await sharp(g.data).extract({ left: gl, top: 0, width: Math.min(g.info.width - gl, CW - Math.max(0, gx)), height: Math.min(g.info.height, CH - gy) }).png().toBuffer();
  await sharp(await sharp(await fondo(CW, CH)).blur(DESENFOQUE).toBuffer()).composite([...(d.motas ? [{ input: motas(CW, CH) }] : []), ...(await capas(trozo, Math.max(0, gx), gy))]).webp({ quality: 80 }).toFile(`public/jefes/${id}-cabecera.webp`);
  console.log(id);
}
const ids = process.argv.slice(2);
await Promise.all((ids.length ? ids : Object.keys(DATOS)).map(boton));
