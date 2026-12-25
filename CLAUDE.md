# Guía Hunter BM — guiahunterbm.com

Guía en español de Beast Mastery Hunter: WoW Midnight S2 y WoW Forever. Autor: Mishuko. Responder siempre en español.

**Al empezar cada sesión, leer `CHANGELOG.md`** (historial técnico de la web) y añadir en él una entrada por cada cambio antes del commit. Es distinto de `changelog.json` (lista para visitantes).

**Leer también `PENDIENTES.md`**: lista viva de tareas, mejoras y normas de vídeo (análisis del 18-11-2026). Marcar `[x]` lo que se termine y añadir lo nuevo que surja.

## Stack y comandos
- Astro 6, sitio estático. **Una página por pestaña** (desde 2026-11-14, por SEO): `/midnight/` = General, `/midnight/<tab>/` el resto; igual en `/forever/`. Node ≥ 22.

## SEO y rutas (NO romper enlaces: hay mucho tráfico desde TikTok)
- `src/lib/seo.ts`: `tabPath()` (ruta de cada pestaña), `SEO` (título, descripción y subtítulo del H1 por versión y pestaña), `guideJsonLd()` / `PORTADA_JSONLD` (datos estructurados), `OG` (imagen para redes por versión).
- Páginas: `src/pages/{midnight,forever}/index.astro` (General) y `[tab].astro` (resto) → `src/components/guide/PaginaMidnight.astro` / `src/components/forever/PaginaForever.astro`. Cada página trae **solo su panel** (Rotación incluye Opener; General de Midnight incluye la oculta `errores`).
- Pestañas = enlaces `<a class="mk-tab" data-tab href>` (`TabBar.astro`). `opener` no tiene página: `/<versión>/rotacion/#opener`.
- Enlaces antiguos con `#` **siguen funcionando**: `/#bis` (portada) y `/<versión>/#bis` → `location.replace` a la página de la pestaña (`bm-guide.js`, bloque "PÁGINAS POR PESTAÑA"; alias `#mec`, `#rot`…). Anclas que no son pestañas (`#pf-charge`) no tocan las pestañas.
- Nunca borrar ni renombrar una ruta publicada. Pestañas sin contenido = página con `noindex` (no 404) y fuera del sitemap (`astro.config.mjs`).
- `public/robots.txt`; sitemap con `lastmod` desde `changelog.json`. Imagen de Forever: `node scripts/og-images.mjs` → `public/brand/og-forever.png`.
- Tras publicar páginas nuevas: `node scripts/indexnow.mjs` (avisa a Bing/Yandex con las URL del sitemap; clave en `public/<clave>.txt`, no borrarla) y, en Search Console, pedir indexación de las nuevas.
- Palabras clave: «guía hunter BM», «Cazador de Bestias» (lo más buscado en Search Console), «guía hunter forever», «guía hunter midnight».
- Nombres (España + Latinoamérica): `<title>` con «Cazador de Bestias»; subtítulo del H1 de Midnight con «Maestro de bestias»; descripciones con ambos; en el texto, «Hunter BM». Forever: «Dominio de bestias» es el nombre del árbol. No mezclarlos al azar.
- Preguntas frecuentes: `src/content/data/faq-midnight.json` / `faq-forever.json` (por pestaña) → bloque visible `Faq.astro` al final de la pestaña + `FAQPage` automático en `guideJsonLd`. Toda pregunta del JSON-LD debe verse en la página (lo garantiza usar el mismo JSON).
- Tablas para fragmentos destacados: Forever `TablaForever.astro` (sale de los JSON de la pestaña); Midnight a mano en `SeccionTalentos`/`SeccionBiS`/`SeccionMascotas`.
- `npm run dev` → http://localhost:4321 (recarga en caliente)
- `npm run build` → valida contenido (`scripts/check-content.mjs`) + genera `dist/`. **Ejecutar siempre antes de commit.**
- Deploy: push a `main` → GitHub Actions (`.github/workflows/deploy.yml`) → GitHub Pages (~40 s).
  Ver estado: `"/c/Program Files/GitHub CLI/gh.exe" run list -L 1` (gh no está en el PATH de bash).
