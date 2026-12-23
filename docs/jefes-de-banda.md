# Jefes de banda (Forever): cómo se termina una ficha

Leer esto entero antes de empezar un jefe. **Una conversación por jefe**, con el nombre del jefe, sacada de la conversación «Jefes de banda».
Las conversaciones comparten carpeta y archivo (`src/content/data/forever-jefes.json`): trabajar **un jefe cada vez**.

## Estado (22-12-2026)

| # | Jefe | `id` | Estado |
|---|---|---|---|
| 1 | Aullido Gélido (Chillhowl) | `chillhowl` | **Terminado** (`listo: true`). Nombre: el del logro 62035; la ruta se queda en `chillhowl`. Con las dos macros de mascota de Mishuko |
| 2 | Anciano Garranudo | `anciano-garranudo` | **Terminado** (`listo: true`) |
| 3 | Khalith la Tejepavor | `khalith` | **Terminado** (`listo: true`). Es el modelo a seguir |
| 4 | Amethrax | `amethrax` | **Terminado** (`listo: true`) |
| 5 | Pozo de las Penas | `pozo-de-las-penas` | **Terminado** (`listo: true`). Nombre confirmado: así sale en el logro «Conquistador de las cavernas» (Wowhead Forever es, logro 62035) |
| 6 | Ravus y Darlissa | `ravus-y-darlissa` | **Terminado** (`listo: true`). Nombre: sin traducción oficial, los dos son nombres propios y se quedan así. Sin botín: su BiS de raid no lleva nada de este jefe |
| 7 | Del'lynar Songwood | `dellynar` | **Terminado** (`listo: true`). Nombre en inglés por decisión de Mishuko: sin traducción oficial en Wowhead; una web en español pone «Del'lynar Melomadera». Sin botín: su BiS de raid no lleva nada de este jefe |
| 8 | Sonya Darkhallow | `sonya` | **Terminado** (`listo: true`). Nombre: sin traducción oficial en Wowhead, es nombre propio y se queda así. La franja de abajo de la sala está completada a mano (la imagen original viene cortada) |
| 9 | Umbrinoth | `umbrinoth` | Relleno, pero **en construcción** (`enObras: true`: se ve en gris y sin enlace, pedido por Mishuko; quitarlo para abrirlo). Falta la revisión de Mishuko para `listo: true`. Nombre: sin traducción oficial en Wowhead, es nombre propio y se queda así. Sin botín: su BiS de raid no lleva nada de este jefe. Los cooldowns cuentan con Matanza rápida (Fuego rápido cada 3 minutos) |

Vídeos: Sonya (`video` = id de YouTube; sin él sale «Vídeo próximamente»). Imagen y cara de los 9 ya están en `public/jefes/`.

## Pasos

1. **Leer 3 o 4 guías** con el navegador integrado y contrastarlas. Mirar siempre los hotfixes. Lo que diga Mishuko manda sobre las guías.
   - `umbralmarket.com/forever/guides/barrow-deeps/<jefe>` · `classicwowforever.com/boss-guides/<jefe>/` (consejos por clase) · `talentsforever.com/raids/barrow-deeps/<jefe>` · `method.gg/wow-forever/raids/the-barrow-deeps/<jefe>`
2. **Rellenar el jefe** en `forever-jefes.json` copiando la forma de Khalith. Los campos están explicados en `_ayuda`.
3. **Habilidades del jefe** en `spells.json` (clave en inglés, descripción en español) para usar `[[Clave>texto visible]]`. Icono y nombre: `nether.wowhead.com/forever/tooltip/spell/<id>?locale=6`. Iconos en HD: `node scripts/icons-hd.mjs <icono> …`.
4. **Objetos de la mochila** que no estén en `forever-objetos.json`: añadirlos ahí (`nether.wowhead.com/forever/tooltip/item/<id>?locale=6`).
5. **Sala y mapa animado** (abajo).
6. `npm run build`, mirar la consola, probar en escritorio y móvil, y pasar el enlace `http://localhost:4321/forever/bandas/<id>/#jefe`.
7. Con su visto bueno: `listo: true` (quita «Guía en preparación» y lo abre a Google), `CHANGELOG.md` y actualizar la tabla de arriba.

## Contenido: lo que le gusta a Mishuko

