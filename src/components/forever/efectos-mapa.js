// Efectos del mapa animado de los jefes: lo que cada zona parece en el juego (fuego, setas, agua hirviendo…).
// Se pide con `efecto` en una zona de `mapa.momentos` y se dibuja en un lienzo entre el suelo y las fichas.
// Con `cono`, el efecto sale de la punta hacia fuera (alientos). Con `con` (una ficha), la zona va pegada a ella: api.mueve la lleva.
// Un paso parado deja el efecto quieto; cada zona se dibuja siempre igual (azar con semilla). Colores: --fx-* de tokens.css.
window.efectosMapa = (lienzo) => {
  const IZQ = 35, ANCHO = 170; // el lienzo sobresale por los lados para la sala entera de escritorio (igual que .jf-fx en forever.css)
  const g = lienzo.getContext('2d'), estilo = getComputedStyle(lienzo), TAU = Math.PI * 2;
  const color = (n) => estilo.getPropertyValue('--fx-' + n).trim();
  let zonas = [], t = 0, antes = 0, cuadro = 0, u = 1;

  const azar = (semilla) => () => { semilla = (semilla + 0x6d2b79f5) | 0; let x = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; };
  const halos = {};
  function halo(c) { // mancha suave de un color, dibujada una sola vez
    if (halos[c]) return halos[c];
    const h = document.createElement('canvas'), k = h.getContext('2d'), d = k.createRadialGradient(32, 32, 0, 32, 32, 32);
    h.width = h.height = 64;
    d.addColorStop(0, color(c)); d.addColorStop(1, color(c) + '00');
    k.fillStyle = d; k.globalAlpha = 1; k.fillRect(0, 0, 64, 64);
    return (halos[c] = h);
  }
  const mancha = (c, x, y, rx, ry = rx, a = 1) => { g.globalAlpha = a; g.drawImage(halo(c), x - rx, y - ry, rx * 2, ry * 2); };
  const luz = (si) => { g.globalCompositeOperation = si ? 'lighter' : 'source-over'; };
  const trazo = (c, ancho, a = 1) => { g.strokeStyle = color(c); g.lineWidth = ancho; g.globalAlpha = a; };
  const pinta = (c, a = 1) => { g.fillStyle = color(c); g.globalAlpha = a; };
  const ciclo = (p, dura) => (t / dura + p.f) % 1;
  const sube = (k) => Math.sin(k * Math.PI); // aparece y se apaga

  // Cada efecto recibe la zona (x, y, r en unidades del mapa), sus partículas y e = lo aparecida que está (0-1)
  const llamas = (c1, c2, c3) => (z, e) => {
    luz(false); mancha(c3, z.x, z.y, z.r * 1.1, z.r * 1.1, 0.5 * e);
    for (const p of z.p) { // lenguas de fuego con la base quieta
      const k = ciclo(p, 0.7 + p.s * 0.5), alto = (2.6 + p.s * 2.4) * (0.75 + 0.25 * Math.sin(t * 9 + p.f * 20)) * e, x = p.x + Math.sin(t * 5 + p.f * 30) * 0.25;
      luz(true);
      mancha(c2, p.x, p.y - alto * 0.3, alto * 0.42, alto * 0.75, 0.5);
      for (const [c, m, a] of [[c2, 1, 0.75], [c1, 0.55, 0.9]]) {
        const w = alto * 0.3 * m, h = alto * m;
        pinta(c, a); g.beginPath(); g.moveTo(p.x, p.y + w * 0.7);
        g.bezierCurveTo(p.x - w * 1.5, p.y + w * 0.4, p.x - w * 0.7, p.y - h * 0.5, x, p.y - h);
        g.bezierCurveTo(p.x + w * 0.7, p.y - h * 0.5, p.x + w * 1.5, p.y + w * 0.4, p.x, p.y + w * 0.7); g.fill();
      }
      mancha(c1, p.x + Math.sin(k * 6 + p.f * 9) * 0.8, p.y - 1 - k * 6, 0.45, 0.45, (1 - k) * e); // chispa
    }
  };
  const burbujas = (c, c2) => (z, e) => {
    for (const p of z.p) {
      const k = ciclo(p, 0.9 + p.s * 0.9), r = (0.5 + p.s * 1.1) * Math.min(1, k * 1.6), rota = k > 0.82;
      luz(false);
      trazo(c, rota ? 0.18 : 0.32, (rota ? (1 - k) * 5 : 1) * e); g.beginPath(); g.arc(p.x, p.y - k * 1.2, rota ? r * (1 + (k - 0.82) * 3) : r, 0, TAU); g.stroke();
      if (!rota) { pinta(c2, 0.35 * e); g.fill(); pinta(c, 0.95 * e); g.beginPath(); g.arc(p.x - r * 0.35, p.y - k * 1.2 - r * 0.35, r * 0.24, 0, TAU); g.fill(); }
      mancha(c, p.x + Math.sin(t + p.f * 9) * 0.6, p.y - 2 - k * 4, 1.6 + k * 1.4, 1.6 + k * 1.4, 0.16 * sube(k) * e); // vaho
    }
  };
  const bruma = (c, c2, borde) => (z, e) => {
    luz(false);
    for (const p of z.p) {
      const a = t * (0.12 + p.s * 0.15) * (p.f > 0.5 ? 1 : -1), dx = p.x - z.x, dy = p.y - z.y, x = z.x + dx * Math.cos(a) - dy * Math.sin(a), y = z.y + dx * Math.sin(a) + dy * Math.cos(a), r = z.anillo ? 9 : Math.max(2.5, z.r * (0.45 + p.s * 0.3));
      mancha(p.f > 0.45 ? c : c2, x, y, r, r * 0.8, (0.4 + 0.2 * Math.sin(t * 1.3 + p.f * 9)) * e);
    }
    if (borde && !z.anillo) { trazo(borde, 0.5, 0.8 * e); g.setLineDash([z.r * 1.4, z.r * 0.5]); g.lineDashOffset = -t * 3; g.beginPath(); g.arc(z.x, z.y, z.r * 0.96, 0, TAU); g.stroke(); g.setLineDash([]); }
  };
  function espiral(z, e, c1, c2, vueltas, brazos, sentido = 1) {
    luz(true);
    for (let b = 0; b < brazos; b++) for (const [c, w, a] of [[c1, z.r * 0.16, 0.35], [c2, z.r * 0.05, 0.85]]) {
      trazo(c, w, a * e); g.lineCap = 'round'; g.beginPath();
      for (let i = 0; i <= 26; i++) { const k = i / 26, an = sentido * (t * 1.1 + (b * TAU) / brazos + k * vueltas * TAU), r = z.r * (0.1 + 0.86 * k); g.lineTo(z.x + Math.cos(an) * r, z.y + Math.sin(an) * r); }
      g.stroke();
    }
  }

  const EFECTOS = {
    fuego: llamas('oro', 'fuego', 'brasa'),
    vil: llamas('lima', 'vil', 'vil-hondo'),
    hervor(z, e) { luz(false); mancha('brasa', z.x, z.y, z.r, z.r, z.anillo ? 0 : 0.35 * e); burbujas('vaho', 'fuego')(z, e); },
    liquido(z, e) { // charco verde que se mece, con ondas y brillos (Pozo de las Penas)
      const borde = (k) => { g.beginPath(); for (let i = 0; i <= 40; i++) { const a = (i * TAU) / 40, r = z.r * k * (0.93 + 0.05 * Math.sin(a * 3 + t * 1.1) + 0.03 * Math.sin(a * 5 - t * 1.7)); g.lineTo(z.x + Math.cos(a) * r, z.y + Math.sin(a) * r); } g.closePath(); };
      luz(false); mancha('vil', z.x, z.y, z.r * 1.25, z.r * 1.25, 0.35 * e);
      pinta('vil-hondo', 0.9 * e); borde(1); g.fill(); mancha('vil', z.x + Math.sin(t * 0.7) * z.r * 0.25, z.y + Math.cos(t * 0.6) * z.r * 0.2, z.r * 0.75, z.r * 0.6, 0.75 * e);
      trazo('vil', 0.45, 0.9 * e); borde(1); g.stroke();
      for (let i = 0; i < 2; i++) { const k = (t / 3.2 + i / 2) % 1; trazo('lima', 0.3, 0.55 * sube(k) * e); borde(0.15 + k * 0.75); g.stroke(); }
      g.lineCap = 'round';
      for (const p of z.p.slice(0, 6)) { const x = z.x + (p.x - z.x) * 0.65 + Math.sin(t * 0.8 + p.f * 9) * 0.5, y = z.y + (p.y - z.y) * 0.65, w = 0.6 + p.s * 0.7; trazo('lima', 0.28, 0.7 * Math.max(0, Math.sin(t * 1.4 + p.f * 20)) * e); g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - 0.45, x + w, y); g.stroke(); }
    },
    veneno(z, e) { bruma('vil-hondo', 'vil')(z, e); burbujas('lima', 'vil')(z, e); },
    miasma(z, e) { // nube verde que envuelve a quien la lleva
      bruma('vil-hondo', 'vil')(z, e); luz(false);
      for (const p of z.p) { const k = ciclo(p, 1.8 + p.s); mancha('vil', p.x + Math.sin(t + p.f * 9) * 0.8, p.y - k * 4.5, 1.4 + k * 1.6, 1.2 + k * 1.3, 0.55 * sube(k) * e); }
    },
    remolino(z, e) { // charco morado oscuro con humo que gira y el borde encendido (Gharalis, Kathris)
      luz(false); mancha('sombra', z.x, z.y, z.r * 1.2, z.r * 1.2, e); mancha('negro', z.x, z.y, z.r, z.r, 0.6 * e);
      for (const p of z.p) {
        const a = t * (0.35 + p.s * 0.25), dx = p.x - z.x, dy = p.y - z.y;
        mancha(p.f > 0.5 ? 'violeta' : 'sombra', z.x + dx * Math.cos(a) - dy * Math.sin(a), z.y + dx * Math.sin(a) + dy * Math.cos(a), z.r * 0.42, z.r * 0.34, 0.5 * e);
      }
      g.lineCap = 'round';
      for (let i = 0; i < 3; i++) { // jirones
        trazo('violeta', z.r * 0.09, 0.55 * e); g.beginPath();
        for (let k = 0; k <= 14; k++) { const a = t * 0.5 + (i * TAU) / 3 + k * 0.17, r = z.r * (0.25 + k * 0.045); g.lineTo(z.x + Math.cos(a) * r, z.y + Math.sin(a) * r); }
        g.stroke();
      }
      luz(true); for (const [c, w, a] of [['violeta', 1.5, 0.45], ['lila', 0.5, 0.9]]) for (let i = 0; i < 3; i++) { trazo(c, w, a * e); const s = t * 0.4 + (i * TAU) / 3; g.beginPath(); g.arc(z.x, z.y, z.r * 0.95, s, s + 1.5); g.stroke(); }
    },
    sombras(z, e) { // mancha oscura con hilos violetas que suben (Sonya)
      luz(false); mancha('sombra', z.x, z.y, z.r * 1.2, z.r * 1.2, e); mancha('violeta', z.x, z.y, z.r, z.r, 0.45 * e); luz(true); g.lineCap = 'round';
      for (const p of z.p) { const k = ciclo(p, 1.6 + p.s), h = 2.5 + p.s * 4; trazo('lila', 0.3, 0.85 * sube(k) * e); g.beginPath(); g.moveTo(p.x, p.y - k * 2); g.lineTo(p.x, p.y - k * 2 - h); g.stroke(); mancha('violeta', p.x, p.y, 1.4, 0.9, 0.6 * sube(k) * e); }
    },
    mana(z, e) { bruma('violeta', 'sombra')(z, e); luz(true); for (const p of z.p) { const k = ciclo(p, 1.7 + p.s); mancha(p.f > 0.3 ? 'lila' : 'celeste', p.x, p.y - k * 3, 0.55, 0.55, sube(k) * e); } },
    anillos(z, e) { // círculos violetas entrelazados (Ravus y Darlissa)
      luz(false); mancha('sombra', z.x, z.y, z.r * 1.1, z.r * 1.1, 0.7 * e); luz(true); mancha('violeta', z.x, z.y, z.r, z.r, 0.35 * e);
      const giro = t * 0.25;
      for (const [w, c, a] of [[1.1, 'violeta', 0.5], [0.4, 'lila', 0.95]]) {
        trazo(c, w, a * e); g.beginPath();
        for (const r of [0.95, 0.42]) { g.moveTo(z.x + z.r * r, z.y); g.arc(z.x, z.y, z.r * r, 0, TAU); }
        for (let i = 0; i < 6; i++) { const b = giro + (i * TAU) / 6, x = z.x + Math.cos(b) * z.r * 0.52, y = z.y + Math.sin(b) * z.r * 0.52; g.moveTo(x + z.r * 0.4, y); g.arc(x, y, z.r * 0.4, 0, TAU); }
        g.stroke();
      }
    },
    cristales(z, e) { // racimo de amatistas (Amethrax)
      luz(false); mancha('negro', z.x, z.y, z.r * 1.1, z.r * 0.9, 0.7 * e); mancha('violeta', z.x, z.y, z.r * 1.3, z.r * 1.2, 0.7 * e);
      for (const p of z.p.slice(0, 9).sort((a, b) => a.y - b.y)) {
        const h = z.r * (0.55 + p.s * 0.6) * e, w = h * 0.26, a = ((p.x - z.x) / z.r) * 0.7, x = p.x * 0.8 + z.x * 0.2, y = p.y * 0.7 + z.y * 0.3 + z.r * 0.2;
        const q = (dx, dy) => [x + dx * Math.cos(a) - dy * Math.sin(a), y + dx * Math.sin(a) + dy * Math.cos(a)];
        const cara = (c, op, ...v) => { pinta(c, op); g.beginPath(); v.forEach((k) => g.lineTo(...q(...k))); g.fill(); };
        cara('violeta', 1, [-w, 0], [-w, -h * 0.7], [0, -h], [w, -h * 0.75], [w * 0.8, 0]); cara('lila', 0.75, [-w, 0], [-w, -h * 0.7], [0, -h], [-w * 0.1, 0]);
        trazo('vaho', 0.14, 0.7 * e); g.beginPath(); g.moveTo(...q(-w * 0.1, 0)); g.lineTo(...q(0, -h)); g.stroke();
        luz(true); mancha('vaho', ...q(0, -h), 0.9, 0.9, Math.max(0, Math.sin(t * 1.8 + p.f * 20)) * e); luz(false);
      }
    },
    seda(z, e) { // capullo de telaraña
      luz(false); mancha('vaho', z.x, z.y, z.r, z.r, 0.45 * e); trazo('vaho', 0.28, 0.85 * e);
      for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12; g.beginPath(); g.moveTo(z.x, z.y); g.lineTo(z.x + Math.cos(a) * z.r, z.y + Math.sin(a) * z.r); g.stroke(); }
      for (const r of [0.35, 0.6, 0.85]) { g.beginPath(); for (let i = 0; i <= 24; i++) { const a = (i * TAU) / 24, q = z.r * (i % 2 ? r * 0.88 : r) * (1 + 0.02 * Math.sin(t * 3)); g.lineTo(z.x + Math.cos(a) * q, z.y + Math.sin(a) * q); } g.stroke(); }
    },
    rayos(z, e) { // descargas que cambian de sitio alrededor del que las suelta
      luz(true); mancha('celeste', z.x, z.y, z.r, z.r, 0.25 * e); g.lineJoin = 'round';
      const al = azar(Math.floor(t * 7) + 1);
      for (let i = 0; i < 5; i++) {
        const a = al() * TAU, v = Array.from({ length: 7 }, (_, k) => { const r = (z.r * 0.95 * k) / 6, o = k ? (al() - 0.5) * z.r * 0.2 : 0; return [z.x + Math.cos(a) * r - Math.sin(a) * o, z.y + Math.sin(a) * r + Math.cos(a) * o]; });
        for (const [c, w, op] of [['celeste', 1, 0.4], ['vaho', 0.3, 0.95]]) { trazo(c, w, op * e); g.beginPath(); v.forEach((k) => g.lineTo(...k)); g.stroke(); }
      }
    },
    burbuja: esfera('celeste'),
    'burbuja-rosa': esfera('rosa'),
    cupula: esfera('violeta'),
    niebla: bruma('vaho', 'niebla'),
    bruma: bruma('sombra', 'violeta'),
    vacio(z, e) { // charco en espiral violeta y celeste
      luz(false); mancha('sombra', z.x, z.y, z.r * 1.15, z.r * 1.15, 0.85 * e);
      espiral(z, e, 'violeta', 'lila', 0.8, 4); luz(true); mancha('celeste', z.x, z.y, z.r * 0.5, z.r * 0.5, 0.6 * e);
    },
    agujero(z, e) { // agujero negro: se traga lo que hay alrededor
      luz(true); mancha('violeta', z.x, z.y, z.r * 1.35, z.r * 1.35, 0.8 * e); espiral(z, e, 'violeta', 'lila', 0.55, 3, -1);
      for (const p of z.p) { const k = ciclo(p, 1.4), a = p.f * TAU - k * 3, r = z.r * 1.25 * (1 - k); mancha('lila', z.x + Math.cos(a) * r, z.y + Math.sin(a) * r, 0.5, 0.5, k * e); }
      luz(false); mancha('negro', z.x, z.y, z.r * 0.7, z.r * 0.7, e); mancha('negro', z.x, z.y, z.r * 0.5, z.r * 0.5, e);
    },
    hongos(z, e) { // alfombra de hongos rojos que crecen y encogen
      luz(false); mancha('brasa', z.x, z.y, z.r * 1.1, z.r * 1.1, 0.75 * e);
      for (const p of z.p) {
        const h = (1.6 + p.s * 1.2) * (0.72 + 0.28 * Math.sin(t * 2.4 + p.f * TAU)) * e, x = p.x, y = p.y;
        pinta('tallo', 1); g.fillRect(x - h * 0.13, y - h * 0.8, h * 0.26, h * 0.8);
        pinta('hongo', 1); g.beginPath(); g.ellipse(x, y - h * 0.75, h * 0.72, h * 0.6, 0, Math.PI, TAU); g.ellipse(x, y - h * 0.75, h * 0.72, h * 0.18, 0, 0, Math.PI); g.fill();
        pinta('hongo-claro', 0.85); g.beginPath(); g.ellipse(x - h * 0.2, y - h * 1.02, h * 0.24, h * 0.12, -0.4, 0, TAU); g.fill();
      }
    },
    estallan(z, e) { // las setas revientan una vez y dejan el gas en el aire
      const k = (t - z.nace) / 1.1, a = Math.max(0.35, 1.2 - k * 0.6);
      luz(false); for (const p of z.p) { const s = Math.min(1, k * 1.4); mancha('espora', z.x + (p.x - z.x) * (0.4 + s), z.y + (p.y - z.y) * (0.4 + s) - s * 1.5 + Math.sin(t + p.f * 9) * 0.5, 2 + s * 2, 1.7 + s * 1.7, 0.5 * a); }
      if (k < 1) { luz(true); mancha('oro', z.x, z.y, z.r * (0.4 + k), z.r * (0.4 + k), 1 - k); trazo('oro', 0.8 * (1 - k), 1 - k); g.beginPath(); g.arc(z.x, z.y, z.r * Math.max(0.1, k) * 1.1, 0, TAU); g.stroke(); }
    },
    setas(z, e) {
      luz(false);
      for (const p of z.p.slice(0, Math.max(3, z.p.length >> 1))) {
        const h = (1.5 + p.s * 1.1) * Math.min(1, e * 1.3), x = p.x, y = p.y;
        pinta('negro', 0.35); g.beginPath(); g.ellipse(x, y + h * 0.1, h * 0.75, h * 0.28, 0, 0, TAU); g.fill();
        pinta('tallo', 1); g.beginPath(); g.moveTo(x - h * 0.18, y); g.lineTo(x - h * 0.12, y - h * 0.8); g.lineTo(x + h * 0.12, y - h * 0.8); g.lineTo(x + h * 0.18, y); g.fill();
        pinta('seta', 1); g.beginPath(); g.ellipse(x, y - h * 0.8, h * 0.78, h * 0.55, 0, Math.PI, TAU); g.ellipse(x, y - h * 0.8, h * 0.78, h * 0.2, 0, 0, Math.PI); g.fill();
        pinta('brasa', 1); g.beginPath(); g.ellipse(x, y - h * 1.02, h * 0.36, h * 0.2, 0, 0, TAU); g.fill();
        pinta('fuego', 0.9); for (const q of [-0.18, 0.02, 0.2]) { g.beginPath(); g.arc(x + q * h, y - h * 1.03, h * 0.07, 0, TAU); g.fill(); }
      }
      for (const p of z.p) { const k = ciclo(p, 2.4 + p.s); mancha('espora', p.x + Math.sin(t + p.f * 9), p.y - k * 3.5, 1.6 + k * 1.8, 1.4 + k * 1.5, 0.42 * sube(k) * e); }
    },
    raices(z, e) {
      luz(false); g.lineCap = 'round';
      for (let i = 0; i < 9; i++) {
        const a = (i * TAU) / 9 + z.p[i % z.p.length].s, largo = z.r * (0.7 + 0.3 * z.p[(i + 2) % z.p.length].s) * e;
        for (const [c, w] of [['tierra', 0.75], ['vil', 0.28]]) {
          trazo(c, w, 0.95); g.beginPath();
          for (let k = 0; k <= 10; k++) { const r = (largo * k) / 10, o = Math.sin(k * 1.3 + i * 2 + Math.sin(t * 1.5) * 0.4) * 0.14 * r; g.lineTo(z.x + Math.cos(a) * r - Math.sin(a) * o, z.y + Math.sin(a) * r + Math.cos(a) * o); }
          g.stroke();
        }
        pinta('lima', 0.9); g.beginPath(); g.ellipse(z.x + Math.cos(a) * largo * 0.75, z.y + Math.sin(a) * largo * 0.75, 0.75 * e, 0.32 * e, a + 0.8, 0, TAU); g.fill();
      }
    },
    estrellas(z, e) { // caen del cielo y estallan en el suelo
      for (const p of z.p) {
        const k = ciclo(p, 1.1 + p.s * 0.5), cae = Math.min(1, k / 0.6), x = p.x + (1 - cae) * 5, y = p.y - (1 - cae) * 16;
        luz(true);
        if (k < 0.6) {
          trazo('celeste', 0.45, 0.7 * e); g.lineCap = 'round'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2.2, y - 7); g.stroke();
          mancha('celeste', x, y, 1.7, 1.7, e); pinta('vaho', e); g.beginPath();
          for (let i = 0; i < 10; i++) { const a = (i * TAU) / 10 + t * 3, r = i % 2 ? 0.42 : 1.05; g.lineTo(x + Math.sin(a) * r, y - Math.cos(a) * r); } g.fill();
        } else { const q = (k - 0.6) / 0.4; mancha('celeste', p.x, p.y, 1.2 + q * 2.4, 0.8 + q * 1.5, (1 - q) * 0.9 * e); trazo('vaho', 0.2, (1 - q) * e); g.beginPath(); g.ellipse(p.x, p.y, 0.5 + q * 2.6, 0.35 + q * 1.8, 0, 0, TAU); g.stroke(); }
      }
    },
    haz(z, e) { // columna de luz de luna
      luz(true); mancha('celeste', z.x, z.y, z.r * 1.2, z.r * 1.1, 0.8 * e);
      const alto = 30, d = g.createLinearGradient(0, z.y - alto, 0, z.y); d.addColorStop(0, color('celeste') + '00'); d.addColorStop(1, color('celeste'));
      for (const [w, a] of [[0.85, 0.14], [0.7, 0.16], [0.55, 0.18], [0.38, 0.22], [0.2, 0.3]]) { g.fillStyle = d; g.globalAlpha = a * (0.85 + 0.15 * Math.sin(t * 6)) * e; g.fillRect(z.x - z.r * w, z.y - alto, z.r * w * 2, alto); }
      for (const p of z.p) { const k = ciclo(p, 1.3); mancha('vaho', p.x, z.y - k * 14, 0.45, 0.45, (1 - k) * e); }
    },
    flechas(z, e) { // lluvia de flechas con estela dorada
      for (const p of z.p) {
        const k = ciclo(p, 0.8 + p.s * 0.4), cae = Math.min(1, k / 0.45), y = p.y - (1 - cae) * 20, a = (k < 0.45 ? 1 : 1 - (k - 0.45) / 0.55) * e;
        luz(true); trazo('oro', 0.5, 0.45 * a); g.lineCap = 'round'; g.beginPath(); g.moveTo(p.x, y - 9); g.lineTo(p.x, y); g.stroke();
        luz(false); trazo('tallo', 0.32, a); g.beginPath(); g.moveTo(p.x, y - 2.8); g.lineTo(p.x, y); g.stroke();
        trazo('vaho', 0.26, a); g.beginPath(); g.moveTo(p.x - 0.5, y - 3.3); g.lineTo(p.x, y - 2.6); g.lineTo(p.x + 0.5, y - 3.3); g.stroke();
        if (k > 0.45) mancha('oro', p.x, p.y, 1.4, 0.8, 0.6 * a);
      }
    },
    hielo(z, e) {
      luz(false); mancha('celeste', z.x, z.y, z.r * 1.15, z.r * 1.15, 0.7 * e); mancha('vaho', z.x, z.y, z.r * 0.8, z.r * 0.8, 0.45 * e);
      for (const p of z.p) {
        const h = (1 + p.s * 1.5) * e, a = (p.f - 0.5) * 1.1, x = p.x + Math.sin(a) * h, y = p.y - Math.cos(a) * h;
        pinta('celeste', 0.9); g.beginPath(); g.moveTo(p.x - h * 0.2, p.y); g.lineTo(x, y); g.lineTo(p.x + h * 0.2, p.y); g.fill();
        trazo('vaho', 0.14, 0.95); g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(x, y); g.stroke();
        luz(true); mancha('vaho', x, y, 0.8, 0.8, Math.max(0, Math.sin(t * 2.2 + p.f * 20)) * e); luz(false);
      }
    },
    espectros(z, e) { // almas que suben
      bruma('sombra', 'violeta')(z, 0.7 * e); luz(true); g.lineCap = 'round';
      for (const p of z.p) {
        const k = ciclo(p, 2.2 + p.s), a = sube(k) * e;
        trazo('lila', 0.5, 0.55 * a); g.beginPath();
        for (let i = 0; i <= 8; i++) g.lineTo(p.x + Math.sin(t * 3 + p.f * 9 - i * 0.6) * (0.25 + i * 0.12), p.y - k * 7 + i * 0.6); g.stroke();
        mancha('lila', p.x + Math.sin(t * 3 + p.f * 9) * 0.25, p.y - k * 7, 1.3, 1.3, a);
      }
    },
    torbellino(z, e) {
      luz(false); mancha('niebla', z.x, z.y, z.r, z.r * 0.8, 0.5 * e); g.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const k = i / 6, y = z.y + z.r * 0.5 - k * z.r * 1.5, r = z.r * (0.3 + 0.65 * k), a = t * (5 - k * 2) + i, x = z.x + Math.sin(t * 2 + i * 0.7) * z.r * 0.1;
        trazo('vaho', 0.5, 0.85 * e); g.beginPath(); g.ellipse(x, y, r, r * 0.3, 0, a, a + 2.4); g.stroke();
        trazo('celeste', 0.35, 0.7 * e); g.beginPath(); g.ellipse(x, y, r * 0.9, r * 0.26, 0, a + 3, a + 5); g.stroke();
      }
    },
    onda: ondas('vaho'),
    'onda-luna': ondas('celeste'),
    'onda-sombra': ondas('lila'),
    'onda-fuego': ondas('fuego'),
    'onda-vil': ondas('vil'),
    'onda-rosa'(z, e) { // jirones rosas y violetas que giran hacia fuera (Nova de pasión)
      luz(true); g.lineCap = 'round'; mancha('violeta', z.x, z.y, z.r * 0.8, z.r * 0.8, 0.3 * e);
      for (let i = 0; i < 9; i++) { const k = (t / 1.7 + i / 9) % 1, r = Math.max(0.1, z.r * k), a = i * 2.4 + t * 1.6; trazo(i % 2 ? 'rosa' : 'lila', 0.4 + 0.9 * (1 - k), sube(k) * e); g.beginPath(); g.arc(z.x, z.y, r, a, a + 1.5); g.stroke(); }
    },
    golpe: estallido('oro', 'fuego'),
    'golpe-hielo': estallido('vaho', 'celeste'),
    'golpe-sombra': estallido('lila', 'violeta'),
    arcano(z, e) { // círculo mágico: aro con runas y motas que suben
      luz(true); mancha('violeta', z.x, z.y, z.r * 1.1, z.r * 1.1, 0.35 * e);
      for (const [r, s] of [[0.95, 1], [0.7, -1]]) { trazo('celeste', 0.3, 0.75 * e); g.setLineDash([z.r * 0.35, z.r * 0.12]); g.lineDashOffset = s * t * 2; g.beginPath(); g.arc(z.x, z.y, z.r * r, 0, TAU); g.stroke(); } g.setLineDash([]);
      for (const p of z.p) { const k = ciclo(p, 1.8); mancha('celeste', p.x, p.y - k * 5, 0.6, 0.6, sube(k) * e); }
    },
    polvo: bruma('tallo', 'niebla'),
  };
  function estallido(c1, c2) {
    return (z, e) => {
      luz(true);
      const k = (t / 1.1) % 1; mancha(c1, z.x, z.y, z.r * (0.3 + k), z.r * (0.3 + k), (1 - k) * e);
      for (const p of z.p) { const a = p.f * TAU, r = z.r * k * (0.6 + p.s * 0.5); trazo(c2, 0.4, (1 - k) * e); g.beginPath(); g.moveTo(z.x + Math.cos(a) * r * 0.7, z.y + Math.sin(a) * r * 0.7); g.lineTo(z.x + Math.cos(a) * r, z.y + Math.sin(a) * r); g.stroke(); }
    };
  }
  function esfera(c) { // burbuja translúcida que tiembla
    return (z, e) => {
      const r = z.r * 0.92 * (1 + 0.03 * Math.sin(t * 3)), y = z.y - z.r * 0.1;
      const d = g.createRadialGradient(z.x, y, r * 0.3, z.x, y, r); d.addColorStop(0, color(c) + '22'); d.addColorStop(0.8, color(c) + '77'); d.addColorStop(1, color(c) + 'dd');
      luz(false); g.globalAlpha = e; g.fillStyle = d; g.beginPath(); g.arc(z.x, y, r, 0, TAU); g.fill();
      trazo('vaho', 0.35, 0.75 * e); g.stroke();
      trazo('vaho', r * 0.1, 0.7 * e); g.lineCap = 'round'; g.beginPath(); g.arc(z.x, y, r * 0.74, Math.PI * 1.1, Math.PI * 1.45); g.stroke();
    };
  }
  function ondas(c) { return (z, e) => { luz(true); for (let i = 0; i < 3; i++) { const k = (t / 1.8 + i / 3) % 1; trazo(c, 0.9 * (1 - k) + 0.15, (1 - k) * e); g.beginPath(); g.arc(z.x, z.y, Math.max(0.1, z.r * k), 0, TAU); g.stroke(); } mancha(c, z.x, z.y, z.r * 0.9, z.r * 0.9, 0.2 * e); }; }

  // Conos (alientos): sale de la punta hacia fuera con los colores de su efecto
  const CHORRO = { fuego: ['oro', 'fuego', 'brasa'], vil: ['lima', 'vil', 'vil-hondo'], veneno: ['lima', 'vil', 'vil-hondo'], setas: ['espora', 'vil', 'vil-hondo'], hielo: ['vaho', 'celeste', 'celeste'], bruma: ['lila', 'violeta', 'sombra'] };
  function chorro(z, e) {
    const [c1, c2, c3] = CHORRO[z.efecto] || ['vaho', 'niebla', 'niebla'], [d, ab] = z.cono.map((a) => (a * Math.PI) / 180);
    for (const p of z.p) {
      const k = ciclo(p, 0.8 + p.s * 0.5), a = d + (p.s2 - 0.5) * ab * 0.85, r = z.r * k, w = 1 + k * z.r * 0.16;
      luz(k < 0.6); mancha(k < 0.3 ? c1 : k < 0.65 ? c2 : c3, z.x + Math.cos(a) * r, z.y + Math.sin(a) * r, w, w, (1 - k * 0.75) * 0.75 * e);
    }
  }

  // Lo que identifica una zona: el cartel no cuenta, así el efecto no vuelve a empezar cuando se quita
  const claveDe = ({ nota, notaEn, ...z }) => JSON.stringify(z);
  function prepara(z) {
    const clave = claveDe(z), y = z.y * 0.8, al = azar([...clave].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) | 0, 7));
    const n = z.cono ? 46 : z.anillo ? 70 : Math.round(Math.min(30, Math.max(z.efecto === 'hongos' ? 26 : 5, z.r * z.r * (['fuego', 'vil'].includes(z.efecto) ? 0.3 : 0.16))));
    const p = Array.from({ length: n }, () => {
      const a = al() * TAU, k = Math.sqrt(al()), r = z.anillo ? z.anillo + (Math.min(z.r, z.anillo + 22) - z.anillo) * k : z.r * 0.86 * k;
      return { x: z.x + Math.cos(a) * r, y: y + Math.sin(a) * r, f: al(), s: al(), s2: al() };
    }).sort((a, b) => a.y - b.y); // las de delante, encima
    return { ...z, y, p, clave, nace: t, dx: 0, dy: 0 };
  }

  function mide() {
    const w = lienzo.clientWidth, h = lienzo.clientHeight, d = Math.min(2, devicePixelRatio || 1);
    if (lienzo.width !== Math.round(w * d) || lienzo.height !== Math.round(h * d)) { lienzo.width = Math.round(w * d); lienzo.height = Math.round(h * d); }
    u = (w * d) / ANCHO;
  }
  function dibuja() {
    if (!lienzo.clientWidth) return;
    mide();
    g.setTransform(1, 0, 0, 1, 0, 0); luz(false); g.globalAlpha = 1; g.clearRect(0, 0, lienzo.width, lienzo.height);
    g.setTransform(u, 0, 0, u, IZQ * u, 0);
    for (const z of zonas) { g.setTransform(u, 0, 0, u, (IZQ + z.dx) * u, z.dy * u); (z.cono ? chorro : EFECTOS[z.efecto])(z, Math.min(1, (t - z.nace) / 0.45)); }
  }
  function vuelta(ahora) {
    t += Math.min(0.2, (ahora - antes) / 1000); antes = ahora;
    dibuja(); cuadro = requestAnimationFrame(vuelta);
  }
  let corre = false;
  const api = {
    // Zonas del paso; las que ya estaban siguen donde iban
    pon(lista) {
      const hay = Object.fromEntries(zonas.map((z) => [z.clave, z]));
      zonas = lista.filter((z) => EFECTOS[z.efecto]).map((z) => hay[claveDe(z)] || prepara(z));
      api.corre(corre, true);
    },
    // Lleva las zonas de una ficha (`con`) a donde esté ella
    mueve(con, x, y) {
      let cambia = false;
      for (const z of zonas) if (z.con === con && (z.dx !== x || z.dy !== y * 0.8)) { z.dx = x; z.dy = y * 0.8; cambia = true; }
      if (cambia && !corre) dibuja();
    },
    corre(si, otra) {
      if (si === corre && !otra) return;
      corre = si; cancelAnimationFrame(cuadro);
      if (corre && zonas.length) { antes = performance.now(); cuadro = requestAnimationFrame(vuelta); }
      else { zonas.forEach((z) => { z.nace = Math.min(z.nace, t - 1); }); dibuja(); } // parado: el efecto, entero
    },
  };
  new ResizeObserver(() => { if (!corre) dibuja(); }).observe(lienzo);
  return api;
};
