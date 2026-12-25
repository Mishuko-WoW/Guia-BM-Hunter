# Pendientes y mejoras — guiahunterbm.com y TikTok

Lista viva de lo que queda por hacer. **Leer al empezar cada sesión.** Marcar `[x]` al terminar (con fecha) y mover a «Hecho» abajo.
Origen: análisis del 18-11-2026 → `informes/analisis-2026-11-18.pdf` (datos en `informes/datos-2026-11-18/`).
Quién: **M** = Mishuko · **C** = Claude (web) · **X** = Codex (vídeos).

---

## 0. Revisión semanal — TODOS LOS MIÉRCOLES (desde 26-11-2026, pedido por Mishuko)

Los miércoles salen parches y hotfixes: se revisa **toda la web, las dos versiones** (Midnight y Forever), para que nunca se quede atrás de otras guías.
- Pestañas: BiS y consumibles, General, Talentos, Estadísticas, Rotación y Opener, Mascotas, Macros (y Leveling en Forever).
- Fuentes: hotfixes y notas de parche de Blizzard, Wowhead, Icy Veins, Method, Archon/Warcraft Logs (Midnight); wowforeverbislist, mythicsim, foreverwow.gg, conquestcapped y el `vigilante.log` del vigilante diario (Forever).
- BiS: cambiar solo si la mayoría de guías apunta claramente a otro objeto.
- Lo hace la tarea programada «Revisión semanal de la guía» (miércoles 10:00): aplica los cambios en local, hace el build y deja el resumen y las entradas de `changelog.json` propuestas. **Sin commit**: Mishuko revisa en local y da el visto bueno.
- [x] 2026-11-26 · Primera revisión: cinturón pre-raid de Forever y hotfix de halcones (25-11). Midnight sin cambios.
- Talentos de Forever: mirar a mano (navegador) la build de Wowhead; el vigilante diario no puede leerla (403) y sí vigila MythicSim torreta, TimeSaver, Forever Guide Hub, ConquestCapped, Icy Veins y Method.
- En cada revisión: `node scripts/gen-forever-bis-sims.mjs` (BiS pre-raid simulado) y `node scripts/gen-forever-mascotas.mjs` (Petopia); si cambia un hotfix del Cazador, el blue post (`parche` de `forever-general.json`).
- [x] 2026-12-06 · Nerfeo del 4-12 (blue post), BiS simulado con selectores, Stats, Lluvia y mascotas.
- [x] 2026-12-09 · Hotfix del 8-12 (mascotas −20 % de daño, golpe del cazador, +25 % de vida; arreglo de halcones): blue post.
- [ ] **BiS tras el hotfix del 8-12**: en cuanto las simulaciones públicas pasen del 5-12, `node scripts/gen-forever-bis-sims.mjs` y revisar `golpeNota` de `forever-bis.json` (la mascota ya usa tu golpe a distancia: el último 1 % puede valer más).

## 1. Urgente (esta semana, mientras dura el tirón de Forever)

- [x] 2026-11-26 · **Sesiones «(sin definir)»**: de 62 (18-20 nov) a 9 en toda la semana del 19 al 25. El arreglo de `DOMContentLoaded` funcionó.
- [x] Títulos de General y Talentos de Forever y Ta'shkal al principio de la descripción de Mascotas (26-11; la FAQ ya tenía su pregunta). Medir su CTR el 2-12.
- [ ] **Resto de propuestas del análisis del 26-11** (`informes/analisis-2026-11-26.md`, decide M): RestedXP en Mascotas, cosas para que vuelvan los usuarios (84 % nuevos), mensaje de Ko-fi más personal.

## 2. Mejoras de la web (código, C)

