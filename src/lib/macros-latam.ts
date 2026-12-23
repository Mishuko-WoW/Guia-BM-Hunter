// Macros para el cliente de Latinoamérica (esMX): la guía va en español de España y aquí se traduce el nombre de cada habilidad.
// Nombres cotejados en Wowhead es/mx (Forever, Classic y Midnight) el 23-12-2026. Lo usa TarjetaMacro.astro.
// Una macro con una habilidad que no esté en la lista rompe el build: comprobar su nombre en los dos clientes y añadirla.

/** Habilidades que se llaman distinto en Latinoamérica: España → Latinoamérica */
const DISTINTAS: Record<string, Record<string, string>> = {
  forever: {
    'Tiro automático': 'Disparo automático',
    'Tiro Arcano': 'Disparo Arcano',
    'Tiro de puntería': 'Disparo de puntería',
    'Ira de bestias': 'Cólera de las bestias',
    'Aguijón de serpiente': 'Picadura de serpiente',
    'Aguijón de escorpido': 'Picadura de escórpido',
    'Disparo de concusión': 'Disparo de conmoción',
    'Disparo disperso': 'Disparo de dispersión',
    'Sanar mascota': 'Aliviar mascota',
    'Bestia temible': 'Asustar bestia',
    'Trampa de Escarcha': 'Trampa de escarcha',
    Lluvia: 'Salva',
    Diligencia: 'Carrerilla',
    Lanzada: 'En picado',
    Pavor: 'Agazapar',
    Embestir: 'Cargar',
  },
  midnight: {
    'Disparo con púas': 'Disparo lacerante',
    'Paliza salvaje': 'Apaleo salvaje',
  },
};

/** Se llaman igual en los dos clientes */
const IGUALES: Record<string, string[]> = {
  forever: [
    'Marca del cazador', 'Fuego rápido', 'Intimidación', 'Invocar halcón', 'Revivir mascota', 'Llamar a mascota', 'Retirar mascota',
    'Alimentar mascota', 'Domesticar bestia', 'Aspecto del halcón', 'Aspecto del guepardo', 'Aspecto de la manada', 'Aspecto del mono',
    'Aspecto salvaje', 'Aspecto de la bestia', 'Fingir muerte', 'Disparo tranquilizante', 'Disparo de distracción', 'Multidisparo',
    'Trampa congelante', 'Trampa explosiva', 'Trampa de inmolación', 'Picadura de víbora', 'Golpe de raptor', 'Mordedura de mangosta',
    'Cortar alas', 'Separación', 'Ojo de águila', 'Bengala', 'Disuasión', 'Contraataque', 'Aura de disparo certero', 'Ojos de la bestia',
    'Bramido', 'Mordedura', 'Zarpa', 'Acechar',
  ],
  midnight: ['Cólera de las bestias', 'Potencial de luz', 'Matar', 'Redirección', 'Marca del cazador', 'Contradisparo', 'Disparo vinculante'],
};

const CON_NOMBRE = /^(#showtooltip|\/cast|\/use|\/castsequence)\b/;

/** Macro en español de España → la misma macro para el cliente de Latinoamérica */
export function macroLatam(macro: string, realm: 'forever' | 'midnight'): string {
  let sigue = false; // línea que continúa la anterior (acaba en «;»)
  return macro.split('\n').map((linea) => {
    const orden = linea.match(CON_NOMBRE)?.[0] ?? '';
    if (!orden && !sigue) return linea;
    sigue = linea.trimEnd().endsWith(';');
    const resto = linea.slice(orden.length);
    // Trozos entre condiciones [..], «;», «,» y reset=…: lo que queda es el nombre de la habilidad
    return orden + resto.replace(/\[[^\]]*\]|reset=\S+|[^[\];,]+/g, (trozo) => {
      if (/^(\[|reset=)/.test(trozo)) return trozo;
      const [, antes, nombre, despues] = trozo.match(/^(\s*(?:reset=\S+\s+)?!?)(.*?)(\s*)$/s)!;
      if (!nombre || /^\d+$/.test(nombre)) return trozo;
      if (DISTINTAS[realm][nombre]) return antes + DISTINTAS[realm][nombre] + despues;
      if (!IGUALES[realm].includes(nombre)) throw new Error(`Macro de ${realm}: «${nombre}» no está en src/lib/macros-latam.ts (comprobar su nombre en España y Latinoamérica)`);
      return trozo;
    });
  }).join('\n');
}
