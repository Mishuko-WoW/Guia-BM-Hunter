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
| 9 | Umbrinoth | `umbrinoth` | Relleno y **abierto** (25-12-2026, sin vídeo). Falta la revisión de Mishuko para `listo: true`. Nombre: sin traducción oficial en Wowhead, es nombre propio y se queda así. Sin botín: su BiS de raid no lleva nada de este jefe. Los cooldowns cuentan con Matanza rápida (Fuego rápido cada 3 minutos) |

Vídeos: Sonya (`video` = id de YouTube; sin él sale «Vídeo próximamente»). Imagen y cara de los 9 ya están en `public/jefes/`.

## Cima Hyjal (23-12-2026)

20 jugadores, 13 jefes, `raids[1]` de `forever-jefes.json`. Portada: `/forever/bandas/cima-hyjal/`. Conversación madre: «Bosses Hyjal», con una conversación por jefe colgando de ella, **de una en una**. Nombres: los del logro 62034. Orden: el del logro; tras Bandalar cada banda elige camino (`ala`).
Imagen, miniatura y cara de los 13 ya están hechas (`scripts/imagenes-hyjal.mjs`). **Abierta desde el 25-12-2026** (Mishuko: todas clicables aunque no haya vídeo). Los nueve con kill, `listo: true`; Ventoleve, Consejo, Nythus y El Rey Salvaje, `listo: false` hasta su revisión.

**Guarida de Onyxia** (`raids[2]`, 40 jugadores): un jefe, `onyxia`, relleno y abierto el 25-12-2026; `listo: false` hasta que Mishuko lo revise. Colocación por defecto: pared del fondo, banda a la izquierda.

| # | Jefe | `id` | En las guías | Sala (`cdn.raidplan.io/raid/wow.forever-hyjalsummit/map/<archivo>.jpg`) | Estado |
|---|---|---|---|---|---|
| 1 | Bandalar | `bandalar` | `bandalar` | `01.bandalar-ort-v70` | Relleno, por revisar |
| 2 | Anciano de la Descomposición | `anciano-de-la-descomposicion` | `ancient-of-decay` | `08.ancient-ort-v90` | Relleno, por revisar |
| 3 | Batallón Tiempo Perdido | `batallon-tiempo-perdido` | `time-lost-battalion` | `03.battalion-ort-v100` y `03.battalion-ort-lower-v70` | Relleno, por revisar |
| 4 | Sylvestris Cantocaso | `sylvestris` | `sylvestris-dusksong` | `04.sylvestris-ort-v45` | Relleno, por revisar |
| 5 | Viejo Acechapenumbras | `viejo-acechapenumbras` | `old-gloomlurker` | `02.gloomlurker-ort-v100` | Relleno, por revisar |
| 6 | Gharalis el Abisal | `gharalis` | `gharalis-the-abyssal` | `09.gharalis-ort-v105` | Relleno, por revisar |
| 7 | Kathris | `kathris` | `kathris-the-haunted` | `10.kathris-ort-lower-v105` y `10.kathris-ort-v180` | Relleno, por revisar |
| 8 | Anara Viento Gélido | `anara` | `anara-chillwind` | `05.anara-ort-v85` | Relleno, por revisar |
| 9 | Anciano Minderel | `anciano-minderel` | `elder-minderel` | `06.minderel-ort-v80` | Relleno, por revisar |
| 10 | Rastreador Ventoleve | `rastreador-ventoleve` | `tracker-stillwind` | `07.stillwind-ort-v65` | Relleno, por revisar |
| 11 | Consejo de las Espinas | `consejo-de-las-espinas` | `council-of-thorns` | `11.council-ort-v62` | Relleno, por revisar |
| 12 | Nythus el Vinculasueño | `nythus` | `nythus-the-dreambound` | `12.nythus-ort-v80` | Relleno, por revisar |
| 13 | El Rey Salvaje | `el-rey-salvaje` | `the-wild-king` | `13.wildking-ort-v100` | Relleno, por revisar |