- [ ] **Mazmorras de nivel 60 de Forever** (página oculta `/forever/mazmorras/`, empezada el 20-11): Stratholme hecha (M revisa estrategias, duración y posición de los jefes en el mapa). Faltan: Scholomance, La Masacre, Profundidades de Roca Negra y Cumbre de Roca Negra. Decidir si se publica.
- [ ] **Midnight con el diseño de Forever** (C, pedido por Mishuko el 20-11): cada pestaña a JSON + componente con clases `lv-*`/`gn-*` (como `guide/GeneralMidnight.astro`). Hechas: General, Mascotas, Macros, BiS (Stats se queda con su diseño de antes, decisión de Mishuko 20-11). Faltan: Talentos, Rotación/Opener, Simulación y Coaching. Mishuko revisa en local antes de publicar.
- [ ] **Propuestas de la auditoría SEO del 20-11** (C, decide M): ver detalle en CHANGELOG.md (2026-11-20).
  - Portada: título de 64 caracteres y descripción de 192 (Google corta hacia 60/155). Tras medir el 2-12, pasar a «Guía Hunter BM Forever y Midnight: Cazador de Bestias» (53) y una descripción ≤155.
  - «Cazador de Bestias» no cabe en el título sin perder lo concreto en Talentos, Stats, BiS, Macros y Simulación de Midnight ni en Talentos, Stats, Rotación y Macros de Forever (Talentos de Forever saca un 10 % así). Se deja; revisar el CTR de cada una el 2-12.
  - Coaching (las dos versiones) sin «En resumen» ni preguntas frecuentes: es página de venta; añadirlas solo si Mishuko quiere (precio, cómo se reserva, qué incluye).
  - Simulación de Midnight lleva el único `<main>` de la web y solo envuelve su panel: mejor un `<main>` en `MainLayout` para todas las páginas y quitar ese.
- [ ] ⏸ *De momento no (Mishuko, 18-11)* · **Ampliar Mascotas** (2-4 h): mejor mascota para PvE, bestias raras por zona, tiempos de reaparición (lo preguntan en los comentarios de TikTok).

