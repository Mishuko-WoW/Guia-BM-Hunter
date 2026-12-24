// Jefes de banda de Forever (src/content/data/forever-jefes.json): lista plana, búsqueda y botín para Cazador.
import data from '../content/data/forever-jefes.json';
import botones from '../content/data/forever-jefes-botones.json';
import raidBis from '../content/data/forever-bis-raid.json';
import equipo from '../content/data/forever-bis-equipo.json';
import catalogo from '../content/data/forever-bis-catalogo.json';

export type Mecanica = { titulo: string; texto: string; icono?: string };
export type Punto = [number, number];
export type Zona = { x: number; y: number; r: number; tipo?: 'peligro' | 'hielo' | 'sombra' | 'golpe' | 'agua' | 'charco' | 'flema'; anillo?: number; nota?: string; notaEn?: Punto; cono?: [number, number] };
type Ficha = 'jefe' | 'otro' | `otro${number}` | 'tu' | 'mascota' | 'tanque' | `rango${number}`;
export type Paso = { texto: string; seg: number; pos?: Partial<Record<Ficha, Punto | Punto[]>>; vida?: Partial<Record<Ficha, number>>; fuera?: Ficha[]; frena?: Ficha[]; rapido?: Ficha[]; poder?: Partial<Record<Ficha, [number, number]>>; zonas?: Zona[]; lanza?: { de: Ficha | Punto; a: Ficha | Punto; tipo: 'bola' | 'tiro' | 'concusion' | 'rayo' | 'roca' | 'vil' | 'flema'; veces?: number; espera?: number }[]; iconos?: { id: string; icono: string; en: Punto; numero?: number; nota?: string }[]; separa?: { de: Ficha; a: Ficha; texto: string; tipo?: 'lejos' | 'cerca' | 'mal' }[]; avanza?: { de: Ficha; a: Ficha; por?: Punto[] }[]; encanta?: Ficha[]; salta?: boolean; tele?: boolean | 'iconos'; ventisca?: boolean; viento?: number; accion?: 'corre' | 'pega'; cartel?: string };
export type Momento = { titulo: string; sigue?: boolean; inicio?: Partial<Record<Ficha, Punto>>; pasos: Paso[] };
export type Mapa = { fondo?: string; fondoAncho?: { src: string; izq: number; ancho: number }; jefe: Punto; jefeCara?: string; jefeNombre?: string; otro?: { en: Punto; cara: string; nombre: string }; mas?: { en: Punto; cara: string; nombre: string; aliado?: boolean }[]; vidasDerecha?: boolean; vidasAbajo?: boolean; vidaUnica?: string; tu: Punto; mascota: Punto; tanque?: Punto; mover?: boolean; rangos?: { en: Punto; icono: string; nombre: string }[]; leyenda?: { peligro?: string; hielo?: string; agua?: string; totem?: string }; peligro: Zona[]; momentos?: Momento[] };
export type Jefe = {
  id: string; nombre: string; listo: boolean; enObras?: boolean; imagen: string; cara?: string; foco: string; focoNav?: string; sellado?: boolean; ala?: string;
  frase?: string; resumen?: string; aviso?: { titulo: string; icono: string; texto: string; pasos: { titulo: string; texto: string }[] }; mecanicas?: Mecanica[]; trabajo?: Mecanica[]; mapa?: Mapa; consejo?: string;
  mochila?: { texto: string; items: number[]; extra?: string };
  consumibles?: { id: number; texto: string }[]; errores?: string[]; cooldowns?: { hechizo: string; uso?: 'cd' | 'guardar'; texto: string }[];
  macros?: { titulo: string; cat: string; hechizo: string; desc: string; en: string; es: string; tip?: string; ejemplo?: boolean }[];
  menor?: number[]; situacional?: Record<string, string>; video?: string; dificultad?: number; movimiento?: number; mana?: number;
};
export type Raid = { id: string; nombre: string; jugadores: number; pronto?: boolean; imagenes?: string[]; jefes: Jefe[] };

/** En la web publicada (GitHub Actions pone CI=true) una raid con `pronto` sale cerrada: «Próximamente», sin jefes ni páginas. En local se ve entera, para revisarla. */
const PUBLICADA = !!process.env.CI;
export const RAIDS = (data.raids as unknown as Raid[]).map((r) => (PUBLICADA && r.pronto ? { ...r, jefes: [] } : r));
export const PLANTILLA = data.plantilla as unknown as Required<Pick<Jefe, 'frase' | 'resumen' | 'mecanicas' | 'trabajo' | 'cooldowns' | 'mapa' | 'consejo' | 'consumibles' | 'errores'>>;
export const JEFES = RAIDS.flatMap((raid) => raid.jefes.map((j, i) => ({ ...j, raid, numero: i + 1 })));

export const jefePath = (id: string) => `/forever/bandas/${id}/`;
/** La primera raid es la portada de Bandas; las demás con jefes tienen página propia */
export const raidPath = (raid: Pick<Raid, 'id'>) => (raid.id === RAIDS[0].id ? '/forever/bandas/' : `/forever/bandas/${raid.id}/`);
export const RAIDS_CON_PAGINA = RAIDS.slice(1).filter((r) => r.jefes.length);
/** Botones de jefe (imágenes de scripts/botones-jefes.mjs): color y encuadre, como variables CSS del panel */
export function boton(id: string) {
  const b = (botones as Record<string, { color: string; x: number; alto: number; movil: number }>)[id];
  if (!b) throw new Error(`forever-jefes-botones.json: falta el jefe «${id}»`);
  return { estilo: `--c:${b.color};--x:${b.x}%;--alto:${b.alto}%;--alto-m:${b.movil}%`, fondo: `/jefes/${id}-fondo.webp`, figura: `/jefes/${id}-figura.webp`, mini: `/jefes/${id}-boton.webp`, cabecera: `/jefes/${id}-cabecera.webp` };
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