- **Guías** (las cuatro cubren a los 13): `umbralmarket.com/forever/guides/hyjal-summit/<guía>` · `classicwowforever.com/boss-guides/<guía>/` (elegir Hunter BM) · `www.method.gg/wow-forever/raids/hyjal-summit/<guía>` · `talentsforever.com/raids/hyjal-summit/<guía>`.
- **Hotfixes**: 15, 16 y 17-12 bajaron vida y daño a casi todos. Usar solo números posteriores al 17-12.
- **Botín**: ya no quedan piezas del BiS con origen «Cima Hyjal» a secas. La 278502 (Ataduras de Vientoquieto) es del Rastreador Ventoleve. La 278215 es de Bandalar; la 278298 y la 278499, de Sylvestris. Las 2 de «Vaelorian» (278256 y 278259) ya están puestas al Batallón. Si las guías dan claro de qué jefe salen, poner el nombre del jefe en `origen` (`forever-bis-raid.json` y `forever-bis-equipo.json`) para que salgan en su ficha.
- `forever-jefes.json` es `JSON.stringify(datos, null, 2)`: se puede leer, cambiar un jefe y volver a escribir con un script de node sin tocar el resto.

### Encargo de cada conversación de Cima Hyjal

1. Leer este documento entero y, en `forever-jefes.json`, solo `_ayuda`, `amethrax` (modelo principal) y `khalith` si hay dos jefes o más (`otro`, `jefeCara`, `jefeNombre`, `vida`). Mirar `MapaJefe.astro`.
2. Hacer los pasos 1 a 6 para su jefe y solo para ese: contrastar 3 o 4 guías y los hotfixes, rellenar todos los campos que tiene Amethrax, lo que falte en `spells.json` y `forever-objetos.json`, iconos HD, sala y mapa animado de 3 o 4 momentos con las fichas comprobadas con números.
3. Conservar `id`, `nombre`, `ala`, `imagen` y `cara`. Son 20 jugadores: enfocarlo a la banda de 20. Cooldowns con Matanza rápida (Fuego rápido cada 3 minutos) y la duración real del combate tras el 17-12.
4. `npm run build` sin errores y sin errores nuevos de consola en `http://localhost:4321/forever/bandas/<id>/#jefe` (la vista previa ya está en marcha: no arrancar otra), en escritorio y móvil, sin capturas.
5. No preguntar a Mishuko: decidir con las guías y apuntar las dudas. No inventar: lo que no se pueda contrastar, no se pone o se dice. No citar guías en la web.
6. No tocar otros jefes ni revertir cambios sin commit (son de otras conversaciones). `listo: false`, sin commit ni publicar, hasta el visto bueno de Mishuko.
7. Al acabar: su fila de la tabla a «Relleno, por revisar», una línea en `CHANGELOG.md` dentro de «Cima Hyjal», y responder a Mishuko corto y coloquial: enlace, lo decidido sin él (notas, colocación, cooldowns, macros) y las dudas.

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
- El aspecto de resistencia a la Naturaleza (hoja verde, 60) se llama **Aspecto salvaje**, no «de la manada». La provocación de la mascota es **Bramido**, no «Gruñido», y **no se menciona en ningún jefe**: nunca se lleva (25-12-2026).
- **Dinamita**: la que pone la ficha es la **Dinamita EZ-Thro 2** (18588), la más potente que se puede usar sin ser ingeniero y la que usa Mishuko.
- **Cooldowns**: contrastarlos con los mejores registros de Warcraft Logs. Casi siempre los dos en el pull; guardarlos es una opción según el grupo, no una norma. Excepción decidida por él: Garranudo, para el 30 %.
- **Marca del cazador**: siempre en el jefe al que toca pegar; si entra otro, se cambia.

## Mapa animado