- [x] 2026-12-22 · **BiS de Forever: la de raid** (hecha el 13-12, revisada el 22-12) (raids el 9-12-2026: Cavernas del Túmulo, Cima Hyjal, Guarida de Onyxia) cuando abran las raids (M, con el editor local, botón «Objetos BiS»). Ya en Google (sin `noindex`, 18-11). Pedir indexación de `/forever/bis/` en Search Console tras publicar.
- [ ] **Bandas jefe a jefe (Forever)**: Mishuko explica cada jefe y se rellena su ficha en `forever-jefes.json` (empezando por Aullido Gélido); al acabarla, `listo: true`. Terminados los 8 primeros (23-12); solo queda Umbrinoth, en construcción. Estado y pasos en `docs/jefes-de-banda.md`.
- [ ] **Cima Hyjal jefe a jefe (Forever)**: 13 fichas (C las rellena, M las revisa una a una). Estado en `docs/jefes-de-banda.md`. Abierta desde el 25-12. Al acabar cada jefe, `listo: true`; al acabar todos, quitar `pronto` de la raid, entrada en `changelog.json` y descripción de Bandas en `seo.ts`.
- [x] 2026-12-24 · **Avisos en los vídeos de jefes**: Aullido Gélido y Anciano Garranudo se quedan con esas kills y señalan el error con edición; Amethrax lleva el consejo de Fingir muerte; Khalith, el de Aspecto salvaje, y el Pozo, el del halcón (`scripts/videos-jefes/avisos.py`, textos y segundos en `AVISOS`; `tanda.py` los mete solo). Vídeos finales montados.
- [ ] **Revisar las fichas sin kill** (abiertas el 25-12, con `listo: false`): Umbrinoth, Ventoleve, Consejo, Nythus, El Rey Salvaje y Onyxia. Con su visto bueno, `listo: true`.
- [ ] **Vídeos de jefes que faltan**: Onyxia, Umbrinoth, Rastreador Ventoleve, Consejo de las Espinas, Nythus y El Rey Salvaje, cuando haya kills. Los otros 16 están montados en `D:\Grabaciones\YouTube Jefes`, sin subir. Si Mishuko cambia una ficha de Hyjal, rehacer el final de su vídeo.
- [ ] **Pantalla final de YouTube en los vídeos de Hyjal** (al subirlos): vídeo del siguiente jefe y botón de suscribirse en los dos huecos de la outro; en el último jefe de cada raid, la lista de reproducción de la otra raid.
- [ ] **Guías cortas de cada jefe para TikTok y Shorts** (idea de Mishuko, 24-12): qué hacer como Hunter BM, con trozos del combate y consejos de la ficha; la web, solo al final. **Barrow, programado el 25-12**: TikTok 3-8 del 25 al 27-12 y YouTube Shorts 1-8 del 25 al 28-12 (fecha y música de cada uno en su `descripcion.txt`, `Proyecto TikTok/editados/2026-12-24_guia-barrow-N`; los Shorts 1 y 2 llevan música de WoW distinta de la de TikTok). **Hyjal 1-9 montados sin programar** (`2026-12-25_guia-hyjal-N`), con errores de wipes, portada y descripción. Falta: que Mishuko revise los de Hyjal, fijar los comentarios cuando los de Barrow sean públicos, y los jefes sin kill (Umbrinoth, Ventoleve, Consejo de las Espinas, Nythus y El Rey Salvaje). Cómo se hacen: `herramientas/motion/guia-util.js` (`arma`), `guias.py` y `portadas_guias.py hyjal`.
- [ ] **Bandas**: confirmar en el juego los nombres en español (Ravus y Darlissa, Del’lynar, Sonya, Umbrinoth) (la ruta sale del id y no cambia); cambiar fotos por capturas propias.
- [ ] **Consumibles (Forever)**:  probar en el juego si el Pergamino de Agilidad se suma al elixir de agilidad (no sale en las reglas de Forever; si suma, añadirlo a la pestaña). Revisar `forever-consumibles.json` en la revisión semanal y añadir el Frasco de agresividad natural cuando haya receta. BiS ya está alineada con Consumibles (9-12): el Pergamino de Agilidad IV se quitó de BiS hasta comprobar si se suma.
- [ ] **BiS de Forever: imagen central** (M pasa la imagen de los Hunters; C la pone en `imagen` de `forever-bis-equipo.json`). Hoy: emblema provisional.

## 2b. Vigilancia de cambios de Forever (desde 21-11-2026)

- El vigilante diario mira solo Forever; Midnight se revisa en la revisión semanal de los miércoles (sección 0, desde 26-11). Los hotfixes atrasados del 10-11 no se ponen.
- Aviso diario a Discord a las 3:15: `Desktop\Proyecto Guia BM\icy_veins.py` (tarea «Icy Veins Monitor»). Mira los hotfixes de Forever de Blizzard, y BiS pre-raid y talentos de wowforeverbislist, mythicsim, conquestcapped y foreverwow.gg. Registro en `vigilante.log`; prueba sin enviar: `python icy_veins.py --prueba`.
- Regla para el BiS: cambiar solo si la mayoría de guías apunta claramente a otro objeto; si no se ponen de acuerdo, se deja.
- [x] 2026-12-06 · Hombros de reputación: resuelto con el selector «Exaltado con» del BiS simulado.

## 3. SEO fuera de la web (M)

- [ ] ⏰ *Recordárselo a Mishuko más adelante (18-11)* · **Primeros enlaces externos** (2-3 h repartidas): perfil de TikTok/YouTube/Twitch, Discord de hermandades, Reddit en español, comentarios útiles en Wowhead, página del add-on. Hoy hay **0 enlaces externos**; es lo que falta para pasar del puesto 6-7 al top 3.

## 4. Cómo hacer los vídeos de TikTok (para Codex y Mishuko)

