// Fondos de los botones de raid de /forever/bandas/ → public/jefes/raid-<id>.webp (900×300, tira de arriba) y raid-<id>-grande.webp (1500×500, selector de /forever/bandas/).
// Representan la raid, sin jefes; solo Onyxia lleva figura, porque es un único jefe (Mishuko, 23-12-2026).
// Uso: node scripts/botones-raids.mjs. Lee figuras y fondos de informes/miniaturas-jefes/ (carpeta local, no se sube).
import sharp from 'sharp';

const L = 'informes/miniaturas-jefes/';
for (const [W, sufijo] of [[900, ''], [1500, '-grande']]) {
const H = W / 3, k = W / 900;
const guarda = (img, id) => img.webp({ quality: 84 }).toFile(`public/jefes/raid-${id}${sufijo}.webp`);

// Cavernas: el lago azul
const cav = await sharp('public/jefes/cavernas-del-tumulo.webp').metadata();
await guarda(sharp('public/jefes/cavernas-del-tumulo.webp')
  .extract({ left: Math.round(cav.width * .1), top: Math.round(cav.height * .3), width: Math.round(cav.width * .9), height: Math.round(cav.width * .3) })
  .resize(W, H).modulate({ brightness: 1.25, saturation: 1.15 }), 'cavernas-del-tumulo');

// Hyjal: captura oficial de Blizzard (anuncio de la raid): torre, arco y atardecer
await guarda(sharp(`${L}fondos/cima-hyjal-oficial.jpg`).extract({ left: 500, top: 850, width: 3340, height: 1113 })
  .resize(W, H).modulate({ saturation: 1.15 }), 'cima-hyjal');

// Onyxia: iluminada y a contraluz de la lava
const lava = Buffer.from(`<svg width="${W}" height="${H}"><defs><radialGradient id="a" cx=".7" cy=".6" r=".6"><stop offset="0" stop-color="#ffb347"/><stop offset=".35" stop-color="#ee5a17"/><stop offset=".75" stop-color="#7d1f0b"/><stop offset="1" stop-color="#260a07"/></radialGradient><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".008 .02" numOctaves="4" seed="7"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .04  0 0 0 0 .02  2 0 0 0 -.85"/></filter></defs><rect width="100%" height="100%" fill="url(#a)"/><rect width="100%" height="100%" filter="url(#n)" opacity=".6"/></svg>`);
const ony = await sharp(await sharp(`${L}figuras/onyxia.webp`).trim().toBuffer()).resize({ width: Math.round(590 * k) })
  .modulate({ brightness: 1.5, saturation: 1.15 }).toBuffer();
await guarda(sharp(lava).composite([{ input: await sharp(ony).extract({ left: 0, top: Math.round(50 * k), width: Math.round(590 * k), height: H }).toBuffer(), left: Math.round(310 * k), top: 0 }]), 'guarida-de-onyxia');
}