- **`sinKill: true`** en un jefe que Mishuko aún no ha matado: publicado sale «En construcción», gris y sin enlace; en local se ve entero. Quitarlo al tener su kill.
- **Fondos apagados**: `suave: true` en `forever-jefes-botones.json` baja brillo y color del fondo, lo desenfoca y pone una sombra detrás del jefe; `brillo` aclara la figura. Lo llevan todos los jefes, de las dos raids (Mishuko: los colores fuertes dañan la vista y el jefe no resalta).
- **Sala de fondo de botones y cabecera** (`informes/miniaturas-jefes/fondos/<id>.jpg`): nunca de capturas de los vídeos (Mishuko: pixeladas y feas), sino del explorador 3D `umbralmarket.com/forever/raids/<barrow-deeps|hyjal-summit>/explore`. En la consola, `__explore.fly.setView([ojo],[mira])`. En Hyjal, posición = la del registro de combate + (5030, −4670). Después, Real-ESRGAN y `node scripts/botones-jefes.mjs <id>`.
- **Fondo**: `cdn.raidplan.io/raid/wow.forever-barrowdeeps/map/<archivo>.jpg` (2448×1371). Archivos: `02.wellofsorrow-ort-v44`, `03.amethrax-ort-v120` (y `ort-top-v94`), `06.ravusdarlissa-ort-v80`, `07.dellynar-ort-v105`, `08.sonya-ort-v73`, `09.umbrinoth-ort-v120`. El número de `v` son los metros de alto de la imagen.
- **Dos recortes con el mismo alto**: `fondo` 5:4 (1100×880, lo que se ve en móvil y donde se mide todo) y `fondoAncho.src` 1600×896 (la sala entera, escritorio). `izq` y `ancho` = dónde empieza y cuánto ocupa el 5:4 dentro del ancho, en %. Si la sala es oscura, aclarar con gamma 0,6 en los dos igual.
- **Medidas**: `x` e `y` en % del 5:4; para distancias reales, `y` × 0,8. `r` en % del ancho.
- **Comprobar con números** que las fichas no se pisan al acabar cada paso. Radios: jefe 7,5 · tú 3,75 (algo menor que los demás jugadores, a propósito) · segundo jefe 5,3 · mascota 2,75 · tanque 4,3 · resto 4.
- 3 o 4 momentos de 4 a 8 pasos; una frase corta por paso. Mejor encadenados (`sigue: true` + `inicio` con las posiciones finales del anterior).
- Fallos que ya ha corregido: movimientos raros o saltos sin motivo; fichas demasiado juntas cuando deben ir separadas; disparos que no salen del Hunter; efectos que no se ven (un frenado o un rayo tienen que notarse); mover al jefe o al tanque a un sitio que él no ha dicho.
- **Tiempo de lectura**: automático según el largo del texto; las flechas pasan de explicación en explicación. `seg` es solo lo que duran los movimientos (5 en los recorridos largos).
- **Mascota**: ficha pequeña y cuadrada, por debajo de las demás, para que no parezca un jugador ni tape nada. Solo se mueve si hace falta: ir a un objetivo, seguir al jefe o volver contigo. Si un paso no lo pide, no ponerle posición.
- **Teletransportes**: `tele: true` en el paso (el jefe y los iconos se apagan y salen en su sitio nuevo); `tele: "iconos"`, solo los iconos. `separa` con `texto` vacío = solo la línea.
- **Tres jefes o más**: `jefe`, `otro` y, en `mapa.mas` [{en, cara, nombre}], los siguientes (ids `otro2`, `otro3`; bordes violeta y verde). `jefe` sale más grande que los demás. `fuera: [ids]` en cada paso en que un jefe no está en la sala. `vida` lleva una barra por jefe, en el orden en que las escribe el primer paso que la use; `mapa.vidasDerecha: true` las pone arriba a la derecha si a la izquierda estorban. Ejemplo: `batallon-tiempo-perdido`. Cada paso enseña solo las barras que nombra en `vida`; `mapa.vidasAbajo: true` las pone abajo a la izquierda y `aliado: true` en `mas` pinta la barra en verde (a quien se cura). Ejemplo: `anciano-minderel`.
- **Dos jefes con la misma vida**: `mapa.vidaUnica: "Vida de los dos"` = una sola barra (en los pasos, `vida: {jefe: n}`); a 0 se apagan todos, sean dos o más. Ejemplos: `sylvestris`, `consejo-de-las-espinas`.
- **Proyectiles**: `lanza` admite también `roca` y `vil` (verde). Iconos con id `tropa…` = tropas, pequeños y en rojo.
- **Agua alrededor de una plataforma**: `anillo` en una zona = radio del hueco (`x` 50, `y` 49,9, `r` 85). Zonas y proyectiles `flema` = violeta. Ejemplo: `gharalis`.
- **Viento que empuja a todos hacia un lado**: `viento` en un paso, en grados (0 = hacia la derecha, 90 = hacia abajo). Nieve y rayas paralelas. Ejemplo: `rastreador-ventoleve`.
- **Conos**: `cono: [dirección, abertura]` en una zona (90 = hacia abajo); la punta es su `x`, `y`.
- **Señalar lo que pasa**: `nota` en zonas e iconos (qué es) y `separa` entre dos fichas (`lejos`, `cerca` o `mal`) cuando la distancia importa. Si alguien camina hacia un jefe, su camino con flecha (`avanza`); si está encantado, corazones (`encanta`), y siempre **en todos los afectados**, no solo en uno. Los recorridos, tan largos como en el combate.
- **Efecto en un jugador**: `poder: {id: [de, a]}` = ondas moradas que entran en la ficha; en `tu`, además, un circulito con las cargas subiendo.
- **Efectos como en el juego** (`efecto` en una zona; Mishuko, 25-12-2026: nada de círculos rojos y verdes para todo). Se mantiene `tipo` y se añade el efecto que más se parezca a lo que se ve en su vídeo: `fuego`, `vil` (fuego verde), `hervor` (agua hirviendo, burbujas), `veneno`, `liquido` (charco verde sin burbujas), `miasma` (nube verde sobre quien la lleva), `remolino` (charco morado oscuro que gira), `sombras` (mancha con hilos violetas), `mana`, `anillos` (círculos violetas entrelazados), `cristales`, `seda` (capullo), `rayos`, `burbuja` / `burbuja-rosa` / `cupula` (esferas celeste, rosa y violeta), `hongos` (alfombra roja), `estallan` (las `setas` al reventar), `onda-rosa`, `golpe-hielo`, `golpe-sombra`, `niebla` (blanca), `bruma` (sombra violeta), `vacio` (charco en espiral violeta y celeste), `agujero` (agujero negro), `setas` (con esporas), `raices`, `estrellas` (caen del cielo), `haz` (columna de luz), `flechas` (lluvia de flechas), `hielo`, `espectros`, `torbellino`, `onda` / `onda-luna` / `onda-sombra` / `onda-fuego` / `onda-vil` (rugidos, pulsos y empujones), `golpe` (estallido), `arcano` (círculo mágico) y `polvo`. Con `cono`, el efecto sale de la punta (alientos: `fuego`, `vil`, `veneno`, `setas`, `hielo`, `bruma`). Proyectiles nuevos: `orbe` (morado; `lento: true` = tarda todo el paso), `sombra` (morado muy oscuro), `flecha` y `flecha-cargada` (una flecha es una flecha, no una `bola`; `espera` retrasa el disparo), `estrella` y `llama`. Las zonas que solo miden una distancia («10 metros») van sin efecto. Si falta uno, se añade en `src/components/forever/efectos-mapa.js` y sus colores en `--fx-*` (`tokens.css`).
- **Antes de poner un efecto, mirar su forma y su color en la kill** (Mishuko, 25-12-2026: los charcos de Gharalis son morados y se habían puesto verdes). Y **que nada desaparezca sin motivo**: si algo sigue en el suelo o encima de alguien, va en todos los pasos hasta que se acaba. Lo que lleva un jugador se pega a su ficha con `con: 'tu'` en la zona y anda con él.
- **Un `rayo` no deja área**: solo el relámpago y sus rebotes (`espera`). Es azul; `luz: 'verde'` o `'morado'` si en el juego es de otro color.
- **Leyenda mínima**: solo lo que no se entienda a simple vista.