- Se trabaja directamente en `main` salvo que el usuario pida rama.

## Páginas y versiones
- `/` → portada de elección (`src/pages/index.astro` + `src/styles/portada.css`). Redirige enlaces antiguos `/#tab` a `/midnight/#tab`.
- `/midnight/` → guía de Midnight (`src/pages/midnight/index.astro` + `[tab].astro`, todo lo que sigue en este documento).
- `/forever/` → guía de WoW Forever (en desarrollo, pestaña a pestaña). `src/pages/forever/index.astro` → `src/components/forever/GuideForever.astro`.
  - Contenido: **una página `.md` por pestaña** en `src/content/forever/paginas/<tab>.md` (`tab`, `titulo`, `fuentes`, `bloques`); colección `foreverPaginas`. Pestaña sin `.md` = aviso "en preparación".
  - Bloques extra (también válidos en Midnight): `tarjeta` (titulo + `icono` + `filas`), `tabla` (`cabecera` + `filas`), y `columnas` con `filas` (párrafos) además de `pasos`.
  - Iconos HD: `node scripts/icons-hd.mjs` baja de zamimg los iconos usados en `src/content/forever/`, los reescala x4 con Real-ESRGAN (el del proyecto TikTok) y los guarda a 128 px en `public/icons/<icono>.webp`; `iconUrl()` usa el local si existe. Ejecutarlo tras añadir hechizos nuevos y subir los .webp.
  - Texto de Forever más grande (bloque "FOREVER: texto más grande" en `marca.css`).
  - **Sin fuentes a la vista**: en Forever no se citan guías externas (ni cajas "Fuente" ni menciones en el texto); se escribe como de Mishuko. Al final de cada pestaña solo "Última revisión por Mishuko".
  - **Talentos**: árbol **solo lectura** (ver y copiar, no sumar/quitar) en `src/components/forever/CalculadoraTalentos.astro` + `public/scripts/forever-talentos.js`, y "Rangos entrenables" (`RangosEntrenables.astro`). Estilos en `src/styles/forever.css` (solo Forever). Árboles de 312 px fijos con el fondo original entero (300×331, `100% 100%`).
    - Datos de árboles/rangos/entrenables: `src/content/data/forever-talentos.json`, **generado** con `node scripts/gen-forever-talentos.mjs` (posiciones, IDs, coste de entrenamiento en cobre y habilidades de mascota dentro del script; textos es-ES de Wowhead). No editar a mano.
    - Builds: `src/content/data/forever-builds.json` (`nombre` = etiqueta, ids `<arbol>-<fila>-<col>`; `puntos` o `orden` por nivel desde el 10; `cadena` opcional = string de importación → botón "Copiar talentos"). A 13-11-2026 Forever no tiene strings de importación (árboles clásicos), así que no hay botón.
  - **Mascotas**: `src/components/forever/MascotasForever.astro` (18 familias con su habilidad propia, comunes + instructor, y "Dónde domesticar" con bestia de Alianza y de Horda para el rango más bajo y el más alto conocido, enlazadas a Wowhead es).
    - Datos: `src/content/data/forever-mascotas.json`, **generado** con `node scripts/gen-forever-mascotas.mjs` (lee Petopia Forever en vivo; nombres de bestias y zonas en es-ES de Wowhead; familias, nombres y descripciones de habilidades dentro del script, del vídeo 3 del proyecto TikTok). Volver a ejecutarlo cuando Petopia descubra más rangos.
    - Elección de bestia: zona de su facción > compartida > mazmorra; si solo existe en la otra facción se marca "Zona de la Horda/Alianza".
    - Rangos mostrados: el más bajo, uno intermedio (si la habilidad tiene más de 3 rangos) y el más alto con bestia conocida. Selector Alianza/Horda (recuerda la elección en `localStorage`). Comunes primero, luego las propias.
    - **"Diligencia"** (Dash) en toda la guía: es el nombre del cliente de España. "Carrerilla" es el del cliente de Latinoamérica y solo sale en las macros de ese cliente, que genera `src/lib/macros-latam.ts` (Mishuko, 23-12-2026). Las familias solo muestran su habilidad propia.
  - **Rotación**: datos en `src/content/data/forever-rotacion.json` (claves, antes del combate, prioridades `st`/`aoe`, inicio del combate, `ciclos` de 36 s, cooldowns, utilidad) → `src/components/forever/RotacionForever.astro`; la línea de tiempo animada de cada modo es `CicloForever.astro` (textos en `ciclos.st` / `ciclos.aoe`) (estilos "ROTACIÓN" en `forever.css`). El inicio del combate va dentro: Forever no tiene pestaña Opener. `iconForever` en `spells.json` = icono distinto en Forever.
  - **General** (`mecanicas`), **Talentos**, **Mascotas** (textos en `forever-mascotas-guia.json`) y **Leveling**: contenido en `src/content/data/forever-general.json`, `forever-talentos-guia.json` y `forever-leveling.json` (componentes `GeneralForever.astro` / `TalentosForever.astro` / `LevelingForever.astro`, estilos `lv-*`/`gn-*` en `forever.css`); sus `.md` solo dan el título (y en Leveling, las cajas). Índice de página: `IndiceForever.astro`.
  - Las páginas `.md` admiten `intro` (bloques antes de los componentes de la pestaña).
  - Hechizos de Forever con su **nombre oficial en español** (Wowhead Forever es-ES) en el mismo `spells.json`. Ej.: Invocar halcón, Ira de bestias, Tiro automático.
  - En Forever `renameLinks: false` en `whTooltips` (Wowhead no renombra los enlaces).
  - `obra.css` (antigua página "en construcción") ya no se usa.
  - **BiS pre-raid simulado** (desde 6-12-2026): `forever-bis-sims.json`, **generado** con `node scripts/gen-forever-bis-sims.mjs` (simulaciones de WoWSims Forever; tres variantes «Turret · BM»: `max-lanza`, `max-av`, `barato`, con opciones por ranura en ΔDPS, conjuntos y enlace a wowsims). Selectores Presupuesto / Exaltado con; `#bf-max-lanza|#bf-max-av|#bf-barato|#bf-raid`. El script copia la variante por defecto (`max-av`) a `forever-bis-equipo.json` (Stats, editor local y vigilante la leen de ahí) y dice qué ids faltan en el catálogo. «Por qué» de cada pieza: `porque` en `forever-bis.json` (si falta, se genera con sus estadísticas y la diferencia con la siguiente). Volver a ejecutarlo en la revisión semanal.
  - **Blue post** (`BluePost.astro`, datos `parche` en `forever-general.json`, estilos «BLUE POST» en `forever.css`): arriba de General, solo cambios de Blizzard que afectan al BM. Cambiarlo con cada hotfix que toque al Cazador (y la franja `parche` de `Header.astro`).
  - **BiS** (`BisForever.astro`, estilos `bf-*` en `forever.css`): ventana de personaje (emblema en el centro, 19 ranuras de `src/lib/ranuras-forever.mjs`). Pieza por ranura y por fase en `forever-bis-equipo.json` (`fases.preraid|raid` → `boton` + `ranuras`: `{id, origen}` o `null`; selector «BiS pre-raid / BiS de raid», `#bf-raid` abre la segunda; `imagen` = imagen central, si falta sale el emblema) y solo con objetos de `forever-bis-catalogo.json` (generado con `node scripts/gen-forever-catalogo.mjs [ids]` y ampliado por el editor; solo objetos que un Cazador puede llevar). Consumibles, encantamientos y el aviso `construccion` (sale en una fase sin piezas) en `forever-bis.json`. `bis.md` admite `noindex: true` (fuera de Google y del sitemap); desde el 18-11 ya no lo lleva (pre-raid rellena). No usar la clase `bf` suelta (es la de hechizos).
  - **Consumibles** (`/forever/consumibles/`, hasta el 22-12-2026 era `/forever/bandas/`): `ConsumiblesForever.astro` + `forever-consumibles.json`, clases `bd-*`. Los enlaces antiguos `/forever/bandas/#bd-…` redirigen aquí.
  - **Bandas** (jefe a jefe; **antes de tocar un jefe, leer `docs/jefes-de-banda.md`**: pasos, estado, gustos de Mishuko y mapa animado; una conversación por jefe): `/forever/bandas/` = selector de raids en grande y `/forever/bandas/<raid>/` = sus jefes (`BandasForever.astro`) y una página por jefe `/forever/bandas/<id>/` (`JefeForever.astro`, `src/pages/forever/bandas/[jefe].astro`), datos en `forever-jefes.json` (campos en su `_ayuda`; lo que falta sale de `plantilla`, en gris), mapa animado en `MapaJefe.astro` (`mapa.momentos`), lógica en `src/lib/jefes-forever.ts`, estilos «JEFES DE BANDA» en `forever.css`, imágenes en `public/jefes/<id>{,-mini,-cara}.webp`. Botones de jefe: `node scripts/botones-jefes.mjs [id]` (color y encuadre en `forever-jefes-botones.json`; un jefe nuevo necesita su línea ahí). `listo: false` = noindex y fuera del sitemap; ponerlo a `true` al terminar el jefe. El contenido lo dicta Mishuko jefe a jefe; tono discreto (nada de «el truco de Mishuko»). Macros solo si el jefe las necesita. No cambiar el `id` de un jefe ya publicado. Botín de la cabecera: sale solo del BiS de raid (primera pieza = «BiS», entre las opciones = «mejora mayor»), según el `origen` en `forever-bis-raid.json`; `situacional` y `menor` para excepciones, solo si Mishuko lo pide.
  - **Editor local** (`scripts/editor-local/`, solo `npm run dev`, nunca en la web): botones abajo a la izquierda «Editar texto» / «Color de bloque» / «Objetos BiS» (solo en `/forever/bis/`: pulsar ranura → elegir del catálogo o pegar ID/enlace de Wowhead Forever) / «Publicar» (build + commit de los archivos del editor + `publicar.bat`; sus commits «Editor local: …» no llevan entrada en `CHANGELOG.md`). Escribe en los JSON/`.md` de Forever y en `forever-colores.json` (→ `ColoresForever.astro`). Color de palabra: `[c=ambar]texto[/c]`; enlace: `[texto](url)` (URL suelta = clicable). Cambios en `integration.mjs`/`cliente.js` piden reiniciar `npm run dev`.
