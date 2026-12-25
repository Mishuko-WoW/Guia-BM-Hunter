// Jefes de banda de Forever (src/content/data/forever-jefes.json): lista plana, búsqueda y botín para Cazador.
import data from '../content/data/forever-jefes.json';
import botones from '../content/data/forever-jefes-botones.json';
import raidBis from '../content/data/forever-bis-raid.json';
import equipo from '../content/data/forever-bis-equipo.json';
import catalogo from '../content/data/forever-bis-catalogo.json';

export type Mecanica = { titulo: string; texto: string; icono?: string };
export type Punto = [number, number];
// `efecto`: cómo se ve la zona en el juego (se dibuja en efectos-mapa.js)
export type Efecto = 'fuego' | 'vil' | 'hervor' | 'veneno' | 'liquido' | 'miasma' | 'niebla' | 'bruma' | 'vacio' | 'agujero' | 'setas' | 'raices' | 'estrellas' | 'haz' | 'flechas' | 'hielo' | 'espectros' | 'torbellino' | 'onda' | 'onda-luna' | 'onda-sombra' | 'onda-fuego' | 'onda-vil' | 'golpe' | 'arcano' | 'polvo' | 'remolino' | 'sombras' | 'mana' | 'anillos' | 'cristales' | 'seda' | 'rayos' | 'burbuja' | 'burbuja-rosa' | 'cupula' | 'hongos' | 'estallan' | 'onda-rosa' | 'golpe-hielo' | 'golpe-sombra';
export type Zona = { efecto?: Efecto; con?: Ficha; x: number; y: number; r: number; tipo?: 'peligro' | 'hielo' | 'sombra' | 'golpe' | 'agua' | 'charco' | 'flema'; anillo?: number; nota?: string; notaEn?: Punto; cono?: [number, number] };
type Ficha = 'jefe' | 'otro' | `otro${number}` | 'tu' | 'mascota' | 'tanque' | `rango${number}`;
export type Paso = { texto: string; seg: number; pos?: Partial<Record<Ficha, Punto | Punto[]>>; vida?: Partial<Record<Ficha, number>>; fuera?: Ficha[]; frena?: Ficha[]; rapido?: Ficha[]; poder?: Partial<Record<Ficha, [number, number]>>; zonas?: Zona[]; lanza?: { de: Ficha | Punto; a: Ficha | Punto; tipo: 'bola' | 'tiro' | 'concusion' | 'rayo' | 'roca' | 'vil' | 'flema' | 'orbe' | 'estrella' | 'llama' | 'sombra' | 'flecha' | 'flecha-cargada'; luz?: 'verde' | 'morado'; lento?: boolean; veces?: number; espera?: number }[]; iconos?: { id: string; icono: string; en: Punto; numero?: number; nota?: string }[]; separa?: { de: Ficha; a: Ficha; texto: string; tipo?: 'lejos' | 'cerca' | 'mal' }[]; avanza?: { de: Ficha; a: Ficha; por?: Punto[] }[]; encanta?: Ficha[]; salta?: boolean; tele?: boolean | 'iconos'; ventisca?: boolean; viento?: number; accion?: 'corre' | 'pega'; cartel?: string };
export type Momento = { titulo: string; sigue?: boolean; inicio?: Partial<Record<Ficha, Punto>>; pasos: Paso[] };
export type Mapa = { fondo?: string; fondoAncho?: { src: string; izq: number; ancho: number }; jefe: Punto; jefeCara?: string; jefeNombre?: string; otro?: { en: Punto; cara: string; nombre: string }; mas?: { en: Punto; cara: string; nombre: string; aliado?: boolean }[]; vidasDerecha?: boolean; vidasAbajo?: boolean; vidaUnica?: string; tu: Punto; mascota: Punto; tanque?: Punto; mover?: boolean; rangos?: { en: Punto; icono: string; nombre: string }[]; leyenda?: { peligro?: string; hielo?: string; agua?: string; totem?: string }; peligro: Zona[]; momentos?: Momento[] };
export type Jefe = {
  id: string; nombre: string; /** Nombre del menú de jefes: una sola línea, ~10 letras */ corto?: string; listo: boolean; enObras?: boolean; sinKill?: boolean; imagen: string; cara?: string; foco: string; focoNav?: string; sellado?: boolean; ala?: string;
  frase?: string; resumen?: string; aviso?: { titulo: string; icono: string; texto: string; pasos: { titulo: string; texto: string }[] }; mecanicas?: Mecanica[]; trabajo?: Mecanica[]; mapa?: Mapa; consejo?: string;
  mochila?: { texto: string; items: number[]; extra?: string };
  consumibles?: { id: number; texto: string }[]; errores?: string[]; cooldowns?: { hechizo: string; uso?: 'cd' | 'guardar'; texto: string }[];
  macros?: { titulo: string; cat: string; hechizo: string; desc: string; en: string; es: string; tip?: string; ejemplo?: boolean }[];
  menor?: number[]; situacional?: Record<string, string>; video?: string; dificultad?: number; movimiento?: number; mana?: number;
};
export type Raid = { id: string; nombre: string; jugadores: number; pronto?: boolean; imagenes?: string[]; jefes: Jefe[] };