Aprobado por Mishuko el 18-11 y avisado a Codex en `EQUIPO.md`. Datos de TikTok Studio a 18-11-2026 (detalle en `informes/datos-2026-11-18/tiktok.json`).

**La fórmula que funciona** (Bramido: 48.070 vistas, 1.421 guardados, 917 compartidos, 159 seguidores):
1. **Pregunta-problema en el primer segundo** («¿Tu pet solo tiene Bramido?»). En todos los vídeos la mayoría se va en el segundo 1: la primera imagen y la primera frase lo deciden todo.
2. **Un solo truco o una sola idea** por vídeo.
3. **Entre 40 y 50 s.** Los vídeos cortos de Midnight (14-33 s) se veían enteros un 24-42 %; los de Forever de 2-3 min, solo un 3-5 %.
4. **Cerrar con algo que dé ganas de guardar** («guárdalo para cuando…»). Guardar es la mejor señal: Top 5 de mascotas, 1.142 guardados el primer día.
5. **Las listas «Top» funcionan** (Top 5 mascotas: 17.000 vistas en un día).

**Otras reglas:**
- **Los vídeos largos no se borran**: el 12-18 % de sus vistas llega por el buscador de TikTok (duran meses). De cada largo, sacar **3-4 cortos**.
- **No hacer vídeos que solo anuncian la web** («La guía… toda en una web»: 1.152 vistas, el peor). La web va al final de un vídeo útil: «la lista completa en mi web, enlace en la bio».
- **RestedXP en los vídeos de leveling**: «10 % de descuento en RestedXP, enlace en mi bio» (el vídeo del instructor y el oro tuvo 11.799 vistas).
- **Responder con vídeo a los comentarios**: casi todos son preguntas concretas (mejor mascota PvE, dónde está una bestia, reaparición de Diente Partido). Son guiones gratis.
- **Mascotas es el tema estrella** (los 2 vídeos más vistos y lo más usado de la web).
- **Palabras que busca la gente** (en TikTok y en Google): «hunter wow forever», «cazador wow forever», «talentos hunter wow forever», «mascotas wow forever». Usarlas en el texto del vídeo y en los rótulos.
- **Público**: hombres (83 %) de 25-44 años; España + Latinoamérica (los seguidores son más latinoamericanos: España solo el 19 %). Español neutro.
- **Horario**: las publicaciones de las 17:00 y las 20:00 funcionan; no hay datos para afinar más.
- **Frecuencia**: un vídeo al día mientras dure el tirón de Forever (semanas, no meses).

## 5. Revisar más adelante

- [ ] Repetir el análisis hacia el **2-12-2026** (dos semanas) para medir: tráfico de TikTok con la etiqueta, clics de RestedXP por `lugar`, Ko-fi tras los cambios, posición en Google. Intermedio del 20-11 hecho: `informes/analisis-2026-11-20.md`. El 2-12, comparar también el CTR de Mascotas con el título nuevo (18-19-11: 6,7 % con +37 % de impresiones) y Talentos (−27 % de impresiones, misma posición).
- [ ] `tiktok_click` (botón del footer) y `utm_campaign=navegador-app`: 0 del 18 al 20-11. Si el 2-12 siguen a 0, revisar si funcionan. La etiqueta `bio` sí funciona (15 sesiones, 2 min 37 s de media).
- [ ] Core Web Vitals: hoy «sin datos suficientes»; mirar cuando haya más tráfico.
- [ ] Robots en GA4 (≈40 usuarios de China y ≈30 de EE. UU./Reino Unido sin interacción): no hace falta filtrar por ahora.

---

## Hecho

- [x] 2026-11-21 · Forever: talentos de Puntería como las guías (3/3 Picaduras mejoradas, 2/5 Disparo Arcano mejorado) y BiS pre-raid con Sortija de Don Julio y Corazón de Vermisthalak (golpe pre-raid: 10 %). Vigilante diario arreglado.