- Datos de cada versión (nombre, enlace, logo, etiqueta, `disponible`) en `src/lib/realms.ts`; selector superior en `RealmSwitch.astro`.
- Logos oficiales de Midnight y Forever (Blizzard Press Center, blizzard.gamespress.com) reducidos a WebP en `public/brand/realms/`. Colores de versión: `--realm-midnight` violeta, `--realm-forever` turquesa (`tokens.css`).
- Forever ya es `disponible: true` (desde 2026-11-13). `estado` en `realms.ts` = texto de la tarjeta de portada; actualizarlo al completar pestañas (hoy: General, Talentos, Rotación y Mascotas).
- Tema por versión: `MainLayout` pone `<html data-realm="portada|midnight|forever">`; el tema Forever solo redefine variables en `tokens.css` (`:root[data-realm="forever"]`).
- Analytics (GA4 G-EJY55YHE6Q): `page_view` con ruta limpia `/<versión>/<pestaña>` (`/midnight/bis`, `/forever/mecanicas`, `/`) y `content_group` = versión; igual que antes de tener una página por pestaña. Esa ruta se fija con `gtag('set')` para que todos los eventos la compartan; se conservan las `utm_*` de la URL, y el navegador de la app de TikTok sin etiqueta recibe `utm_source=tiktok&utm_campaign=navegador-app`. Enlace corto de la bio: `public/tiktok/index.html` (`/tiktok`). Al crear una página nueva pasar `realm` y `defaultTab` (= su pestaña) a `MainLayout`.