/** En la web publicada (GitHub Actions pone CI=true) una raid con `pronto` sale cerrada: «Próximamente», sin jefes ni páginas. En local se ve entera, para revisarla. */
const PUBLICADA = !!process.env.CI;
/** `sinKill`: Mishuko aún no lo ha matado. En la web publicada sale «En construcción» (gris, sin enlace y sin su contenido), como Umbrinoth; en local, entero. */
const cierra = (j: Jefe): Jefe => (j.sinKill ? { id: j.id, nombre: j.nombre, corto: j.corto, listo: false, enObras: true, imagen: j.imagen, cara: j.cara, foco: j.foco, focoNav: j.focoNav, sellado: j.sellado, ala: j.ala } : j);
export const RAIDS = (data.raids as unknown as Raid[]).map((r) => !PUBLICADA ? r : r.pronto ? { ...r, jefes: [] } : { ...r, jefes: r.jefes.map(cierra) });
export const PLANTILLA = data.plantilla as unknown as Required<Pick<Jefe, 'frase' | 'resumen' | 'mecanicas' | 'trabajo' | 'cooldowns' | 'mapa' | 'consejo' | 'consumibles' | 'errores'>>;
export const JEFES = RAIDS.flatMap((raid) => raid.jefes.map((j, i) => ({ ...j, raid, numero: i + 1 })));

export const jefePath = (id: string) => `/forever/bandas/${id}/`;
/** /forever/bandas/ es el selector de raids; cada raid con jefes tiene su página */
export const raidPath = (raid: Pick<Raid, 'id'>) => `/forever/bandas/${raid.id}/`;
export const RAIDS_CON_PAGINA = RAIDS.filter((r) => r.jefes.length);
/** Botones de jefe (imágenes de scripts/botones-jefes.mjs): color y encuadre, como variables CSS del panel */
export function boton(id: string) {
  const b = (botones as Record<string, { color: string; x: number; alto: number; movil: number; sube?: number; subeMovil?: number }>)[id];
  if (!b) throw new Error(`forever-jefes-botones.json: falta el jefe «${id}»`);
  return { estilo: `--c:${b.color};--x:${b.x}%;--alto:${b.alto}%;--alto-m:${b.movil}%${b.sube ? `;--sube:${b.sube}%` : ''}${b.subeMovil ? `;--sube-m:${b.subeMovil}%` : ''}`, fondo: `/jefes/${id}-fondo.webp`, figura: `/jefes/${id}-figura.webp`, mini: `/jefes/${id}-boton.webp`, cabecera: `/jefes/${id}-cabecera.webp` };
}

export function buscaJefe(id: string) {
  const j = JEFES.find((x) => x.id === id);
  if (!j) throw new Error(`forever-jefes.json: no existe el jefe «${id}»`);
  return j;
}

/**
 * Botín del jefe que interesa a un Hunter BM. Criterio de Mishuko: manda la página de BiS de raid y nada más.
 * La primera de su ranura = «bis»; la que está entre las opciones = «mayor». Lo demás no sale,
 * salvo `menor` (opción que él baja a mejora menor) y `situacional` (mejora solo en un caso concreto, escrita a mano en el jefe).
 */
export function botinDe(j: Jefe) {
  const objetos = raidBis.objetos as Record<string, { origen?: string | null }>;
  const cat = catalogo as unknown as Record<string, { nombre: string; calidad: number; icono: string; slot: string }>;
  const bis = Object.values(equipo.fases.raid.ranuras).flatMap((r) => (r as { id?: number } | null)?.id ?? []);
  const opciones = Object.values(raidBis.ranuras).flatMap((r) => r.opciones.map((o: { id: number }) => o.id));
  const deEste = (id: number) => !!objetos[id]?.origen?.includes(`· ${j.nombre}`);
  const lista = [
    ...bis.filter(deEste).map((id) => ({ id, marca: 'bis' as const, nota: '' })),
    ...opciones.filter((id) => deEste(id) && !bis.includes(id)).map((id) => ({ id, marca: j.menor?.includes(id) ? ('menor' as const) : ('mayor' as const), nota: '' })),
    ...Object.entries(j.situacional ?? {}).map(([id, nota]) => ({ id: Number(id), marca: 'situacional' as const, nota })),
  ];
  return lista
    .filter((o, i) => lista.findIndex((x) => x.id === o.id) === i)
    .map((o) => {
      if (!cat[o.id]) throw new Error(`forever-bis-catalogo.json: falta el objeto ${o.id} (${j.nombre})`);
      return { ...cat[o.id], ...o };
    });
}