- [x] 2026-11-20 · RestedXP en cada tramo de Leveling de Forever (`lugar` leveling-tramo) y «10 % de descuento» en el banner. Medir clics por `lugar` el 2-12.
- [x] 2026-11-20 · Títulos y descripciones de Leveling («1-60 rápido: ruta y talentos») y Stats («golpe al 8 %») de Forever. Medir su CTR el 2-12.
- [x] 2026-11-20 · GA4: `afiliado_click` marcado como evento clave (3 clics del 18 al 20-11, todos desde `cabecera-forever`).
- [x] 2026-11-20 · Análisis intermedio (`informes/analisis-2026-11-20.md`, datos en `informes/datos-2026-11-20/`).
- [x] 2026-11-20 · Comprobado en GA4 que el tiempo por página ya da valores reales (Mascotas: 1 min 19 s; antes 5 s).
- [x] 2026-11-20 · Search Console: ya indexadas `/forever/bis/`, `/midnight/estadisticas/`, `/midnight/macros/`, `/midnight/simulacion/` y `/midnight/coaching/` (no hace falta mirar el 25-11).

- [x] 2026-11-20 · Auditoría SEO de las 19 páginas del sitemap: título de Mascotas de Forever con «Top 5» y «dónde domarlas» (medir CTR el 2-12, antes 3,7 %), títulos y descripciones recortados, «Sigue con la guía» en todas las pestañas (enlaces internos y entre versiones), resumen y preguntas en Simulación y Macros de Midnight, pregunta duplicada fuera en Stats de Forever, encabezados corregidos.
- [x] 2026-11-18 · Título y descripción de la portada en Google (`seo.ts`). Ver su CTR en la revisión del 2-12 (antes 3,1 %).
- [x] 2026-11-18 · «Apoya la guía» (Ko-fi) sin pop-ups: al copiar macro, en la 2.ª ficha de mascota y al final de Leveling; una vez por visita. Medir en GA4 `kofi_click` por `lugar` (apoyo-*) en la revisión del 2-12.
- [x] 2026-11-18 · Midnight: título de BiS y enlaces desde la portada a Talentos, Rotación y BiS de Midnight.
- [x] 2026-11-18 · GA4: tiempo por página arreglado con `gtag('set')` (comprobar en GA4 hacia el 20-11 que Páginas y pantallas ya da tiempos reales).
- [x] 2026-11-18 · GA4: detección del navegador de la app de TikTok (`utm_campaign=navegador-app`).
- [x] 2026-11-18 · RestedXP en Talentos de Forever (`lugar` talentos-banner / talentos-boton).
- [x] 2026-11-18 · Enlace corto `guiahunterbm.com/tiktok` (commit b25fb78) y GA4 conserva las `utm_*`; Mishuko lo pone en la bio de TikTok tras publicar.
- [x] 2026-11-18 · Search Console: revisadas una a una las 18 URL del sitemap. Ya estaban indexadas todas las de Forever y en Midnight `/`, `/midnight/`, talentos, bis, rotacion y mascotas (el informe de Páginas iba con retraso). Solicitada la indexación de las 4 que faltaban: `/midnight/estadisticas/`, `/midnight/macros/`, `/midnight/simulacion/`, `/midnight/coaching/`. Volver a mirar hacia el 25-11.
- [x] 2026-11-18 · GA4: la colección «Search Console» (Consultas y Tráfico de búsqueda orgánica) salió publicada sola al vincular; ya muestra datos.
- [x] 2026-11-18 · GA4: dimensiones de evento «Lugar del clic» (`lugar`) y «Tipo de afiliado» (`tipo`).
- [x] 2026-11-18 · GA4: `kofi_click` marcado como evento clave.
- [x] 2026-11-18 · GA4 vinculado con Search Console (`sc-domain:guiahunterbm.com` ↔ flujo «Guía Hunter BM»).
- [x] 2026-11-18 · Informe completo: `informes/analisis-2026-11-18.pdf`.