## Ahorro de uso (desde 2026-11-14, pedido por Mishuko)
- **Revisa Mishuko, no Claude**: nada de capturas ni navegador para comprobar cómo se ve. Claude solo mira errores de consola o el HTML si hace falta (texto, no imágenes).
- **Push y deploy los hace Mishuko** con doble clic en `publicar.bat` (push + IndexNow). Claude deja el commit hecho y no espera al deploy ni revisa la web publicada (Mishuko mira el tic verde en GitHub → Actions).
- Una sesión por tarea; todos los cambios en un solo mensaje; muestras/capturas solo si las pide.

## Flujo obligatorio antes de publicar (push)
1. `npm run build` sin errores.
2. Levantar la web en local (`npx astro preview --port 4321`, en segundo plano) y mirar solo que no haya errores nuevos de consola (sin capturas; ignorar el CORS de Wowhead).
3. Dar al usuario el enlace **http://localhost:<puerto>/<versión>/<pestaña>/** (usar el puerto que imprime astro; si 4321 está ocupado usa 4322…) para que la revise él mismo.
4. Con su visto bueno: commit (con su entrada en `CHANGELOG.md`). El push lo hace Mishuko con `publicar.bat`, salvo que pida que lo haga Claude.

## Lista de cambios (changelog) — en cada actualización de contenido
- Añadir **al principio** de `src/content/data/changelog.json` una entrada por cambio visible:
  `{ "fecha": "AAAA-MM-DD", "pestana": "<data-tab>", "texto": "Actualización de", "enlace": "Nombre visible" }`
  → se pinta como «14 Oct. 2026: Actualización de [Nombre visible](#pestana)».
- Cambios del BiS: siempre **«Cambios en el [BiS de raid]»** (o «BiS pre-raid»), sin detallar las piezas (Mishuko, 22-12-2026).
- Lenguaje para el visitante (qué cambia para él), **nunca** cambios técnicos (refactors, CSS, arreglos de código) ni estéticos (imágenes, botones, colores; Mishuko, 24-12-2026): esos no llevan entrada.
- La cabecera muestra las 2 más recientes (`CHANGELOG_VISIBLE` en `Header.astro`); el resto queda como historial.
- De aquí salen automáticamente: "Última revisión" de cada sección (última entrada de su pestaña) y la fecha del footer (última entrada global). No editar esas fechas a mano.
- Entradas de Forever llevan `"version": "forever"` (sin `version` = Midnight); cada cabecera solo muestra las suyas.
- El build valida fecha real, pestaña existente en su versión (`src/lib/tabs.ts`) y campos no vacíos.
- Proponer el texto de la entrada al usuario junto con el enlace local, antes del push.

## Dónde está cada cosa
| Quiero cambiar… | Archivo |
|---|---|
| Cabecera, aviso de parche (`PARCHE`) | `src/components/Header.astro` |
| Lista de cambios, fechas de revisión y del footer | `src/content/data/changelog.json` (lógica en `src/lib/changelog.ts`) |
| Pestañas (`TABS_MIDNIGHT`, `TABS_FOREVER`) | `src/lib/tabs.ts` (las pinta `TabBar.astro`: barra superior en escritorio y menú inferior en móvil ≤900 px, iconos del juego en `ICONO`) |
| Qué sección pinta cada página de Midnight, footer | `src/components/guide/GuideContent.astro` |
| Títulos, descripciones, H1, JSON-LD, imagen para redes | `src/lib/seo.ts` |
| `<head>`, robots, Analytics (GA4) | `src/layouts/MainLayout.astro` |
| Pestaña X | `src/components/Seccion<X>.astro` (`<div id="tab-<id>" class="tab-panel">`) |
| Builds de talentos (strings, notas) | `src/content/builds/*.md` → HTML en `SeccionTalentos.astro` y repintado en JS (`renderBuilds`, añade enlaces de Wowhead): mismo marcado en ambos |
| Opener / rotación (un `.md` por build) | `src/content/opener/*.md`, `src/content/rotacion/*.md` → `PanelesHeroe.astro` + `Bloques.astro`. Intro y textos fijos de la pestaña en `SeccionOpener/Rotacion.astro` |
| Catálogo de hechizos (icono, clase sp/pr/bf, tipo, tooltip) | `src/content/data/spells.json` (helpers en `src/lib/spells.ts`) |
| Jefes de raid | `src/content/Bosses/*.md` (sección **oculta**: comentada en `SeccionTalentos.astro`) |
| BiS y consumibles | **HTML a mano** en `SeccionBiS.astro` (1700 líneas, estilos propios dentro). `bis.json` NO se usa (datos viejos) |
| Esquemas de contenido (zod) | `src/content.config.ts` |

Pestañas Forever: mecanicas, talentos, estadisticas, rotacion, bis, bandas, consumibles, mascotas, macros, leveling.
Pestañas válidas Midnight (`data-tab`): mecanicas, talentos, estadisticas, rotacion, opener (oculta, va con rotacion), bis, mascotas, macros, simulacion, coaching, errores.
**Oculta a propósito (sin botón):** `errores` — reservada a quien compra el coaching. Los exámenes ST/AoE se eliminaron (2026-11-13). No añadirles botón. Ojo: hoy tampoco abren con `#enlace` (showTab solo acepta pestañas con botón).

## Formato de Rotación y Opener
Cada `.md` = un botón del selector: `id`, `orden`, `boton`, `heroe` (pack-leader | dark-ranger), `oculto` (true = muestra "en desarrollo") y `bloques`, en orden:
`caja` (info|warn|tip|crit + titulo + texto) · `columnas` (titulo, color, pasos[{icono?, texto}]) · `cadena` (pasos del opener con tono sp|pr|bf|gold y nota) · `pasos` (titulo + lista[{icono?, pre?, texto}]) · `filas` (+ compacto) · `subtitulo` · `separador`. Esquema zod en `src/content.config.ts`.
Mini-formato de texto (`src/lib/markup.ts`): `[[Hechizo]]` (tooltip/clase del catálogo; en Forever lleva icono pequeño), `{{Hechizo}}` / `{{Hechizo>Texto}}` (icono grande con nombre debajo, tooltip propio), `[[Hechizo|tooltip propio]]`, `[[Hechizo|tooltip|tipo|clase]]`, `[[Hechizo>Texto]]`, `**negrita**`, `*cursiva*`, `!!alerta roja!!`. `icono` = nombre de icono Wowhead (`ability_hunter_barbedshot`) o URL; si falta se usa el del primer `[[hechizo]]`. Todo `[[hechizo]]` debe existir en `spells.json` (lo valida el build).

## JavaScript (`public/scripts/bm-guide.js`, ~1090 líneas, sin bundler)
Script clásico global (funciones llamadas desde `onclick` en el HTML). Secciones, buscar con `grep -n "// ───"`:
TABS (`showTab`, `syncTabFromHash`) · TOGGLE (`setPanel` para Rotación/Opener, `setBuild` para Talentos) · TOOLTIP · BIS TRACKER (`bisCheck`, `BIS_TOTAL`) · TALENT COPY · BOSS DATA (`SPELL_REGISTRY`, `autoLink`) · BUILDS RENDERER · BOSS PANEL · REPORT MODAL (webhook Discord).
- Datos de Astro llegan vía `window.BM_BUILDS_DATA` / `window.BM_BOSS_DATA` (inyectados en `src/components/guide/PaginaMidnight.astro`).
- Si un elemento puede no existir (secciones ocultas), proteger con `if (el)`: un error corta el resto del script.
- Navegación: cada pestaña es una página; los enlaces internos a otra pestaña van a su ruta (`href="/forever/mascotas/"`, ver `tabPath`). Un `#<tab>` sigue funcionando (redirige a su página), pero mejor la ruta real.
- La página trae `<html data-default-tab="<tab>">`: sin `#`, `bm-guide.js` muestra esa pestaña. Sin JS, `marca.css` muestra el primer panel (`html:not(.js-tabs)`).

## Estilos (marca Mishuko)
Orden de carga en `MainLayout.astro`: `tokens.css` → `bm-guide.css` (heredado) → `marca.css` (manda).
- `src/styles/tokens.css`: **única fuente** de colores, fuentes, esquinas cortadas (`--clip-card`, `--clip-btn`) y movimiento. Marca `--brand` #c4d70b (verde del logo), `--pl` ámbar (Pack Leader), `--dr` violeta (Dark Ranger). Los nombres antiguos (`--accent`, `--orange`…) son alias.
- Partículas de fondo (brasas) en todas las páginas: `src/components/Particulas.astro` (lo incluye `MainLayout`); colores por versión en el bloque "PARTÍCULAS" de `marca.css`.
- `src/styles/marca.css`: cabecera (`.mk-header`), pestañas (`.mk-tabs`/`.mk-tab`), títulos, cajas, tarjetas, listas, selectores, hechizos, tooltip, footer, animaciones y móvil. Estilos nuevos van aquí.
- Móvil: bloques «MENÚ MÓVIL», «CABECERA COMPACTA» y «LECTURA EN MÓVIL» al final de `marca.css` (mínimos: texto 16 px, secundario 14,5 px, etiquetas 12,5 px, botones ≥44 px). Clase nueva con texto pequeño → añadirla allí.
- `src/styles/bm-guide.css` (~2.2k líneas): estilos heredados por sección; localizar con `grep -n "/\* ───"` y leer solo ese rango. No añadir colores fijos: usar variables.
- Nunca colores hex sueltos ni emojis en títulos (`.box-title`, `.card-header`, `.col-header`): las cajas ya llevan icono por tipo (`box-info|warn|tip|crit`).
- Logo y derivados en `public/brand/` (favicon, apple-touch, `og-image.png` 1200×630 para Discord/redes).
- Respetar `prefers-reduced-motion` (ya resuelto en tokens.css).

## Reglas para ahorrar contexto
- **No leer enteros** `SeccionBiS.astro`, `SeccionSimulacion.astro`, `bm-guide.css`, `marca.css`, `bm-guide.js`: usar `grep -n` y leer con offset/limit.
- Ignorar: `node_modules/`, `dist/`, `.astro/`, `backups/`, `logs/`, `proyecto_completo.txt`, `package-lock.json`, `talent_strings.json`.
- Para cambiar contenido (textos, builds, opener, rotación) editar el `.md`/`.json`, no los componentes.

## Gotchas
- "Última revisión" (BiS, Talentos) sale del changelog (`src/lib/sectionDates.ts`); solo si la pestaña no tiene entradas usa el último commit (por eso `fetch-depth: 0` en el workflow).
- Archivos con CRLF (Windows); el validador lo acepta. Habilidades en openers/rotaciones deben existir en `spells.json` o el build falla.
- Tooltips de Wowhead (`power.js`) no cargan en localhost (CORS); en producción sí.
- Imágenes remotas permitidas: `wow.zamimg.com`, `assets.rpglogs.com` (`astro.config.mjs`).