- El enfoque es **qué hace el Hunter BM (torreta)**, no el jefe. Mecánicas: 2 o 3, una o dos frases, solo qué hacen y cada cuánto.
- «Tu trabajo como Hunter BM» en tarjetas de tres por fila: 5 o 6 tarjetas cortas. La primera, lo imprescindible.
- Cooldowns: Ira de bestias y Fuego rápido, `cd` o `guardar`. Consejo: uno solo, en tono discreto (nada de «el truco de Mishuko»).
- Aviso especial (`aviso`): solo si algo mata a la mascota o provoca un wipe. De momento solo lo lleva Sonya, a petición suya.
- Errores comunes: 4 a 6. Macros solo si el jefe las necesita, en español e inglés; al foco: `[@focus,harm,nodead][@target,harm,nodead]`.
- Nada de citar guías externas en la web. No dar metros exactos de colocación si no hacen falta («a suficiente rango del jefe»).
- Notas del 1 al 5 (dificultad, movimiento, maná): proponerlas y que él las corrija. Suele subir el maná.
- **Botín**: sale solo de su BiS de raid (primera = BiS, entre las opciones = mejora mayor). `menor` baja una pieza a mejora menor y `situacional` añade un caso concreto; las dos, solo si él lo pide.
- Decirle siempre qué se ha decidido sin él, para que lo confirme.
- **Aspecto de la manada** (velocidad para todo el grupo): Mishuko lo quiere bien visible cuando la banda tiene que correr, y siempre con el aviso de volver a Aspecto del halcón al llegar (ver Del'lynar, `rapido` en el mapa).
- El aspecto de resistencia a la Naturaleza (hoja verde, 60) se llama **Aspecto salvaje**, no «de la manada». La provocación de la mascota es **Bramido**, no «Gruñido».

## Mapa animado

- **Fondo**: `cdn.raidplan.io/raid/wow.forever-barrowdeeps/map/<archivo>.jpg` (2448×1371). Archivos: `02.wellofsorrow-ort-v44`, `03.amethrax-ort-v120` (y `ort-top-v94`), `06.ravusdarlissa-ort-v80`, `07.dellynar-ort-v105`, `08.sonya-ort-v73`, `09.umbrinoth-ort-v120`. El número de `v` son los metros de alto de la imagen.
- **Dos recortes con el mismo alto**: `fondo` 5:4 (1100×880, lo que se ve en móvil y donde se mide todo) y `fondoAncho.src` 1600×896 (la sala entera, escritorio). `izq` y `ancho` = dónde empieza y cuánto ocupa el 5:4 dentro del ancho, en %. Si la sala es oscura, aclarar con gamma 0,6 en los dos igual.
- **Medidas**: `x` e `y` en % del 5:4; para distancias reales, `y` × 0,8. `r` en % del ancho.
- **Comprobar con números** que las fichas no se pisan al acabar cada paso. Radios: jefe 7,5 · tú 3,75 (algo menor que los demás jugadores, a propósito) · segundo jefe 5,3 · mascota 2,75 · tanque 4,3 · resto 4.
- 3 o 4 momentos de 4 a 8 pasos; una frase corta por paso. Mejor encadenados (`sigue: true` + `inicio` con las posiciones finales del anterior).
- Fallos que ya ha corregido: movimientos raros o saltos sin motivo; fichas demasiado juntas cuando deben ir separadas; disparos que no salen del Hunter; efectos que no se ven (un frenado o un rayo tienen que notarse); mover al jefe o al tanque a un sitio que él no ha dicho.
- **Tiempo de lectura**: automático según el largo del texto; las flechas pasan de explicación en explicación. `seg` es solo lo que duran los movimientos (5 en los recorridos largos).
- **Mascota**: ficha pequeña y cuadrada, por debajo de las demás, para que no parezca un jugador ni tape nada. Solo se mueve si hace falta: ir a un objetivo, seguir al jefe o volver contigo. Si un paso no lo pide, no ponerle posición.
- **Teletransportes**: `tele: true` en el paso (el jefe y los iconos se apagan y salen en su sitio nuevo); `tele: "iconos"`, solo los iconos. `separa` con `texto` vacío = solo la línea.
- **Conos**: `cono: [dirección, abertura]` en una zona (90 = hacia abajo); la punta es su `x`, `y`.
- **Señalar lo que pasa**: `nota` en zonas e iconos (qué es) y `separa` entre dos fichas (`lejos`, `cerca` o `mal`) cuando la distancia importa. Si alguien camina hacia un jefe, su camino con flecha (`avanza`); si está encantado, corazones (`encanta`), y siempre **en todos los afectados**, no solo en uno. Los recorridos, tan largos como en el combate.
- **Efecto en un jugador**: `poder: {id: [de, a]}` = ondas moradas que entran en la ficha; en `tu`, además, un circulito con las cargas subiendo.
- **Leyenda mínima**: solo lo que no se entienda a simple vista.
