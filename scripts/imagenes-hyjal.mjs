// Imágenes de los jefes de Cima Hyjal → public/jefes/<id>{,-mini,-cara}.webp y cima-hyjal{,-2}.webp (portada de la raid).
// Uso: node scripts/imagenes-hyjal.mjs [id …]. Lee figuras y fondos (capturas oficiales de Blizzard) de informes/miniaturas-jefes/ (carpeta local, no se sube).
import sharp from 'sharp';

const L = 'informes/miniaturas-jefes/', W = 1400, H = 816;
// Tinte por ala: [captura, color, fuerza]
const ALAS = {
  cima: ['cima-hyjal-oficial', '#8a3a4a', .25],
  laberinto: ['cima-hyjal-oficial', '#1f6b3a', .72],
  soto: ['cima-hyjal-pantano', '#0f5a52', .72],
  picos: ['cima-hyjal-oficial', '#3a4fa8', .74],
  raiz: ['cima-hyjal-pantano', '#5a7a1c', .6],
};
// alto = altura de la figura; x = centro, y = borde superior; cara = [centro x, centro y, lado] en milésimas de la altura de la figura
const JEFES = {
  bandalar: { ala: 'cima', alto: 860, x: 700, y: 24, cara: [240, 273, 215] },
  'anciano-de-la-descomposicion': { ala: 'laberinto', alto: 770, x: 700, y: 34, cara: [327, 400, 270] },
  'batallon-tiempo-perdido': { ala: 'laberinto', alto: 720, x: 700, y: 60, cara: [560, 235, 300] },
  sylvestris: { ala: 'laberinto', alto: 940, x: 700, y: 26, cara: [150, 92, 175] },
  'viejo-acechapenumbras': { ala: 'soto', alto: 760, x: 700, y: 36, cara: [193, 367, 270] },
  gharalis: { ala: 'soto', alto: 700, x: 700, y: 70, cara: [150, 785, 370] },
  kathris: { ala: 'soto', alto: 790, x: 700, y: 20, cara: [235, 265, 235] },
  anara: { ala: 'picos', alto: 960, x: 700, y: 30, cara: [135, 82, 165] },
  'anciano-minderel': { ala: 'picos', alto: 900, x: 700, y: 20, cara: [200, 165, 205] },
  'rastreador-ventoleve': { ala: 'picos', alto: 920, x: 700, y: 24, cara: [175, 118, 200] },
  'consejo-de-las-espinas': { ala: 'raiz', alto: 760, x: 700, y: 46, cara: [400, 250, 430] },
  nythus: { ala: 'raiz', alto: 780, x: 700, y: 24, cara: [185, 285, 270] },
  'el-rey-salvaje': { ala: 'raiz', alto: 920, x: 700, y: 24, cara: [215, 130, 205] },
};
const svg = (w, h, d) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${d}</svg>`);

const fondos = {};
async function fondo(ala) {
  const [f, color, fuerza] = ALAS[ala];
  return fondos[ala] ??= await sharp(`${L}fondos/${f}.jpg`).resize(W, H, { fit: 'cover', position: 'bottom' }).blur(5).modulate({ saturation: 1 - fuerza * .7, brightness: .8 })
    .composite([
      { input: svg(W, H, `<rect width="100%" height="100%" fill="${color}" fill-opacity="${fuerza}"/>`), blend: 'overlay' },
      { input: svg(W, H, `<rect width="100%" height="100%" fill="${color}" fill-opacity="${fuerza * .45}"/><defs><radialGradient id="v" cx=".5" cy=".45" r=".75"><stop offset=".3" stop-color="#05060a" stop-opacity="0"/><stop offset="1" stop-color="#05060a" stop-opacity=".82"/></radialGradient></defs><rect width="100%" height="100%" fill="url(#v)"/>`) },
    ]).png().toBuffer();
}

async function jefe(id) {
  const j = JEFES[id], fig = await sharp(`${L}figuras/${id}.webp`).metadata(), color = ALAS[j.ala][1];
  const f = await sharp(`${L}figuras/${id}.webp`).resize({ height: j.alto }).modulate({ brightness: 1.08, saturation: 1.05 }).png().toBuffer({ resolveWithObject: true });
  const alto = Math.min(j.alto, H - j.y), ancho = f.info.width;
  const recorte = await sharp(f.data).extract({ left: 0, top: 0, width: ancho, height: alto }).png().toBuffer();
  const img = await sharp(await fondo(j.ala)).composite([
    { input: svg(W, H, `<defs><radialGradient id="h"><stop offset="0" stop-color="#fff" stop-opacity=".3"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient></defs><ellipse cx="${j.x}" cy="380" rx="520" ry="400" fill="url(#h)"/>`) },
    { input: recorte, left: Math.round(j.x - ancho / 2), top: j.y },
    { input: svg(W, H, `<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset=".75" stop-color="#05060a" stop-opacity="0"/><stop offset="1" stop-color="#05060a" stop-opacity=".7"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#s)"/>`) },
  ]).png().toBuffer();
  await sharp(img).webp({ quality: 84 }).toFile(`public/jefes/${id}.webp`);
  await sharp(img).resize(560, 326).webp({ quality: 80 }).toFile(`public/jefes/${id}-mini.webp`);
  const e = fig.height / 1000, l = Math.round(j.cara[2] * e), M = 400;
  const grande = await sharp(`${L}figuras/${id}.webp`).extend({ top: M, bottom: M, left: M, right: M, background: '#0000' }).png().toBuffer();
  const cara = await sharp(grande).extract({ left: Math.round(j.cara[0] * e - l / 2 + M), top: Math.round(j.cara[1] * e - l / 2 + M), width: l, height: l }).resize(192, 192).modulate({ brightness: 1.15 }).png().toBuffer();
  await sharp(svg(192, 192, `<rect width="192" height="192" fill="${color}"/><rect width="192" height="192" fill="#05060a" fill-opacity=".45"/>`)).composite([{ input: cara }]).webp({ quality: 86 }).toFile(`public/jefes/${id}-cara.webp`);
}

const pedidos = process.argv.slice(2);
for (const id of pedidos.length ? pedidos : Object.keys(JEFES)) await jefe(id);
for (const [n, f] of [['', 'cima-hyjal-oficial'], ['-2', 'cima-hyjal-pantano']]) await sharp(`${L}fondos/${f}.jpg`).resize(1600, 900).webp({ quality: 80 }).toFile(`public/jefes/cima-hyjal${n}.webp`);
