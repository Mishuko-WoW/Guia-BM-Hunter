# Historial técnico — guiahunterbm.com

Registro **técnico** de lo que se ha hecho en la web (para quien la mantiene).
Es distinto de `src/content/data/changelog.json`, que es la lista de cambios para el visitante.

- Una entrada por día o por bloque de trabajo, la más reciente arriba.
- Formato: `## AAAA-MM-DD — título` + qué se hizo + archivos principales (+ commit si existe).
- Actualizar en cada cambio, antes del commit.

---

## 2026-12-27 — BiS de raid de Forever: cinco piezas de Tier 1

- `forever-bis-equipo.json` y `forever-bis-raid.json` según la simulación de torreta del 26-12: cabeza 280898, pecho 280896, manos 280893, cuello 279498. Las piezas anteriores pasan a primera alternativa. Anillos 278433 + 278426 (280212, alternativa: empatan). Por decisión de Mishuko, arma a distancia 278219 y Kyanon de Buriza-Do (278957) como primera alternativa: en WoWSims (BM Turret, 20-12) empatan, a unos 6 DPS del arco JcJ de rango 14.
- Alternativas nuevas: 18204, 278275 y 278945. Orígenes por jefe de 278308, 280893 y 280895 (salen en el botín de su ficha).
- Estadísticas releídas de Wowhead (Blizzard ha subido el nivel de objeto del Tier 1). Golpe del equipo: 8,1 % (Stats, preguntas frecuentes y resumen). MythicSim llega más alto por su arco (278666, 1,1 %). Abalorio 1: Runa del Capitán guardia (19120, 0,7 %), por decisión de Mishuko; es solo de la Horda, así que la Alianza lleva 22321 (7,4 %) y los textos lo explican. Quitado del BiS de raid el botón «Lista anterior de Wowhead».
- `BisForever.astro`: el crítico con decimales (1,5 %) no se mostraba; las piezas de Tier 1 pierden la etiqueta «Bestias».

## 2026-12-25 — Bandas abiertas: Cima Hyjal, Umbrinoth y Guarida de Onyxia

- Cima Hyjal sin `pronto` ni `sinKill`: los 13 jefes se abren también en la web publicada. Umbrinoth sin `enObras`. Los nueve de Hyjal que Mishuko ha revisado llevan `listo: true` (Google y sitemap); Ventoleve, Consejo, Nythus, El Rey Salvaje, Umbrinoth y Onyxia siguen con `listo: false` («Guía en preparación», noindex) hasta que los revise.
- Ficha nueva de Onyxia (`/forever/bandas/onyxia/`, raid `/forever/bandas/guarida-de-onyxia/`): textos, mapa animado de 4 momentos, macros, 8 hechizos en `spells.json` e imágenes `public/jefes/onyxia*`. Cooldowns contrastados con cuatro registros de Warcraft Logs. Sala: `cdn.raidplan.io/raid/wow.forever-onyxia/map/01.onyxia-ort-v167.jpg`.
- `forever-bis-raid.json`: el origen de las dos piezas de Onyxia lleva «· Onyxia» para que salgan en su botín.
- Sin vídeo, el hueco enseña «Vídeo próximamente». «1 jefe» en singular en el selector.

## 2026-12-25 — Cima Hyjal: revisión de Mishuko, efectos del mapa y salas de fondo

- Mapa de los jefes: campo `efecto` en las zonas (fuego, setas, agua hirviendo, agujero negro…), dibujado en un lienzo por `src/components/forever/efectos-mapa.js` (colores `--fx-*` en `tokens.css`, borde `.jf-zona--fx` en `forever.css`). Proyectiles nuevos: `orbe`, `estrella` y `llama`. Lista en `docs/jefes-de-banda.md`.
- Imágenes: fondo propio de la sala en diez jefes de Hyjal, sacado del explorador 3D de la raid y reescalado con IA (los sacados de los vídeos se descartaron por pixelados). Consejo, Nythus y El Rey Salvaje no están en el explorador y llevan el arte oficial. Además, `sube` en `forever-jefes-botones.json` para centrar la cara (Bandalar, Kathris, Gharalis) y figura propia para la cabecera si existe `figuras/<id>-cabecera.webp` (Batallón: Vaelorian y Astraea más grandes).
- Todas las fichas: fuera las menciones a Bramido; la dinamita pasa a ser la EZ-Thro 2 (18588, sin ingeniería). Garranudo: aviso de que con daño de sobra no hace falta guardar Fuego rápido. Kathris, sin apodo.
- Cambios de cada jefe de Hyjal pedidos por Mishuko (textos, mapas, macros y cooldowns contrastados con Warcraft Logs). Sin entrada en la lista de visitantes: la raid sigue cerrada.
- `/forever/bandas/` pasa a ser un selector con las tres raids en grande (`raid-<id>-grande.webp`, `.jf-raids--grande`); los jefes de Cavernas del Túmulo están ahora en `/forever/bandas/cavernas-del-tumulo/`. Las fichas de jefe no cambian de dirección.
- Fondos de las dos raids con el tratamiento `suave` (`botones-jefes.mjs`): menos brillo y color, desenfoque y sombra tras el jefe. Gharalis (lago) y Kathris (sala oscura), con vistas nuevas de su sala; Gharalis, más centrado en su tarjeta.
- Efectos nuevos del mapa con los colores comprobados en las kills (charcos de Gharalis y Kathris morados, miasma verde, hongos rojos) y también en los ocho jefes de Cavernas del Túmulo. `con` en una zona la pega a una ficha; quitar un cartel ya no reinicia el efecto.
- Bandas: fuera el recuadro «En resumen» (selector y portadas de raid); el texto sigue en `/llms.txt`.
- Mapas de Cavernas del Túmulo revisados por Mishuko: rayo de Garranudo azul y sin área, charcos del Pozo como líquido sin burbujas (`liquido`), orbe de Del'lynar morado, y espíritus de Sonya más pequeños con orbes oscuros (`sombra`).
- Batallón: cara y figura de Vaelorian rehechas en alta calidad. Sylvestris: Rebote y Disparo cargado son flechas (`flecha`, `flecha-cargada`) y la tarjeta de daño extra tiene su propio icono.
- Menú de jefes (`jf-rail`): nombre `corto` en una línea, número en la esquina y degradado solo detrás del texto.
- `sinKill` en Ventoleve, Consejo, Nythus y El Rey Salvaje: publicados salen en gris y sin enlace; en local, enteros.
- Textos: Sylvestris (aviso del pull, Aguijón y tarjeta de daño extra), Anara (tanques bajo el puente, unos 2 minutos), Minderel (marcos de jefe en vez de macros de objetivo; sin aturdir al oso) y Kathris (sin poción de frenesí).

## 2026-12-24 — Bandas: botones de jefe a juego con las miniaturas

- Botones de la portada de Bandas, tira de cada ficha y «Jefe anterior / Siguiente jefe»: sala del jefe de fondo con su color, jefe recortado con borde blanco y nombre en cursiva. Imágenes `public/jefes/<id>-{fondo,figura,boton}.webp`, generadas con `node scripts/botones-jefes.mjs [id]`; color y encuadre en `src/content/data/forever-jefes-botones.json`; `boton()` en `src/lib/jefes-forever.ts` (sustituye a `mini()`).
- Cabecera de cada ficha con el mismo estilo: `public/jefes/<id>-cabecera.webp` (mismo script), con el fondo algo desenfocado (`DESENFOQUE`, 4) y partículas nítidas en Sonya (`motas`). El botín lleva una sombra detrás para leerse sobre fondos claros.
- `scripts/miniaturas-youtube.mjs`: si existe `informes/miniaturas-jefes/fondos/<id>.jpg`, la miniatura lleva la sala del jefe en vez de los rayos. Cambiadas en YouTube las ocho de Cavernas del Túmulo y el banner del canal. La entrada y el final de esos vídeos siguen con el fondo antiguo (aceptado por Mishuko).

## 2026-12-24 — Anciano Garranudo: los cuatro tótems a la vez, y vídeos públicos

- `forever-jefes.json` y `spells.json` (`Totemic Resurgence`): al 30 % saca los cuatro tótems a la vez, no «los que falten» (corregido por Mishuko al revisar el vídeo corto).
- Los ocho vídeos de Cavernas del Túmulo ya son públicos en YouTube.

## 2026-12-24 — Vídeos de Cavernas del Túmulo en sus fichas y pantalla final de YouTube

- `forever-jefes.json`: campo `video` en los siete jefes que faltaban (Aullido Gélido a Del'lynar).
- Pantalla final puesta en YouTube Studio en los siete: el vídeo del siguiente jefe tapa el recuadro de la outro (x 1093-1840, y 287-708 en 1920×1080).
- `entrada_final.py`: la outro deja dos huecos vacíos, sin marco ni miniatura: vídeo sugerido en x 1110-1830, y 175-580; botón de suscribirse (YouTube lo pinta fijo a 300 px) en x 1110-1410, y 605-905. En el último jefe de una raid pone «Sigue con la otra raid», para enlazar su lista. `tanda.py` ya no usa la miniatura del siguiente.

## 2026-12-24 — Vídeos de jefes: avisos dentro del combate

- `scripts/videos-jefes/avisos.py`: tarjetas en español e inglés con flecha, aro o caja que señalan un error y cómo hacerlo bien; sigue a la mascota por su color. Textos y segundos en `AVISOS`. `tanda.py` los genera y `montar.py` los pone encima. Hechos en Aullido Gélido, Anciano Garranudo, Amethrax (Fingir muerte antes del puñetazo), Khalith (Aspecto salvaje) y Pozo de las Penas (mejor halcón que salvaje).
- Pozo de las Penas: la ficha dice que se lleve Aspecto del halcón. Comprobado en el registro de combate de la kill del 19-12: 68 % Escarcha, 29 % físico, 3 % Sombras y nada de Naturaleza (Khalith: 63 % Naturaleza).
- Vídeos de Cavernas del Túmulo listos en `D:/Grabaciones/YouTube Jefes/LISTOS PARA SUBIR - Barrow Deeps`, numerados. `tanda.py` sigue guardando en la carpeta de arriba: si se rehace uno, hay que moverlo.

## 2026-12-24 — Vídeos de jefes: final nuevo, música del juego y montaje en tanda

- Final (`scripts/videos-jefes/entrada_final.py`): la ficha baja a página completa sin zooms (menú, carrusel y portada → mapa → tarjetas → cooldowns → qué llevar) y debajo va el recorrido de la raid, con sello «HECHO» en el jefe del vídeo y el siguiente latiendo.
- `grabar_ficha.mjs`: captura a escala 2 por trozos, guarda la posición de cada zona y admite el puerto como último dato.
- `grabar_ficha.mjs` cierra Edge al acabar (se quedaba abierto y oculto en cada grabación).
- `musica_juego.py`: saca temas de la banda sonora del WoW instalado (solo lectura). `tanda.py`: monta varios jefes seguidos con sus temas encadenados (qué canción lleva cada uno está ahí).

## 2026-12-24 — Cima Hyjal cerrada en la web publicada

- `jefes-forever.ts`: con `CI` (GitHub Actions), las raids con `pronto` se quedan sin jefes: tarjeta «Próximamente», sin enlace y sin generar sus páginas. En local se ven enteras para revisarlas. Para abrirla, quitar `pronto` en `forever-jefes.json`.
- Entrada en `changelog.json` por las macros de Amethrax. En `PENDIENTES.md`: repetir los vídeos de Aullido Gélido y Garranudo.

## 2026-12-24 — Macros en más jefes y Fuego rápido en Gharalis (dictado por Mishuko)

- Macros nuevas en `forever-jefes.json`: Amethrax y Anciano de la Descomposición (mascota en pasivo y al ataque), Batallón (mascota al ataque), Bandalar y Kathris (halcón y Aguijón de serpiente al foco) y Sylvestris (mascota al ataque y Aguijón con Alt para el foco).
- Gharalis: Fuego rápido se guarda para Kathris nada más salir (antes, para cuando Gharalis se levanta); también en su mapa. Fuera de «Errores» lo de gastarlo en el pull.

## 2026-12-23 — Cima Hyjal: página de la raid y sus 13 jefes (Forever)

- Portada propia de cada raid con jefes: `/forever/bandas/cima-hyjal/` (`raidPath` y `RAIDS_CON_PAGINA` en `jefes-forever.ts`, `raidMeta` en `seo.ts`, prop `raid` en `PaginaForever`, `GuideForever` y `BandasForever`). Los botones de raid enlazan entre ellas. Con `pronto: true` lleva noindex y no entra en el sitemap (`astro.config.mjs`).
- Jefes agrupados por ala (`ala` en cada jefe). Las 13 fichas, con `listo: false` hasta que Mishuko las revise.
- Imágenes de los 13 con `scripts/imagenes-hyjal.mjs` (figura sobre capturas oficiales de Blizzard teñidas por ala).
- Kathris pasa a «Kathris el Embrujado» (nombre del logro 62034), también en el origen de su pieza del BiS.
- `forever-jefes.json` normalizado (`45.0` → `45`) para poder editarlo con scripts.
- Bandalar relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, 5 habilidades en `spells.json`, 4 iconos HD y mapa animado de 4 momentos con la sala real. Iconos de mapa con id `arbol…` más pequeños (`forever.css`). Manteo de la espina negra (278215): origen Bandalar. Arbolitos según Mishuko: Multidisparo, Trampa explosiva a sus pies, Fingir muerte si hay agro y Lluvia si aguantan; sin trampa si el grupo pega mucho.
- Anciano de la Descomposición relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, 5 habilidades en `spells.json`, 6 iconos HD y mapa animado de 4 momentos con la sala real (112 metros de ancho el 5:4).
- Batallón Tiempo Perdido relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, 11 habilidades en `spells.json`, 11 iconos HD, caras de los tres comandantes (`vaelorian-cara`, `basaltus-cara`, `astraea-cara`) y mapa animado de 4 momentos con la sala real (125 metros de ancho el 5:4). `MapaJefe`: tercer jefe y siguientes (`mas`), jefes que entran y salen (`fuera`), barras de vida para los que haya (`vidasDerecha`), proyectiles `roca` y `vil` e iconos `tropa…`. Cinturón de marchas infinitas (278256) y Capa de comandante fantasma (278259): origen Batallón Tiempo Perdido.
- Sylvestris Cantocaso relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, 7 habilidades en `spells.json`, iconos HD y mapa animado de 4 momentos con la sala real (56 metros de ancho el 5:4). `MapaJefe`: `vidaUnica` (dos jefes con una sola barra). Skywarden Pendant (278298) y Kindred Bands (278499): origen Sylvestris Cantocaso.
- Viejo Acechapenumbras relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, dos macros de mascota, 7 hechizos en `spells.json` (6 del jefe y Rastrear elementales), 5 iconos HD y mapa animado de 4 momentos con la sala real (125 metros de ancho el 5:4).
- Gharalis el Abisal relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, una macro de mascota, 5 habilidades en `spells.json`, iconos HD y mapa animado de 4 momentos con la sala real (131 metros de ancho el 5:4). `MapaJefe`: zonas en anillo (`anillo`, para el agua que rodea la plataforma) y tipo `flema` (violeta) en zonas y proyectiles.
- Kathris el Embrujado relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, tres macros de mascota, 9 habilidades en `spells.json`, 6 iconos HD y mapa animado de 4 momentos con la sala real (las dos imágenes de RaidPlan unidas; unos 84 metros de ancho el 5:4, escala sacada de las distancias de las guías).
- Anara Viento Gélido relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, las dos macros de mascota, 9 habilidades en `spells.json`, 6 iconos HD y mapa animado de 4 momentos con la sala real (106 metros de ancho el 5:4).
- Anciano Minderel relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, cuatro macros, 11 hechizos en `spells.json` (10 del jefe y Disparo de distracción), 9 iconos HD, caras de Sylandris, Aelandra y Ala'ro y mapa animado de 4 momentos con la sala real (100 metros de ancho el 5:4). `MapaJefe`: cada paso enseña solo las barras de vida que nombra, `vidasAbajo` y `aliado` (barra verde).
- Rastreador Ventoleve relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, sin macros (su enfurecimiento no es un frenesí y Disparo tranquilizante no lo quita), 8 habilidades en `spells.json`, 9 iconos HD y mapa animado de 4 momentos con la sala real (81 metros de ancho el 5:4). `MapaJefe`: `viento` (rayas paralelas hacia un lado, en grados). Ataduras de Vientoquieto (278502): origen Rastreador Ventoleve.
- Consejo de las Espinas relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, mochila, dos macros, 10 habilidades en `spells.json`, 8 iconos HD, caras de Baelin, Mave, Sendariel y Starsong y mapa animado de 4 momentos con la sala real (77 metros de ancho el 5:4; la imagen original viene cortada y la mitad que falta de la plataforma es un espejo de la otra). `MapaJefe`: con `vidaUnica` se apagan todos los jefes al morir, no solo el segundo.
- Nythus el Vinculasueño relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns (los dos guardados para el aturdimiento de 1:26), mochila, una macro de mascota, 5 habilidades en `spells.json`, 4 iconos HD y mapa animado de 4 momentos con la sala real (77 metros de ancho el 5:4) y el Cazador de cebo del rayo.
- El Rey Salvaje relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns (la segunda Ira de bestias, guardada para el 45 %), mochila, sin macros, 13 habilidades en `spells.json`, 6 iconos HD y mapa animado de 4 momentos con la sala real (94 metros de ancho el 5:4).

## 2026-12-23 — Macros para el cliente de Latinoamérica y macros de mascota con Diligencia

- Selector de idioma de las macros con España / Latinoamérica / Inglés (`IdiomaMacros.astro`) en Macros y fichas de jefes de Forever; en Midnight, España / Latinoamérica. La versión latina se genera de la española con `src/lib/macros-latam.ts` (nombres cotejados en Wowhead es/mx); una habilidad fuera de su lista rompe el build.
- «Mascota en pasivo y contigo» y «Mascota al ataque» (de Mishuko, con Diligencia) en la pestaña Macros y en los jefes que piden mover a la mascota: las dos en Chillhowl, Del'lynar y Sonya; solo la de ataque en Garranudo, Khalith, Pozo, Ravus y Darlissa y Umbrinoth.
- «Carrerilla» → «Diligencia» en la guía (nombre del cliente de España): `spells.json`, Mascotas, Leveling y su generador.
- Miniatura del vídeo de cada jefe en 1280×720 (`maxresdefault` en vez de `hqdefault`, que se veía pixelada); si el vídeo no la tiene, usa la pequeña. `JefeForever.astro`.
- Bandas: botones de raid con imagen de la raid (sin jefes, salvo Onyxia), color, efecto y número de jugadores (`jugadores`, `pronto`; fondos con `scripts/botones-raids.mjs`); botón de volver a la raid con su imagen y caras a la vista en anterior/siguiente (`focoNav`). Chillhowl pasa a **Aullido Gélido** (la ruta no cambia).
- Portada de Bandas: las tarjetas tras la puerta sellada dejan de salir oscurecidas y, en el móvil, el efecto de señalar ya no se queda pegado al dejar el dedo encima (`@media (hover: hover)`).
- Repaso antes de publicar: resumen de Bandas al día, «Lluvia» en vez de «Salva» en el Pozo e `informes/` en `.gitignore` (analítica privada y muestras de vídeo).

## 2026-12-22 — Bandas jefe a jefe y pestaña Consumibles (Forever)

- La pestaña Bandas pasa a llamarse **Consumibles** (`/forever/consumibles/`): componente, datos, FAQ, relacionadas, resumen y enlaces movidos. `/forever/bandas/#bd-…` redirige.
- **Bandas** nueva: portada con los 9 jefes de las Cavernas del Túmulo y una página por jefe (`/forever/bandas/<id>/`), con placeholders de `plantilla` en `forever-jefes.json`. Fichas con noindex y fuera del sitemap hasta `listo: true`.
- Mapa del combate (`MapaJefe.astro`) con fichas redondas (cara del jefe, arquero, Ta'shkal, tanque); con `mapa.momentos` se anima por pasos (Web Animations; se para fuera de pantalla y no arranca solo con `prefers-reduced-motion`). Chillhowl: bola de nieve, ventisca y salto, hielo, sobre la sala real (`public/jefes/chillhowl-sala.webp`, recorte del mapa cenital de RaidPlan, 12 px por metro en el original).
- Botín sacado de `forever-bis-raid.json` con marca «En el BiS de raid» y vídeo de YouTube que carga al pulsar.
- Imágenes en `public/jefes/` de los 9 jefes: figura recortada de Umbral Market reescalada x4 con Real-ESRGAN, sobre escenas de la raid tintadas; retrato (`-cara`) para el mapa. Provisionales hasta tener capturas propias.
- Chillhowl: `mochila` en «Qué llevar» (misma bolsa que Consumibles) y «Errores comunes» en vez de «Lo que te mata».
- Fichas: sección «Cooldowns» (`cooldowns`, uso `cd` o `guardar`) y macros con la misma tarjeta que la pestaña Macros (`TarjetaMacro.astro` + `MacrosGuion.astro`, sacados de `MacrosForever.astro`). Macros en español por defecto en las dos.
- Botín de cada jefe sobre su imagen, sacado solo del BiS de raid (primera = BiS, opción = mejora mayor) por el `origen` de cada pieza; `situacional` para casos concretos (Sonya, 278980). Kyanon: origen Sonya Darkhallow.
- Enlaces entre jefes con `#jefe`: en escritorio la página abre en la franja del hotfix y en móvil en la tira de jefes; fundido entre fichas con view transitions (`@view-transition`, solo fichas y portada de Bandas) y precarga al apuntar; en las fichas la barra de pestañas no es fija. Portada de la raid con un pase de 4 capturas oficiales de Blizzard (`imagenes`).
- Anciano Garranudo relleno (por revisar por Mishuko): textos, cooldowns, macro y mapa animado con la sala real. `MapaJefe`: `iconos` (tótems con orden), zona `agua` y `rayo` (relámpago en zigzag, encadenable con `espera`). Macros al foco (halcón y aguijón).
- Khalith la Tejepavor terminada (`listo: true`); `menor` = opción del BiS que se marca como mejora menor. `MapaJefe`: segundo jefe (`otro`), recorridos en `pos` barras de vida (`vida`), fichas frenadas (`frena`) y momentos encadenados (`sigue`). Método de trabajo por jefe en `docs/jefes-de-banda.md`. Todas las fichas: mapa a todo el ancho (`fondoAncho`, sala entera) y «Tu trabajo» en tarjetas. Leyenda del mapa reducida a lo que no se entiende solo; los proyectiles salen de donde está la ficha en ese instante. `gen-forever-objetos.mjs` lee también las mochilas de los jefes.
- Amethrax terminado (`listo: true`): textos, cooldowns, mochila (13461 en `forever-objetos.json`), 5 habilidades en `spells.json` y mapa animado de 4 momentos con la sala real.
- Portada de Bandas: bloque «Cómo se abre la puerta» debajo de los jefes sellados (`jf-abrir`), con foto en `public/jefes/puerta-sellada.webp` (fotograma del vídeo oficial de Blizzard, recortado y aclarado). Confirmado por Mishuko: basta con que una sola persona tenga los fragmentos, la reputación y la filigrana.
- Sonya: vídeo del kill en su ficha (`video`). Vídeos de los jefes para YouTube con `scripts/videos-jefes/` (panel, música, entrada y final; fuera de la web).
- `scripts/miniaturas-youtube.mjs`: miniaturas de YouTube de los 9 jefes en `informes/miniaturas-jefes/` (fuera de la web).
- `MapaJefe` (todos los jefes): cada explicación dura lo que se tarda en leerla, flechas para ir de una a otra y contador; carteles `nota` en zonas e iconos y líneas de distancia `separa`; ficha del Cazador más pequeña. Tocar el mapa pausa y reanuda. Amethrax con el recorrido entre cristales más largo.
- Pozo de las Penas relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, macro, mochila (13456 en `forever-objetos.json`), 5 habilidades en `spells.json` y mapa animado de 4 momentos con la sala real. `MapaJefe`: zona `charco` (verde) y los `iconos` que cambian de sitio con el mismo id van andando.
- Pozo de las Penas: nombre oficial (logro 62035) y nuevo `id` `pozo-de-las-penas` antes de publicar. Fuego rápido a 3 minutos (Matanza rápida) en Garranudo y Sonya. Miniaturas con «POV Hunter BM» y opción `--logos=1…5`.
- Pozo de las Penas corregido con Mishuko (23-12): la banda a distancia sale ya separada, Lágrimas con daño en área, cargas según los sanadores o el líder de raid, la mascota no evita el oleaje, dos macros al foco (halcón y aguijón) y dinamita en la mochila. `MapaJefe`: campo `poder` (ondas moradas que absorbe la ficha y contador de cargas en `tu`).
- Miniaturas de YouTube de los 13 jefes de Cima Hyjal (nombres del logro 62034) y de Onyxia; versión 3 de los logos fija. Hoja: `informes/miniaturas-jefes/todas-hyjal-y-onyxia.jpg`.
- Mapas de jefes: la mascota pasa de 9 % a 5,5 %, cuadrada y por debajo de las demás fichas (`MapaJefe.astro`, `forever.css`). En Sonya, a oscuras, ya no va detrás de cada carrera del grupo: vuelve una vez contigo y sale al volver la luz.
- Jefes de Cavernas terminados (`listo: true`) con el visto bueno de Mishuko, menos Umbrinoth (`enObras`). Las macros de Chillhowl dejan de salir como «De ejemplo».
- BiS de Forever: abre en el de raid, con su botón a la izquierda (`defecto` en `BisForever.astro`); los enlaces `#bf-…` siguen igual.
- Barra de pestañas de escritorio siempre en una línea (`marca.css`): menos separación, «Nuevo» encima del nombre y letra de 14 px por debajo de 1180 px.
- Ravus y Darlissa relleno (por revisar por Mishuko, `listo: false`): textos, cooldowns, dos macros al foco, mochila (13459 en `forever-objetos.json`), 6 habilidades en `spells.json`, caras separadas (`ravus-cara`, `darlissa-cara`) y mapa animado de 4 momentos con la sala real (76 metros de ancho el 5:4; la zona de la puerta queda fuera del recorte). `MapaJefe`: `encanta` (corazones que salen de una ficha) y `avanza` (camino con flecha hasta un jefe, que se acorta al recorrerlo).

## 2026-12-22 — Talentos de Forever, rotación AoE de Midnight y repaso de textos

- Forever: 2 puntos de Disparo Arcano mejorado (`mm-2-1`) a Matanza rápida (`mm-2-0`): misma build que MythicSim, Wowhead, TimeSaver y Forever Guide Hub. Textos de Talentos (clave, flexibles y aviso) y Fuego rápido en Rotación.
- Forever: Stats, FAQ, resumen, portada, `llms.txt` y enlaces mencionan también el BiS de raid (8,4 % de golpe); fuera lo de los precios de Bandas; FAQ de pociones con maná y runa.
- Midnight: en AoE/M+, Matar a cooldown sin esperar a Aliado de la naturaleza (`rotacion/pl.md`). BiS: «si nunca has simulado» enlaza a Simulación.
- Coaching: tildes y signos en las dos versiones; en Forever, mención a la raid de las Cavernas del Túmulo completada.

## 2026-12-22 — Forever · BiS de raid: cuello, anillo y capa

- Referencia: MythicSim, Hunter BM torreta (`mythicsim.com/wow-forever/bis/hunter-turret`, sim del 22-12). Cuello 18404 → 278271, anillo 1 19325 → 278433, espalda 278259 → 278962; las anteriores quedan de alternativa. Golpe del equipo: 8,4 % (antes 9,1 %; el 8,1 % publicado no contaba el 1 % de los brazales de parentesco, sin estadísticas en `forever-bis-raid.json`). Completadas las estadísticas de 278499, 278298, 278502 y 22207.
- Arma a distancia sin cambios (Kyanon de Buriza-Do) por decisión de Mishuko, aunque MythicSim pone otro arco. La guía es siempre de Hunter BM torreta.
- Entradas públicas del BiS simplificadas a «Cambios en el BiS de raid» (norma nueva en `CLAUDE.md`). El vigilante diario de Discord (fuera del repo) revisa ahora también talentos y BiS de raid; ver `PENDIENTES.md`.
- Textos desfasados: franja de cabecera al hotfix del 14-12, FAQ «¿Hay ya BiS de raid?», avisos de General y Talentos (las raids ya están abiertas) y fuera la cita de Wowhead en el blue post. Quitado el «8,1 % de golpe» de la entrada pública del 18-12.
- Archivos: `forever-bis-equipo.json`, `forever-bis-raid.json`, `forever-bis.json`, `forever-general.json`, `faq-forever.json`, `forever-talentos-guia.json`, `BisForever.astro`, `Header.astro`, `changelog.json`, `PENDIENTES.md`.

## 2026-12-15 — Forever · BiS de raid y hotfixes

- Equipo interactivo de Wowhead (Phase 1 BiS), contador de conjunto y golpe por pieza. DPS solo en pre-raid. Tooltips de las alternativas dentro del diálogo modal. General recoge trampas y botín. Bandas actualiza la receta de maná. Fecha pública en changelog.json.

## 2026-12-13 — BiS de raid del Cazador de Bestias en Forever

- BisForever.astro comparte la ventana, las fichas y las tablas con el pre-raid. Datos de fase 1 en forever-bis-raid.json (SixtySim, 12 de diciembre), forever-bis-equipo.json y el catálogo es-ES. Se excluye la secundaria incompatible con el hacha de dos manos. El DPS personalizado es orientativo.

## 2026-12-10 — Forever Bandas: maná a CD y sin precios

- Raids difíciles y jefes con mucha vida: pociones de maná sublimes y runas a CD (tarjetas Pociones y Runas, tabla de la noche, mochila, resumen y FAQ). Elixir de maná pasa a «Ahora sí compensa»; Frasco de agresividad natural y Plumaveloz/Golpeveloz ya en subasta (caros).
- **Fuera los precios** (Mishuko: cambian a diario y obligan a actualizar sin parar): sin `precio`, `fechaPrecios`, columnas Precio/Por hora, kits «Cuánto cuesta» ni simulación de coste. Las comparaciones entre versiones quedan en relativo («por una quinta parte», «cuesta el doble»). Estilos `bd-kit*`, `bd-full*`, `bd-precios` y barras de coste eliminados.

## 2026-12-09 — Forever: enlaces internos a Bandas

- Menú de Forever: «Equipo BiS» (antes «BiS»; más claro para quien no conoce la sigla) y Leveling sin la etiqueta «Nuevo» (solo la lleva Bandas).
- BiS: consumibles alineados con Bandas (aceite de maná inferior, ron, poción de frenesí y de curación sublime; intelecto solo sin mago; fuera el Pergamino de Agilidad IV y la poción de maná). `encantIntro` explica el tratado (libram) de cabeza y piernas: Tratado sobre Voracidad → Tradicionalista Lydros (La Masacre) → Arcano de Voracidad inferior.
- Bandas enlazada desde General (`siguiente` de `forever-general.json`), BiS (`siguiente` en lugar de Leveling y enlace en `consumiblesIntro`) y Rotación (`relacionadas.json`, en lugar de Macros). Descripción de Bandas en `seo.ts` con mochila y noche de 2 h.

## 2026-12-09 — Forever: blue post del hotfix del 8 de diciembre

- `forever-general.json` → `parche`: mascotas −20 % de ataque automático, golpe = golpe a distancia del cazador, +25 % de vida (base y escalado), Sanar mascota +25 %, arreglo de Invocar halcón. Resumen: rotación, talentos y mascotas sin cambios; BiS pendiente de volver a simular (el golpe vale más).
- `Header.astro`: franja `parche` de Forever al hotfix del 8 de diciembre.
- Revisados Rotación, Talentos, Mascotas, Leveling y BiS: nada más que cambiar. Las simulaciones públicas siguen siendo del 5-12 (anteriores al hotfix).
- Entrada en `changelog.json` (General).

## 2026-12-08 — Forever: pestaña nueva «Bandas» (consumibles de raid)

- Nueva pestaña `bandas` (`/forever/bandas/`, etiqueta «Nuevo») entre BiS y Mascotas: `tabs.ts` (+ icono `inv_potion_32`), `seo.ts`, `paginas/bandas.md`, `GuideForever.astro`.
- `BandasForever.astro` + `forever-bandas.json`: reglas de acumulación de Forever (frasco + un elixir por estadística, comida 15 min, pociones 2 min compartidos, runas aparte, explosivos 1 min), una tarjeta por tipo de consumible con sus versiones (efecto, duración, precio, coste por hora calculado en el componente) y veredicto de si sale a cuenta la barata, momentos de uso, trampas para el Cazador y tres kits con su coste total.
- Precios: TSM (AppData.lua, valor de mercado del reino, 8-12-2026). Actualizarlos a mano en `forever-bandas.json` (`precio`, `fechaPrecios`).
- `gen-forever-objetos.mjs` también lee los ids de `forever-bandas.json` (nombres es-ES e iconos en `forever-objetos.json`).
- Presentación visual: **mochila** de una noche de 2 h tras el resumen (`mochila`, 16 casillas como una bolsa del juego; borde punteado = solo progreso; colores `--bolsa-*` en `tokens.css`) y aviso de **precios orientativos** (`preciosNota`). «Qué se acumula»: 6 reglas en tarjetas (`acumula`) + tabla plegada. «Una noche de banda»: tabla consumible · cuándo · cada cuánto (`noche.filas`, `tipo` dura/jefe/falta; sin cantidades fijas). «Qué llevar»: tarjetas abiertas en 2 columnas de igual altura, `filas` cortas como General, etiqueta en color y coste por hora. Munición: azules de mazmorra (Tiro maldito 12654, Balas de cañón en miniatura 13377) como recomendadas; Plumaveloz/Golpeveloz marcadas «Aún no se puede conseguir» (esquemas sin origen). Kits a 2 h y 8 jefes (Cavernas del Túmulo).
- Estilos `bd-*` en `forever.css` (bloque «BANDAS»). FAQ (4), «En resumen», «Sigue con la guía» y entrada en `changelog.json`.

## 2026-12-06 (6.ª revisión) — Forever BiS: BiS personalizado con DPS estimado

- `BisForever.astro`: cada fila de la ficha de opciones lleva «Ponérmela» (`data-bf-usar`; datos en `data-bf-op`, `data-dps`, `data-golpe`, nombre, icono, origen). Al pulsarla, la pieza se pone en la ventana (icono, nombre, calidad, origen, enlace y marca de «ya la tengo») y la ranura queda marcada «· tu elección».
- Recalcula arriba: DPS estimado = DPS simulado + la diferencia de cada pieza cambiada (aproximado: cada cambio se simuló por separado). Golpe = suma del golpe de las piezas (`golpeDe`, de las stats de la sim) + 2 % si llevas los dos de demosaurio. Avisa si pasas del 8 %.
- El título pasa a «Tu BiS personalizado» con «Volver al BiS simulado». Se guarda por variante en localStorage `bf-mio` ({variante: {ranura: id}}). El panel de raid no participa.
- Bonificaciones de conjunto dinámicas: cada conjunto lleva sus piezas (`data-bf-conj`, por el nombre del conjunto en la sim; JcJ incluye Horda y Alianza) y cuántas hacen falta (`data-min`). Se encienden o apagan según lo que lleves en la ventana («No activa · llevas 1 de 2»).
- Resaltados dorados de la ranura cambiada, el resumen personalizado y la barra al 100 %: conservan las esquinas cortadas (`--clip-card`) y el borde las sigue. Un `::after` pinta el borde recto (box-shadow) y las dos diagonales con un degradado del tamaño de `--cut` (variable `--borde`).
- Siete objetos nuevos de Forever siguen en inglés (Wowhead aún no los traduce, p. ej. Beastslayer's Trident).

## 2026-12-06 (5.ª revisión) — Forever BiS: «ya la tengo» y barra de progreso

- `BisForever.astro`: botón redondo en la esquina del icono de cada pieza (`.bf-tengo`, `data-bf-tengo` = id del objeto) y barra de progreso encima de la ventana (`.bf-prog`): «N / total · %», rango y «Borrar marcas» (solo borra la variante que se ve). No cuentan munición, carcaj ni mano secundaria (`NO_CUENTA`): 16 piezas.
- Se guarda por objeto en localStorage `bf-tengo` (array de ids): una pieza compartida entre variantes cuenta en todas.
- Color por tramos, como la calidad de los objetos: 0-24 % gris (Pobre), 25-49 verde (Poco común), 50-74 azul (Raro), 75-99 morado (Épico), 100 dorado (BiS completo). Nuevos tokens `--q-pobre` y `--q-dorado`.
- changelog.json: entrada para el visitante.

## 2026-12-06 (4.ª revisión) — Forever BiS: conjuntos activos/inactivos y por qué 7 % de golpe

- `BisForever.astro` + `forever.css`: en «Bonificaciones de conjunto», el de demosaurio sale resaltado («Activa en este BiS») y los demás atenuados en gris («No activa · −X DPS»). Quitada la línea «En lugar de: …».
- Vendedores de una sola facción: el conjunto de maestro de bestias (226881-226888) también lo vende Deliana en Forjaz (comprobado en Wowhead, «Vendido por»). `gen-forever-bis-sims.mjs` tiene ahora `OTRA_FACCION` y avisa si un vendedor de una capital de facción no tiene pareja. Corregidos los datos generados, el «donde» del conjunto y el texto de los Botines. En la ventana sale «Vendedor · Orgrimmar o Forjaz».
- Nueva nota plegable en el resumen de cada variante: «¿Por qué 7 % de golpe y no 8 %?» (`golpeNota` en `forever-bis.json`).
- Fuera del repo: el vigilante de Discord (`Desktop/Proyecto Guia BM/icy_veins.py`, tarea de Windows de las 3:15) ahora manda un veredicto («Hay que tocar la web» / «No hay que tocar nada») comparando con los datos de la web: simulación de referencia, Petopia, hotfixes clasificados por si afectan al BM y guías externas solo si coinciden. Versión anterior en `icy_veins_listas.py`.

## 2026-12-06 (3.ª revisión) — Forever: «por qué» escritos a mano, blue post y «En resumen»

- `forever-bis.json`: `porque[id]` pasa a `{corto, largo}` y cubre las 23 piezas elegidas en las tres variantes. `corto` = ficha «Por qué esta pieza» de la ventana; `largo` = «Opciones de cada ranura» (sin recortar). Textos escritos a mano a partir de los ΔDPS de la sim.
- `BisForever.astro`: la ficha usa `corto` y la tabla `largo`.
- `SeccionForever.astro`: el blue post se pinta justo bajo el título de General, antes de «En resumen» (sale de `GeneralForever.astro`). En BiS, «En resumen» baja al final (`RESUMEN_ABAJO`), sin quitarlo por SEO, respuestas de IA y /llms.txt.

## 2026-12-06 — Forever: nerfeo del Cazador, BiS simulado con selectores, Stats, Rotación y Mascotas
- **Blue post** en General (`BluePost.astro` + `parche` en `forever-general.json`, token `--azul-blizzard`): hotfix del 4-12 solo con lo que afecta al BM (Invocar halcón −25 %, Tiro Arcano −30 %, Marca del cazador 143→90, Aura de disparo certero 100→90, Lluvia 30 s de reutilización). Fuera Patada de zancudo y Lobo solitario (pedido por Mishuko). Franja de cabecera de Forever: «Hotfix — 4 de diciembre» en vez de «Recién lanzado».
- **BiS pre-raid**: nuevo `scripts/gen-forever-bis-sims.mjs` → `forever-bis-sims.json` (WoWSims Forever del 5-12, ya con el nerfeo; datos de la guía de toxickevinferm leídos como JSON). `BisForever.astro` rehecho: selectores Presupuesto (Máximo/Barato) y Exaltado con (Lanza Negra o Theramore / Valle de Alterac), DPS y golpe simulados, botón «Ver la simulación en wowsims», ficha por ranura con «Por qué esta pieza» y ΔDPS, tablas «Opciones de cada ranura» y desplegable «Bonificaciones de conjunto» (demosaurio, maestro de bestias, JcJ Premier, combates largos). Fuera `forever-bis-alternativas.json` y `gen-forever-alternativas.py` (addon), sustituidos por las simulaciones. Catálogo ampliado a 186 objetos. `forever-bis-equipo.json` pre-raid = variante Máximo · Valle de Alterac.
- Consumibles: Elixir de intelecto superior, Filete Golpeveloz (por delante del calamar), Aceite de maná menor en el arma de melé. Encantamientos confirmados (fuera «Por confirmar»): libram +8 agi en cabeza y piernas, +25 agi en 2M, collar/capa +5 agi y brazal +9 agi nuevos de Forever.
- **Stats**: prioridad con los pesos simulados del BM (golpe ×1,34, crítico ×0,95, intelecto ×0,62…); golpe del pre-raid 10 % → 7 % (el demosaurio da +2 % de conjunto, no 2 % por pieza). Nota por fila en la tabla de golpe (`StatsForever.astro`).
- **Rotación**: Lluvia ya no es relleno en área (30 s). Tooltip de Lluvia en `spells.json`.
- **Talentos**: sin cambios (la build simulada tras el nerfeo es la misma 31/20/0); aviso actualizado.
- **Mascotas**: `gen-forever-mascotas.mjs` vuelto a ejecutar: rango máximo conocido en Pellizco, Flagelo, Desgarro salvaje, Desgarre de tendón, Explosión sónica y ¡Mío! (5), Telaraña y Desmembramiento (4).
- FAQ de BiS, Stats y Rotación; descripción SEO del BiS; 5 entradas en `changelog.json`.
- Fuera del repo: borrada la tarea programada «Mediavida: preguntas de Cazador Forever» (pedido por Mishuko).
- Revisión de Mishuko (mismo día): origen corto en la ventana (máx. 2 líneas, el completo al pasar el ratón; «Valle de Alterac · Exaltado» para Don Julio); «Opciones de cada ranura» en una columna, cada ranura desplegable (cerrada) con nombre y estadísticas en la cabecera, y en móvil la tabla apilada; «Bonificaciones de conjunto» pegadas debajo de la ventana de cada variante y abiertas. Blue post como `<details open>` con cabecera azul, etiqueta «Nuevo» que late y botón Leer/Ocultar; si se pliega se recuerda para ese parche (`localStorage` `bp-plegado`). Golpe comprobado: 5 % de piezas + 2 % de demosaurio = 7 % (Barato: 4,6 + 2 = 6,6).

## 2026-11-26 — SEO: títulos de Forever tras el análisis

- Según `informes/analisis-2026-11-26.md`, General de Forever tenía un CTR del 5 % y había bajado del puesto 6,7 al 7,6; «talentos cazador/hunter wow forever» estaba en el puesto 7,9.
- `src/lib/seo.ts`:
  - Título de General: «Guía Cazador de Bestias WoW Forever: Hunter BM en español».
  - Título de Talentos: «Talentos Cazador WoW Forever: mejor build Hunter BM 31/20/0».
  - La descripción de Mascotas ahora empieza por Ta'shkal (84 impresiones y 1 clic). No se añade pregunta a la FAQ porque ya había una.
- Medir el CTR el 2-12.

## ▶ PRÓXIMO TRABAJO
- **Ver `PENDIENTES.md`** (lista maestra tras el análisis del 18-11-2026: GA4, SEO, Ko-fi/RestedXP, normas de vídeo).
- **Antes de publicar el bloque Leveling/General/Talentos/Mascotas (sin commit aún):** Mishuko revisa en local y pasa los datos de bolsas de munición (origen) y la lista de armas por tramo (quitar «En construcción»).
- Forever BiS: rellenar la ventana de personaje con el editor local («Objetos BiS») y quitar `noindex: true` de `bis.md` (+ entrada en changelog.json y `estado` de realms.ts); cambiar el emblema por la imagen de Mishuko (`imagen` en forever-bis-equipo.json). Revisar Stats y BiS cuando haya datos de nivel 60 (raids, simulaciones) y volver a ejecutar `node scripts/gen-forever-objetos.mjs` al añadir objetos.
- Search Console: hecho el 18-11 (las de esa lista ya estaban indexadas; pedidas `/midnight/estadisticas/`, `/macros/`, `/simulacion/`, `/coaching/`).

---

## 2026-11-26 — BiS de Forever: ficha de «otras opciones» centrada
- `.bf-ficha` (`forever.css`): `position: fixed; inset: 0; margin: auto; height: fit-content`. El reseteo global de márgenes quitaba el `margin: auto` del `<dialog>` y la ficha salía arriba a la izquierda.

## 2026-11-26 — Revisión semanal (primer miércoles): hotfix de Forever y cinturón pre-raid
- Primera revisión semanal de los miércoles (ver «Revisión semanal» en `PENDIENTES.md` y la tarea programada `revision-semanal-miercoles`).
- `forever-bis-equipo.json`: cintura pre-raid Faja de tirador (22232, Urok Aullapocalipsis, Cumbre de Roca Negra) en vez del Cinturón de forestal (272397): la ponen wowforeverbislist (23-11), foreverwow.gg (25-11) y el addon Forever Leveling BiS; mythicsim sigue con el de forestal. Resto sin mayoría clara (muñecas, cuello, hombros y piernas de reputación): se deja.
- `forever-general.json`: Invocar halcón con el hotfix del 25-11 (atacan con la mascota en pasivo; se retiran con Retirar mascota o clic derecho en su icono). Lo de Trueshot Aura no afecta a la build 31/20/0 y el arreglo del crítico de mascotas no cambia ningún texto.
- `forever-bis-alternativas.json` regenerado; catálogo ampliado a 121 objetos con los ids que pedía el script.
- Midnight: sin hotfixes de BM ni cambios de las guías esta semana (Icy Veins: el 12.1.5 no cambia nada del BM).

## 2026-11-22 — BiS de Forever: ficha con más opciones por ranura
- Cada ranura del BiS pre-raid lleva un botón (esquina de la pieza) que abre una ficha (`<dialog class="bf-ficha">`) con la pieza elegida y hasta 4-6 alternativas de mejor a peor, con su origen y la facción cuando solo es de una. El enlace de la pieza sigue yendo a Wowhead. En «Ver el equipo en lista», «Otras opciones» debajo del origen.
- Datos: `src/content/data/forever-bis-alternativas.json`, GENERADO con `python scripts/gen-forever-alternativas.py` desde el addon Forever Leveling BiS instalado (objetos, fuentes y nombres es-ES; pesos de nivel 60, efectos y bonus de conjunto del Cazador BM, calculados con wowsims). Se puntúa como `Scoring.lua` del addon, sin JcJ ni botín de banda ni piezas con materiales de banda. Volver a ejecutarlo al actualizar el addon y añadir al catálogo los ids que imprime.
- La pieza elegida sigue en `forever-bis-equipo.json` (editor local); el script dice en qué puesto queda cada una según el addon. Estilos: final del bloque «BIS Y CONSUMIBLES» de `forever.css`. Catálogo ampliado a 98 objetos.
- Fuera del repo: el vigilante (`Desktop\Proyecto Guia BM\icy_veins.py`) guarda en `vigilante.log` el texto de cada mensaje que manda a Discord.

## 2026-11-21 — Forever: talentos y BiS pre-raid revisados con las guías
- `forever-builds.json`: Puntería 3/3 Picaduras mejoradas y 2/5 Disparo Arcano mejorado (antes 2/3 y 3/5), igual que wowforeverbislist; mythicsim pone Matanza rápida 2/2 en lugar de Arcano mejorado. Texto de la alternativa en `forever-talentos-guia.json` ajustado.
- `forever-bis-equipo.json` (pre-raid): anillo 1 Sortija de Don Julio (19325) en vez de Eagle's Head Signet, abalorio 2 Corazón de Vermisthalak (22321) en vez de Behemoth Bones (mayoría de guías). Catálogo y `forever-objetos.json` regenerados. Golpe pre-raid 9 % → 10 % en Stats, FAQ y resumen.
- Fuera del repo: `Desktop\Proyecto Guia BM\icy_veins.py` reescrito (Icy Veins bloqueaba con Cloudflare y el script se colgaba en `input()`): hotfixes de Forever de Blizzard + BiS y talentos de 4 guías → Discord; estado en `vigilante_estado.json`, registro en `vigilante.log`.

## 2026-11-20 — Mazmorras: mapa con zoom y pantalla completa, sin capitulares
- Mapa (`MazmorrasForever.astro`): zoom con rueda, pellizco y botones (+, −, ver entero, hasta x5), arrastrar para moverse y botón de pantalla completa (Fullscreen API; si el navegador no deja, vista ampliada fija que se cierra con el mismo botón o Esc). Los números de los jefes no crecen con el zoom y siguen siendo clicables (un arrastre no cuenta como clic).
- Fuera la letra capitular (`::first-letter`). Índice de jefes por lado al pie de la página derecha (marca los que sueltan BiS) para saltar de uno a otro.

## 2026-11-20 — Mazmorras de Forever como libro (dossier)
- `MazmorrasForever.astro` rehecha como libro abierto: tapa de cuero con filete dorado, dos páginas de pergamino con lomo. Izquierda = capítulo (capitular, lámina con el mapa y los jefes, ficha de datos, sello con el BiS); derecha = un jefe cada vez (estrategia y botín) con marcapáginas numerados en el canto, pines del mapa clicables y «Anterior/Siguiente». Debajo, apéndice (botín de enemigos normales) y notas al margen. `#mz-<mazmorra>-<n>` abre ese jefe. En móvil, una página debajo de otra.
- Letra Cinzel + EB Garamond (Google Fonts, solo en esta página). Colores del pergamino en `tokens.css` (bloque «LIBRO DE MAZMORRAS»); estilos en el bloque «MAZMORRAS» de `forever.css`.

## 2026-11-20 — Página oculta de mazmorras de Forever: Stratholme
- `/forever/mazmorras/` (`src/pages/forever/mazmorras.astro`): **oculta** (sin botón en las pestañas, `noindex`, fuera del sitemap porque no tiene `.md`). Para publicarla: pestaña en `TABS_FOREVER`, SEO en `seo.ts` y un `.md` en `src/content/forever/paginas/`.
- `MazmorrasForever.astro` + `forever-mazmorras.json`: estilo Diario de mazmorras. Mapa oficial de Wowhead (`classicplus/maps/eses/original/2017.jpg`) con los jefes numerados encima (oro = lado vivo, violeta = no-muerto; `x`/`y` en % y aproximados), fichas por lado con estrategia y botín para cazador, BiS pre-raid resaltado (Manteo del Barón negro, Guardahombros de la milicia del Inquisidor Carmesí), botín de enemigos normales y consejos. Estilos: bloque «MAZMORRAS» de `forever.css`.
- Jefes y botín sacados de Wowhead Forever es (20-11-2026); estrategias escritas para que las revise Mishuko. `gen-forever-objetos.mjs` también baja el botín de `forever-mazmorras.json` (nombre es, calidad, icono).

## 2026-11-20 — Consumibles de Forever con la «mochila» de Midnight
- `src/components/MochilaConsumibles.astro` (nuevo): la mochila de consumibles por grupos sale de `BisMidnight.astro` y la usan los dos BiS; estilos movidos al bloque «MOCHILA DE CONSUMIBLES» de `marca.css`.
- `forever-bis.json`: consumibles en tres grupos con icono (Elixir y pergamino, Comida, Pociones), `etiqueta` opcional (Recomendado en el Elixir de la mangosta) y `consumiblesIntro`; `nota` = para qué sirve. `BisForever.astro` los pinta con el componente; el consejo de munición se queda debajo.

## 2026-11-20 — BiS de Midnight: consumibles rediseñados; anclas en Midnight
- Consumibles y gemas juntos en una «mochila» (`bm-mochila` en `BisMidnight.astro`): una tarjeta por grupo (Frascos, Pociones, Arma y runa, Comida, Gemas) con su icono, y cada objeto con icono grande, nombre, para qué sirve (`uso` en `midnight-bis.json`) y su etiqueta (Recomendado en verde marca). Antes eran tarjetas `gn-cambio` sueltas, solo con el nombre.
- `bm-guide.js`: al abrir una página de Midnight con un ancla interna (`/midnight/bis/#bm-consumibles`) no se veía el panel (en Midnight no llega con `active` desde el HTML); ahora se activa el de la página.

## 2026-11-20 — BiS de Midnight: ranuras rotas por Wowhead
- `PaginaMidnight.astro`: en BiS, `renameLinks: false` (como en Forever). Con `true`, power.js cambiaba el interior de cada ranura (icono, ranura, origen) por el nombre del objeto y la ventana de personaje se deshacía. El resto de pestañas sigue igual. Quitado de `SeccionBiS.astro` el `tooltips.js` duplicado.

## 2026-11-20 — Midnight con el diseño de Forever (5): BiS y consumibles
- `SeccionBiS.astro` (1.746 líneas de HTML y CSS a mano) pasa a datos: `src/content/data/midnight-bis.json` (sacado del HTML con un script: 15 piezas + camisa y tabardo con sus enlaces de Wowhead y bonus, catalizador, encantamientos, 9 consumibles, 2 gemas, ranking S-D de abalorios y la guía de núcleos, fabricados y blasones) → `guide/BisMidnight.astro` con la ventana de personaje del BiS de Forever (`bf-*`), tabla desplegable con origen y encantamiento, consumibles y gemas en tarjetas `gn-cambio`, abalorios en `lv-table` y mejoras en `lv-card`.
- Fuera: el contador «Progreso BiS» con casillas (el código de `bm-guide.js` ya comprobaba si existe), la caja de fuentes y los estilos propios de la página.

## 2026-11-20 — Midnight con el diseño de Forever (4): Macros; iconos; Stats como antes
- Macros de Midnight en `midnight-macros.json` con el mismo componente que Forever (`forever/MacrosForever.astro`, nuevas props `data` y `realm`; sin selector de idioma cuando las macros solo tienen `es`): pasos para crearlas, índice, tarjetas con icono y botón «Copiar».
- `spells.json`: iconos de Colmillo de cobra (tier 4 S2), ¡Estampida! y Aullido de la manada (salían sin icono en General); Contradisparo, Disparo vinculante y «Mascota en pasivo».
- Stats de Midnight vuelve a su diseño anterior (lo prefiere Mishuko); se borran `StatsMidnight.astro` y `midnight-estadisticas.json`.

## 2026-11-20 — Midnight con el diseño de Forever (3): Mascotas
- Mascotas de Midnight en `midnight-mascotas.json` → `guide/MascotasMidnight.astro` (resumen con datos, «Lo esencial», índice, Aqir en raid/M+ en columnas ámbar/violeta, tabla de especializaciones `lv-table`, situaciones de M+ en tarjetas, macros del Pterrordáctilo). Fuera emojis y colores a mano.

## 2026-11-20 — Midnight con el diseño de Forever (2): Stats
- Stats de Midnight en `midnight-estadisticas.json` → `guide/StatsMidnight.astro` (resumen con datos, índice, prioridad ST y AoE en tarjetas numeradas `st-rank`, tabla de qué aporta cada secundaria, tabla de rendimientos decrecientes). Fuera emojis y barras a mano. `spells.json`: Ansia de sangre.

## 2026-11-20 — Midnight con el diseño de Forever (1): General
- Pestaña General de Midnight pasada al formato de Forever: datos en `src/content/data/midnight-general.json` → `src/components/guide/GeneralMidnight.astro` (clases `lv-*`/`gn-*`: resumen con datos, «Lo esencial», banner a Rotación, índice, secciones Season 2, Enfoque, héroes, cooldown y procs, vídeo). `SeccionMecanicas.astro` queda como en `SeccionForever` (+ «Última revisión por Mishuko»). Sin HTML ni colores a mano.
- `forever.css` se carga también en Midnight (`GuideContent.astro`) y el bloque «texto más grande» de `marca.css` vale para las dos versiones.
- `spells.json`: Pisotón y Escabechina.

## 2026-11-20 — GA4: page_view al cargar el HTML (sesiones «(sin definir)»)
- `MainLayout.astro`: `trackPageView` pasa de `load` a `DOMContentLoaded` (o al momento si el HTML ya está listo). `load` espera a todas las imágenes y scripts externos; en móvil y en el navegador de TikTok la visita podía mandar `user_engagement`/`scroll` sin `page_view`, y GA4 lo cuenta como sesión «(sin definir)» con 0 % de interacción (62 del 18 al 20-11, antes 1). Hipótesis sin confirmar: comprobar el 2-12 si bajan; si no, mirar en GA4 país y dispositivo de esas sesiones (pueden ser robots).

## 2026-11-20 — Títulos de Leveling y Stats de Forever
- `seo.ts`: Leveling «Leveling Hunter WoW Forever 1-60 rápido: ruta y talentos» (56; antes «Guía leveling… : Cazador de Bestias», 3,2 % de CTR con 498 impresiones) y descripción con «Cazador de Bestias», ruta e instructor (152). Stats «Stats Hunter BM WoW Forever: golpe al 8 % y prioridad» (53; antes 1,8 % con 114) y descripción con daño de arma y golpe con el pre-raid (140). Medir el CTR el 2-12.

## 2026-11-20 — RestedXP en cada tramo de Leveling
- `LevelingForever.astro`: enlace de afiliado en la cabecera de cada tramo de la hoja de ruta (donde mira quien escribe su nivel), «Misiones de estos niveles en orden…: RestedXP (10 % de descuento)», `rel="sponsored"`, GA4 `afiliado_click` con `lugar` `leveling-tramo`. Estilo `.lv-panel__rxp` en `forever.css`. El banner de arriba (`RecomendacionRestedXP.astro`) ya dice también el 10 % de descuento en Leveling. Motivo: 0 clics desde Leveling del 18 al 20-11 con 341 vistas.

## 2026-11-20 — Auditoría SEO de las páginas indexables
- **Títulos y descripciones** (`seo.ts`): Mascotas de Forever «Top 5 mascotas Hunter WoW Forever: Ta'shkal y dónde domarlas» (antes «Mejores mascotas…: Top 5 y Ta'shkal», 3,7 % de CTR) y descripción a 152 caracteres; BiS de Forever a 54/148 (antes 65/180); «Cazador de Bestias» en los títulos de Rotación, Mascotas y Coaching de Midnight y Coaching de Forever; descripciones más concretas (sacadas de la página) en Mascotas, Macros y Simulación de Midnight; Talentos de Forever y General de Midnight recortadas a ≤156. Portada sin tocar (se mide el 2-12).
- **«Sigue con la guía»** en todas las pestañas que no lo tenían: `SigueGuia.astro` (nuevo) + `relacionadas.json` (pestañas relacionadas por versión, con su ruta de `tabPath`; `realm` opcional para enlazar a la otra versión). En Midnight: todas menos Coaching; en Forever: Talentos, Rotación, Mascotas, Macros y Leveling (General, Stats y BiS ya tenían el suyo). Enlaces entre versiones: General de Midnight → `/forever/`, Mascotas de Midnight → `/forever/mascotas/` y General de Forever → `/midnight/` (`realm` en `forever-general.json`). Estilos `.gn-next` movidos de `forever.css` a `marca.css` (bloque «SIGUE CON LA GUÍA») para las dos versiones. `ICONO` de `TabBar.astro` pasa a `ICONO_TAB` en `tabs.ts`.
- **«En resumen» y preguntas frecuentes**: Simulación de Midnight (resumen + 4 preguntas) y Macros de Midnight (4 preguntas) → bloque visible + `FAQPage`. Simulación también entra en `/llms.txt`. Quitada una pregunta **duplicada** de Stats de Forever («¿Cuánto golpe necesita un cazador…?» salía dos veces en el `FAQPage`); su dato de leveling pasa a la primera.
- **Encabezados**: General de Forever, tarjetas de «Mecánicas clásicas» de `h5` a `h4` (saltaba de h3 a h5); Simulación, los `h4` dentro de los botones del índice pasan a `<span class="fb-t">` (un encabezado dentro de un botón no es válido y saltaba de h2 a h4). Mismo aspecto.
- `alt=""` en el icono de la barra lateral de BiS de Midnight (era la única imagen sin `alt`).
- Revisado sin cambios: un solo H1 por página, JSON-LD válido en las 19 páginas, sin enlaces internos rotos, sin `noindex` en el sitemap y sin textos de temporadas pasadas en Midnight.

## 2026-11-19 — Stats de Forever: «Cómo llegar al 8 % de golpe»
- Tabla nueva en `StatsForever.astro` (`#st-golpe`, en el índice) con las piezas del BiS pre-raid que dan golpe y el total (9 %). Datos en `golpe` de `forever-estadisticas.json` (solo `id` + `%`, leídos de los tooltips de Wowhead Forever el 19-11); nombre, icono, ranura y origen salen del catálogo y de la lista pre-raid (el build falla si una pieza deja de estar en ella). Reutiliza `lv-table` y `bf-obj`, con la variante `lv-table--objetos` (`forever.css`): primera columna a la izquierda (en Leveling va centrada porque es el nivel) y la de % centrada.
- Pregunta frecuente «¿Cuánto golpe necesita un Cazador?» en `faq-forever.json` y frase en el «En resumen» de Stats.

## 2026-11-19 — GEO: «En resumen», /llms.txt y preguntas de Macros (Forever)
- **«En resumen»** (respuesta directa de 2-3 frases bajo el H2 de cada pestaña, para que Google y las IA la citen): textos en `src/content/data/resumen.json` (por versión y pestaña) → `src/components/EnResumen.astro` (caja `box-tip`). Puesto en `SeccionForever.astro` (todas las de Forever) y en `Seccion{Mecanicas,Talentos,Stats,Rotacion,BiS,Mascotas,Macros}.astro` de Midnight.
- **`/llms.txt`** generado en el build (`src/pages/llms.txt.ts`): título y descripción de `seo.ts` + el «En resumen» de cada página indexable (mismo criterio que el sitemap) y enlaces del autor.
- **Preguntas frecuentes de Macros de Forever** (5) en `faq-forever.json` → bloque visible + `FAQPage` automáticos. Leveling ya tenía las suyas (`forever-leveling.json`).

## 2026-11-18 — Botón «Sígueme en TikTok» en el footer
- `BotonTikTok.astro` (nuevo): píldora oscura con borde degradado cian→rosa, logo de TikTok y destello, a juego con Ko-fi/RestedXP (bloque «TIKTOK» en `marca.css`, tokens `--tt-*`). Evento GA4 `tiktok_click` con `lugar` `footer-midnight|footer-forever`.
- Footer de Midnight (`GuideContent.astro`) y Forever (`GuideForever.astro`): TikTok + Ko-fi juntos en `.mk-footer__redes`.
- Mascotas de Forever (`MascotasTop5.astro`): «¿Lo prefieres en vídeo? Míralo en mi TikTok» bajo la intro del Top 5, con el botón en bajito (`compacto`, `.mk-tt--mini`; props `href`/`texto`) al vídeo del Top 5; `lugar` `video-top5`.

## 2026-11-18 — Ko-fi: texto y taza en crema suave
- Token `--kofi-text` (#eadfd4) en `tokens.css` en vez de `#fff` para el texto (también al pasar el ratón) y la taza de todos los botones Ko-fi (`BotonKofi.astro`, `ApoyoGuia.astro`): el blanco puro cansaba la vista.

## 2026-11-18 — «Apoya la guía» con el botón de Ko-fi y una vez por página
- `ApoyoGuia.astro`: el enlace de texto pasa a ser el botón `.mk-kofi` en bajito (`.mk-kofi--apoyo`, 34 px, en `marca.css`); final de Leveling igual con `BotonKofi`. Se muestra una vez por página y visita (`sessionStorage` `mk-apoyo:<ruta>`), no una sola vez en toda la web: antes, tras copiar una macro, las fichas de Mascotas ya no lo enseñaban.

## 2026-11-18 — Macros de Forever: la línea de Ko-fi ya no pisa el consejo
- `MacrosForever.astro`: el consejo va dentro de `.mf-card__pie` (4.ª fila de la rejilla `subgrid`) y `mkApoyo` añade la línea ahí. Antes era un 5.º hijo sin fila y se pintaba encima del consejo.

## 2026-11-18 — Título de la portada en Google
- `seo.ts` (`PORTADA`): «Guía Hunter BM Forever y Midnight: Cazador de Bestias en español» (Forever delante, que es lo que más se busca ahora; mantiene «Cazador de Bestias»). Descripción con «Maestro de bestias» y lo concreto de cada versión (31/20/0, mascotas, leveling 1-60; talentos, rotación, BiS). Antes: 6.587 impresiones y 3,1 % de clics en 3 meses.

## 2026-11-18 — BiS de Forever: SEO
- `seo.ts`: título «BiS pre-raid Hunter BM WoW Forever: equipo del Cazador de Bestias» (antes sin «Cazador de Bestias» ni «pre-raid»), descripción con nivel 60, dónde se consigue, arma, munición y carcaj, y H1 «BiS pre-raid del Cazador de Bestias en WoW Forever». Solo esta pestaña.
- `bis.md`: H2 con «pre-raid»; H3 «Equipo BiS del Cazador de Bestias por ranura» y entradilla con «Hunter BM» y «pre-raid».
- `faq-forever.json`: 4 preguntas de `bis` (BiS pre-raid, arma, qué armadura puede llevar, BiS de raid) → bloque visible + `FAQPage`.

## 2026-11-18 — BiS de Forever: lista pre-raid y selector «BiS pre-raid / BiS de raid»
- `forever-bis-equipo.json` pasa a `fases` (`preraid`, `raid`; cada una con `boton` y `ranuras`). `BisForever.astro` pinta una ventana de personaje por fase con selector arriba (`toggle-wrap`/`toggle-btn` de `marca.css`; script en línea, `#bf-raid` abre la de raid). Aviso «En construcción» (`construccion` de `forever-bis.json`) solo en la fase sin piezas.
- Pre-raid rellena (elegida por Mishuko entre las 3 listas encontradas el 18-11: wowforeverbislist.com, MythicSim y wow.gg; Icy Veins da 403 y Wowhead aún no tiene; nadie tiene BiS de raid): la de wowforeverbislist (BM, Alianza, 18-11), 18 piezas (Guja de legionita a dos manos, sin mano secundaria). Objetos añadidos al catálogo con `gen-forever-catalogo.mjs`. Sin fuentes a la vista (norma de Forever).
- Editor local: «Objetos BiS» guarda en la fase del panel pulsado (`fase` en `/__editor/catalogo` y `/bis`).
- Publicada en Google: fuera `noindex: true` de `bis.md` (entra en el sitemap y con JSON-LD), entrada en `changelog.json` y «BiS pre-raid» en el `estado` de Forever (`realms.ts`). Tras publicar: pedir indexación de `/forever/bis/` en Search Console (IndexNow lo hace `publicar.bat`).

## 2026-11-18 — BiS de Forever: ventana de personaje + «Objetos BiS» en el editor local (fases 3 y 4)
- **Página `/forever/bis/`** (`src/content/forever/paginas/bis.md`, nuevo): visible, pero con `noindex: true` (campo nuevo del esquema `foreverPaginas`): `PaginaForever.astro` pone `noindex` y sin JSON-LD, y `astro.config.mjs` la deja fuera del sitemap. Quitarlo cuando tenga objetos (y entonces añadir la entrada en `changelog.json`).
- **`BisForever.astro` rehecho**: ventana de personaje con el emblema del Cazador en el centro (aro de runas bronce que gira despacio, halo turquesa, «0 de 19 piezas elegidas», logo de Forever) y las 19 ranuras alrededor: 7 a la izquierda, 7 a la derecha (icono por fuera, como en el juego) y debajo armas (cuerpo a cuerpo, mano secundaria, a distancia, munición, carcaj/bolsa de munición). Ranura vacía = icono gris del juego (`inventoryslot_*` de zamimg) + «Por decidir». Con arma de dos manos, la mano secundaria sale «Ocupada por el arma de dos manos» y no cuenta. Debajo, «Ver el equipo en lista» (`<table>` plegada, para Google). Siguen arma a distancia por nivel, consumibles y encantamientos.
  - Responsive: 3 columnas ≥981 px; tableta: emblema arriba y 2 columnas; móvil ≤560: una columna. Sin animación con `prefers-reduced-motion`. Estilos `bf-*` en el bloque «BIS Y CONSUMIBLES» de `forever.css` (fuera los `.bf-slot-card` viejos); `--q-legendario` en `tokens.css`.
  - El contenedor era `class="bf"`, que choca con la clase de hechizos `bf` (inline + nowrap) y desbordaba la página: ahora `bf-pagina`.
  - Imagen central: emblema provisional (`classicon_hunter` en HD, `node scripts/icons-hd.mjs classicon_hunter`). Cuando Mishuko pase la imagen de los Hunters: ruta en `imagen` de `forever-bis-equipo.json`.
- **Datos**: `src/lib/ranuras-forever.mjs` (ranuras, qué texto de tooltip acepta cada una y qué puede llevar un Cazador: tela/cuero/malla, hachas, espadas, armas de asta, bastones, dagas, armas de puño, arcos, armas de fuego, ballestas, arrojadizas; fuera placas, mazas, escudos, varitas y objetos con «Clases:» sin Cazador). `forever-bis-equipo.json` (pieza por ranura: `{ id, origen }` o `null`). `forever-bis-catalogo.json` (objetos elegibles: nombre, calidad, icono, slot, tipo, nivel, ilvl, único, ranuras, origen sugerido), generado con `node scripts/gen-forever-catalogo.mjs [ids]` (lectura del tooltip en `scripts/editor-local/objeto-wowhead.mjs`). La lista pre-raid de nivel 60 que había en `forever-bis.json` (nunca publicada) pasa al catálogo como semilla, con su origen; `forever-bis.json` pierde `preraid`/`alternativas` y cambian `resumen` y `datos`.
- **Fuente de objetos**: la API de Blizzard necesita credenciales (no hay) y no está confirmado que tenga Forever; los listados de Wowhead bloquean descargas automáticas (403). Se usa el tooltip de un objeto concreto (`nether.wowhead.com/forever/tooltip/item/<id>?locale=6`, como `gen-forever-objetos.mjs`). Elegido por Mishuko: buscador en el catálogo + pegar ID/enlace de Wowhead.
- **Editor local**: botón «Objetos BiS» (solo si la página tiene `[data-bf-ranura]`). Pulsar una ranura → lista del catálogo filtrada a esa ranura (buscador sin tildes, del ilvl más alto al más bajo), campo «pega su enlace o ID de Wowhead Forever» (lo lee, comprueba que un Cazador lo pueda llevar y lo añade al catálogo), «Dónde se consigue» (se rellena con la sugerencia del catálogo), Guardar / Vaciar ranura. Endpoints nuevos `/__editor/catalogo`, `/objeto`, `/bis` (mismas protecciones). El servidor comprueba ranura, dos manos + mano secundaria y objetos únicos repetidos. «Publicar» incluye también el catálogo. El catálogo no se edita en modo texto.
- Tras la revisión de Mishuko: logo de Forever del centro nítido y más grande (`public/brand/realms/forever-360.webp`, 360 px sacado de `forever.webp`, mostrado a 180 px; antes el mini de 79 px a 120). Fuera «Arma a distancia para cada nivel» (`armas` de `forever-bis.json` y su entrada del índice; `gen-forever-objetos.mjs` lo tolera) y el grupo de consumibles «Subiendo de nivel». Todos los encantamientos con la etiqueta «Por confirmar». Caja «En construcción» dentro de «Equipo BiS por ranura» (texto en `construccion` de `forever-bis.json`; si se vacía, desaparece).

## 2026-11-18 — «Apoya la guía» (Ko-fi) en el momento de utilidad
- `ApoyoGuia.astro` (nuevo, en `PaginaForever`): define `window.mkApoyo(contenedor, lugar, intro, antes)` y `window.mkApoyoFicha(ficha, lugar)`. Inserta una línea de texto con enlace «Apoya la guía en Ko-fi» (sin pop-ups; Mishuko no quiere «invítame a un café»). Como mucho una vez por visita (`sessionStorage` `mk-apoyo`).
- Dónde: al copiar una macro (`MacrosForever.astro`, en esa tarjeta), al abrir la **2.ª** ficha de mascota (`MascotasTop5.astro` y `MascotasForever.astro`, al pie de la ficha, antes de Anterior/Siguiente) y una línea fija al final de Leveling (`LevelingForever.astro`).
- GA4: `kofi_click` con `lugar` = `apoyo-macro`, `apoyo-ficha-top5`, `apoyo-ficha-domesticar`, `apoyo-leveling`.
- Estilos `.mk-apoyo` al final de `marca.css` (bloque «APOYA LA GUÍA»): 15 px, `--text2`, enlace en `--kofi-hi`; aparición suave sin `prefers-reduced-motion`.

## 2026-11-18 — Midnight en Google, tiempo por página en GA4, TikTok y RestedXP en Talentos
- **Midnight**: título de `/midnight/bis/` «BiS Hunter BM Midnight Temporada 2: equipo y consumibles» y descripción con «Cazador de Bestias o Maestro de bestias» (`seo.ts`); la portada (`pages/index.astro`, bloque «Sobre la guía») enlaza a `/midnight/talentos/`, `/midnight/rotacion/` y `/midnight/bis/`. Motivo: «hunter bm bis» y similares, 234 impresiones y 0 clics.
- **GA4, tiempo por página** (`MainLayout.astro`): `gtag('set', {page_location, page_title, content_group})` antes del `page_view`, para que todos los eventos (user_engagement, scroll, kofi_click…) usen la misma ruta limpia `/<versión>/<pestaña>`. Antes el tiempo de lectura caía en la URL real con barra final y GA4 daba 0-20 s por página. Probado: `gtag('config')` repetido NO lo arregla; `set` sí.
- **GA4, navegador de la app de TikTok**: si el agente de usuario es de TikTok (`musical_ly|BytedanceWebview|TikTok|trill_`), no hay `utm_` y se llega desde fuera, se añade `utm_source=tiktok&utm_medium=social&utm_campaign=navegador-app` al `page_location`. Separa en GA4 la bio (`campaign=bio`) del resto de TikTok (`navegador-app`).
- **RestedXP en Talentos de Forever**: `RecomendacionRestedXP.astro` admite `seccion="talentos"` (texto propio con el 10 % de descuento; `lugar` = `talentos-banner`/`talentos-boton`); en `TalentosForever.astro`, bajo el aviso «¿Estás subiendo de nivel?».

## 2026-11-18 — Enlace corto /tiktok y etiquetas utm en GA4
- `public/tiktok/index.html`: redirección (meta refresh + `location.replace`) de `guiahunterbm.com/tiktok` a `/forever/?utm_source=tiktok&utm_medium=social&utm_campaign=bio`, para la bio de TikTok. `noindex` y fuera del sitemap (es un archivo de `public/`, no una página de Astro). Para cambiar el destino, editarlo ahí (dos sitios).
- `MainLayout.astro`: `page_location` del `page_view` ahora añade `location.search`. Antes se mandaba solo la ruta limpia y GA4 perdía las etiquetas `utm_*` (cualquier campaña salía como «directo»).
- `PENDIENTES.md` (nuevo): lista viva de tareas tras el análisis del 18-11 (`informes/analisis-2026-11-18.pdf`); enlazado desde `CLAUDE.md`.

## 2026-11-18 — Botón de RestedXP en la barra superior
- `BotonRestedXP.astro` (enlace de afiliado, `rel="sponsored"`, GA4 `afiliado_click` con `lugar`) en `RealmSwitch.astro`, antes del Ko-fi: en Midnight y Forever.
- Diseño propio: píldora azul noche con borde degradado cian→azul→violeta, logo de RestedXP (recortado con sharp de su banner de afiliado 728×90 → `public/brand/restedxp-logo.webp`, 64 px), «Rested**XP**» con XP en cian, etiqueta «Leveling» y un brillo que cruza cada 7 s (sin él con `prefers-reduced-motion`). Colores `--rxp*` en `tokens.css`; estilos en el bloque «RESTEDXP» de `marca.css`.
- Móvil: sin etiqueta ≤900 px, más pequeño ≤600 px y solo el logo ≤400 px.
- Ko-fi rediseñado a juego con RestedXP (en todos los sitios: barra superior, menú móvil, footers, portada, Coaching): píldora oscura `--kofi-deep` con borde degradado dorado→naranja→rojo (`--kofi-gold`, `--kofi`, `--kofi-heart`), brillo exterior y el mismo destello (`mk-rxp-brillo`) a los 5,5 s para no coincidir con el de RestedXP. Hueco del asa de la taza en `--kofi-deep`.
- Etiqueta del botón de la barra superior: «10% de descuento» en vez de «Leveling» (confirmado por Mishuko).
- Menú móvil (`TabBar.astro`): la fila de abajo se divide en dos (`.mk-sheet__apoyo`): RestedXP (logo + nombre) | Ko-fi «Apóyame» (nueva prop `texto` en `BotonKofi.astro`).
- Barra del menú móvil más visible: «Menú · <versión>» en vez de «Secciones · …» (en `text2`), fondo con un 9 % del color de marca y borde al 70 %. Primera visita: dos destellos a los 1,2 s (`.is-hint`, guardado en `localStorage` `mk-menu-visto`; sin animación con `prefers-reduced-motion`).
- Logo rehecho desde el banner reescalado x4 con Real-ESRGAN: 128 px (antes 64 px recortado del banner original).
- Leveling Forever: `RecomendacionRestedXP.astro` rehecho y subido arriba (tras los 4 hitos, antes de «Hoja de ruta»): banner oficial de afiliado 728×90 del dragón (`public/brand/rxp-rutas.webp`, reescalado x4 con Real-ESRGAN y guardado a 1456×180 para que no se vea pixelado; nombre y clase sin «banner» porque los bloqueadores de anuncios lo ocultaban), texto, botón «Ver RestedXP» y aviso de afiliado. GA4 `afiliado_click` con `lugar` `leveling-banner`/`leveling-boton`. Fuera el bloque antiguo (`.lv-addon*`) del final de Consejos; estilos nuevos `.lv-rxp*` en `forever.css`, colores `--rxp-text*` en `tokens.css`.

## 2026-11-18 — Editor local de Forever (fases 1 y 2) + RestedXP en Leveling
- **Editor local** (`scripts/editor-local/`): solo con `npm run dev`. `integration.mjs` (integración de Astro): inyecta `cliente.js` solo si `command === 'dev'` y crea `/__editor/buscar|guardar|color` en `astro:server:setup` (no existen en el build ni en la web). Solo POST desde 127.0.0.1/::1 con Host/Origin localhost, `X-Editor-Local: 1` y JSON; solo escribe en `forever-*.json`, `faq-forever.json` y `src/content/forever/paginas/*.md` (fuera los generados: talentos, mascotas, objetos).
  - Texto: el navegador manda el texto del bloque pulsado (y de sus padres); el servidor renderiza cada cadena con `md()` (vía `ssrLoadModule`) y busca la que coincide. Guarda cambiando solo ese literal del archivo (respeta formato, CRLF y números como `5.0`); si el texto sale varias veces cambia la aparición de esa ruta y comprueba que nada más cambie. En `.md` valida el YAML antes de escribir (si se rompería, avisa). Si el mismo texto está en varias pestañas, solo se cambia en los archivos de la pestaña abierta.
  - Color de palabra: nueva marca `[c=marca|ambar|violeta|oro|verde|rojo]texto[/c]` en `markup.ts` (clases `.txt-c--*` al final de `marca.css`).
  - Color de bloque: `src/content/data/forever-colores.json` (`{ tab: { selector: color } }`) → `ColoresForever.astro` (en `PaginaForever`) pinta borde izquierdo, títulos y `th` con la variable de la marca. Selectores validados con regex (`#id > tag:nth-of-type(n)…`), sin inyección. Si cambia la estructura de la página, un color puede dejar de aplicarse.
  - Fichas en `<dialog>` (mascotas, Top 5): `showModal()` las pone por encima de todo, así que los botones del editor se mueven dentro del dialog abierto (`MutationObserver` sobre `open`) y se pueden editar sus textos; Esc en el cuadro de texto no cierra la ficha.
  - Enlaces: `[texto](https://…)` o `[texto](/ruta/)` en `markup.ts` (externos con `target="_blank" rel="noopener"`; solo http(s) o rutas internas) y las URL sueltas se vuelven clicables. Botón «Enlace» en el editor.
  - Botón «Habilidad»: buscador (sin tildes) de `spells.json` con icono (`/__editor/hechizos`); inserta `[[Nombre]]` o `{{Nombre}}` (icono grande) y, si había texto seleccionado distinto, `[[Nombre>texto]]`.
  - Arrastrar para seleccionar y soltar fuera del cuadro ya no cierra la ficha (se anula ese clic). Al guardar se apunta en `sessionStorage` (`ed-volver`) la ficha abierta (`data-*-ficha` visible → pulsa su `data-*-abrir`), su scroll y el de la página, y se vuelve a abrir tras recargar.
  - Botón «Publicar»: `/__editor/publicar` → entrada opcional en `changelog.json` (texto del visitante + « en [pestaña]», `version: forever`) → `npm run build` (si falla, deshace la entrada y no publica) → `git commit` **solo** de los archivos del editor → abre `publicar.bat` en otra ventana. Esos commits («Editor local: cambios de contenido…») no llevan entrada en este historial.
- **Leveling Forever**: `RecomendacionRestedXP.astro` (enlace de afiliado, `rel="sponsored"`, evento GA4 `afiliado_click`) al final de la sección de tramos; estilos `.lv-addon*` en `forever.css`.

## 2026-11-18 — Forever: Ta'shkal como #0 del Top 5 de mascotas
- Gato secreto descubierto el 16-11-2026 (hilo de Petopia t=27409; Icy Veins). Datos de Wowhead Forever es-ES: PNJ **268231**, «Escaped Experiment», nivel 58 (Normal), felino, **Ataque más rápido VII** (vel. 1.00), Monte Hyjal (zona 616; coords 26.4-26.6, 64.4-65.4). Habilidades del PNJ en Wowhead: Acechar y Pavor (`viene`). Se invoca en el farol «Lonely Lantern» con la **Figurilla de gato corrupta** (objeto 276909, charcas de sangre vil de Felblood Scar). Al domarlo pasa a llamarse «Felino».
- `forever-mascotas-top5.json`: nueva entrada `puesto: 0` al principio (rareza «Secreto», `exclusivo`). Mapa: `classicplus/maps/eses/original/616.jpg` de zamimg (la ruta `classic` no tiene Hyjal; `mapa` admite URL).
- Retrato `public/pets/tashkal.webp`: cabeza ilustrada que pasó Mishuko (ChatGPT, fondo blanco 1254 px). Fondo quitado con relleno desde los bordes (no toca colmillos ni ojos), recortada en medallón de 284 px sobre fondo vil, con aro verde vil y filo naranja (sharp). Modelo 3D de Wowhead: displayId 9230.
- Trato especial del #0: rango y velocidad en verde de la marca, aura vil que late detrás del retrato (`t5-aura`, se quita con `prefers-reduced-motion`), ficha con brillo exterior y bloque de velocidad como el dorado de la #1 pero en verde. Roles: PvP, Mazmorras y Leveo.
- Rejilla del Top 5: 3 columnas fijas desde 901 px (6 tarjetas = 3 y 3).
- SEO: título «Mejores mascotas Hunter WoW Forever: Top 5 y Ta'shkal», descripción con «gato secreto de Hyjal» y 1,0 s, H3 e índice con Ta'shkal, 2 preguntas nuevas en `faq-forever.json` (cómo se consigue Ta'shkal, dónde está la Figurilla de gato corrupta) que salen en el bloque visible y en `FAQPage`. Enlace al TikTok: lo pone Mishuko.
- `MascotasTop5.astro`: texto de intro con el #0 e insignia `t5-badge--secreto`. `forever.css`: estilos `.t5-card--0`/`.t5-ficha--0` (verde de la marca, etiqueta «Nuevo · Secreto»). `seo.ts`: `ItemList` numera por orden (`i + 1`) porque schema.org empieza en 1. `faq-forever.json`: mención de Ta'shkal en «mejor mascota».

## 2026-11-17 — Coaching de Forever con precios públicos
- `SeccionCoaching.astro`: nuevo campo `precios` en `TEXTOS` (Midnight `null` = sigue «Consulta el precio conmigo en Discord»; Forever con precios). Forever enseña Sesión individual 25 € (≈ 27 USD) y Coaching Pro 79 €/mes (≈ 86 USD al mes), la etiqueta «Precio de lanzamiento · 5 plazas al mes» y los botones «Reservar por Discord». Estilos `.price-launch`, `.price-period`, `.price-usd`.
- No se menciona la pestaña oculta `errores`: solo existe en Midnight.

## 2026-11-16 — Forever: «Dónde domesticar cada habilidad» en fichas con mapa
- `#pf-domesticar` (`MascotasForever.astro`): las 23 tarjetas largas pasan a una cuadrícula de tarjetas pequeñas (icono, nombre, «Solo <familia>» con candado o «Todas las familias», nº de rangos) en «Habilidades comunes» y «Habilidades propias de cada familia». El bloque del instructor sigue igual, debajo de las comunes.
- Al pulsar, ficha en `<dialog>` como la del Top 5 (reusa `.t5-dlg`, `.t5-ficha__head/__nav`, `.t5-x`, `.t5-map`, `.t5-copy`): descripción, selector Alianza/Horda (uno por ficha, todos sincronizados, recuerda `fv-faccion` en `localStorage`), los rangos con sus bestias como antes y Anterior/Siguiente (también flechas; Esc cierra). Evento GA4 `domesticar_ficha`.
- SEO: las 23 fichas se pintan en el servidor (ocultas en el `<dialog>`), con nombres de bestias y zonas en el HTML. Solo el mapa se dibuja con JS, con los datos en `<script type="application/json" id="pf-mapas">` (avistamientos agrupados a 1 punto de mapa para pesar poco).
- Anclas: `#pf-<habilidad>` (ids en las tarjetas) abre su ficha al cargar, con `hashchange` y al pulsar enlaces internos (las tarjetas de familia); la ficha abierta pone su `#pf-<id>` en la URL (replaceState) y lo quita al cerrar.
- «Ver en el mapa» por bestia: mapa de zamimg classic es-ES con avistamientos (puntos) y hasta 3 pines; cada pin copia `/way <zona> x y <nombre>` para TomTom. Sin coordenadas (mazmorras, zonas sin imagen en zamimg) no sale el botón.
- `scripts/gen-forever-mascotas.mjs`: guarda por bestia `mapa` (id de zona de zamimg), `zonaMapa` (nombre es-ES del mapa: a veces no es la zona de Petopia, p. ej. Trabalomas → Alterac), `puntos` y `pines` (3 grupos por k-medias, ajustados al avistamiento real más cercano), todo del mismo tooltip de Wowhead Forever (`nether.wowhead.com/forever/tooltip/npc/<id>`, `map.zone`/`map.coords`). Comprueba con HEAD que zamimg tenga la imagen del mapa. Va despacio (0,6 s entre peticiones, caché por NPC y zona). Añadida Moonglade (493) a `ZONA_ID`; nombres sin traducir de Wowhead (`[Vale Screamer]`) se quedan sin corchetes. Fecha de `fuente` automática.
- Al regenerar, Petopia ya tenía más rangos descubiertos: cambian algunas bestias (rangos intermedios/máximos de Telaraña, Veneno de escórpido, Aliento de relámpagos, Desgarro salvaje, Desgarre de tendón, Desmembramiento, Nube de polvo, ¡Mío!, Chirrido desmoralizador, Mordedura, Zarpa, Pavor) y Explosión sónica (murciélago) ya tiene bestias.
- CSS: bloque «Dónde domesticar» en `forever.css` (`.pf-grid`, `.pf-card*`, `.pf-dlg`, `.pf-ficha*`, `.pf-mapbtn`, `.pf-mapa`); fuera `.pf-ab*` y `.pf-taming-top`. Móvil: cerrar, Anterior/Siguiente, «Ver en el mapa» y copiar ≥ 44 px.
- Arreglo (móvil): la X de la ficha no cerraba y enseñaba el tooltip de la habilidad. El `touchstart` del tooltip de `bm-guide.js` hace `preventDefault` en todo lo que tenga `data-name`, y la cabecera lo tenía. Ahora el tooltip va solo en icono y nombre (`.pf-ficha__id`); ningún botón de la ficha queda dentro de un `[data-name]`.

## 2026-11-16 — SEO: imagen propia por pestaña, datos estructurados y búsquedas de Leveling y Mascotas
- Análisis de Search Console (9-15 nov): Forever trae casi todos los clics; Mascotas con 1.014 impresiones y CTR 1,9 %; Leveling y Rotación de Forever sin impresiones (pendientes de indexar).
- Imágenes por pestaña: `scripts/og-images.mjs` (reescrito) genera en `public/og/<versión>/<pestaña>` el `.jpg` 1200×630 (og:image/twitter) y `-1x1`/`-4x3`/`-16x9.webp` (JSON-LD, las tres proporciones que pide Google), con todo centrado para que el recorte de la miniatura de Google no corte nada (antes el logo iba a la izquierda y el texto a la derecha). Mascotas de Forever lleva los 5 retratos del Top 5 (el #1 en el centro); Leveling, carcaj/armas; Forever usa iconos HD locales y Midnight el logo. Portada en `public/og/portada*`. `og-image.png`/`og-forever.png` se dejan (respaldo de `OG`).
- `seo.ts`: `ogImagenes(realm, tab)` (si falta la imagen usa la de la versión); `MainLayout` la usa con `defaultTab`. Article con `image` (3 proporciones), `datePublished` (primera entrada del changelog, `firstChangeDate` en `changelog.ts`), `isPartOf` y autor con `sameAs` (YouTube y TikTok). Mascotas de Forever: `ItemList` del Top 5. Robots: `max-snippet:-1, max-video-preview:-1`.
- General de Forever: título acortado a «Guía Hunter BM WoW Forever: Cazador de Bestias» (Google lo cortaba en «(B…»). Migas de pan: el 2.º nivel se llama solo «WoW Forever» / «Midnight» (antes «guía hunter bm › guía hunter bm wow forever»).
- Títulos/descripciones de Forever: Talentos («Mejores talentos…»), Rotación (opener), Mascotas («Mejores mascotas… Top 5 pets del Cazador»), Leveling (munición, flechas, carcaj, bolsa de munición, pets).
- Preguntas nuevas: Leveling (`forever-leveling.json`: dónde conseguir carcaj, bolsa de munición, para qué sirven, mejor munición, mejor pet para subir) y Mascotas (`faq-forever.json`: mejor mascota, mejor pet para subir, dónde domesticar a Diente partido).
- Encabezados: «Las 5 mejores mascotas para Hunter BM en WoW Forever» (`MascotasTop5.astro`), «Mejores mascotas para subir de nivel» y «Mejor munición, carcaj y bolsa de munición» (`LevelingForever.astro`); tarjeta de Mascotas en General.

## 2026-11-16 — Coaching: Ko-fi en «¿Te ha servido la guía?» y etiqueta de Coaching Pro
- `SeccionCoaching.astro` (Midnight y Forever): la tarjeta «¿Te ha servido la guía?» tiene un tercer punto (apoyar en Ko-fi) y el botón `BotonKofi` debajo de «Escríbeme por Discord» (`.coach-tier__acciones`, evento `kofi_click` con `lugar` = `coaching-<versión>`). Textos retocados a petición de Mishuko.
- Etiqueta «Popular» de Coaching Pro: ya no va en `position: absolute` con `top: -12px` (en Forever el `clip-path` de la tarjeta la cortaba y salía del recuadro dorado); ahora va dentro, arriba a la izquierda, antes del título.

## 2026-11-16 — Botón de apoyo en Ko-fi
- Botón discreto «Invítame a un café» → `https://ko-fi.com/mishuko` en el footer de Midnight y Forever (a la derecha; centrado debajo en móvil) y bajo la línea final de la portada. Sustituye a la franja descartada `ApoyoMishuko.astro` (Macros, 2026-11-15): Mishuko quería solo un botón.
- No se carga el widget de Ko-fi (`Widget_2.js`): enlace propio que copia el botón oficial de Ko-fi para que se reconozca (Mishuko: un botón con los colores de la web pasaba desapercibido). Píldora naranja (`--kofi` en `tokens.css`, igual en todas las versiones), taza blanca con corazón en SVG en línea, texto blanco en negrita sin mayúsculas. Al pasar el ratón se aclara, sube y la taza se inclina (sin movimiento con `prefers-reduced-motion`).
- También en la barra superior de las guías (versión pequeña «Apóyame» junto al selector Midnight | Forever; en móvil ≤600 px solo la taza) y a todo lo ancho en el menú móvil, debajo de Coaching y Cerrar.
- Evento GA4 `kofi_click` con `lugar` (`footer-midnight`, `footer-forever`, `portada`, `cabecera-<versión>`, `menu-movil-<versión>`) para ver cuál funciona.
- Archivos: `src/components/BotonKofi.astro`, `GuideContent.astro`, `GuideForever.astro`, `RealmSwitch.astro`, `TabBar.astro`, `src/pages/index.astro`, bloque «APOYO KO-FI» en `marca.css`, `--kofi*` en `tokens.css`.

## 2026-11-16 — Forever: retratos en medallón del Top 5 de mascotas
- Retratos = medallones con las cabezas ilustradas que pasó Mishuko (tira de 5 con aro dorado). Del original solo se toma la ilustración de dentro del aro (r 123,5 px); el aro se dibuja nuevo con SVG (degradado metálico, dorado en la #1 y verde de la marca en el resto, con borde oscuro y brillo interior) más una viñeta interior. Así no hay cortes donde el pelo tapaba el aro original. La tira venía achatada en vertical (aro 135 × 127,5 px): se corrige al recortar. 284 px con transparencia en `public/pets/<id>.webp`.
- Se probó dejar asomar por encima del aro orejas/melena, pero quedaban puntas sueltas: descartado.
- `.t5-port` solo da tamaño (`--s`: 132 px tarjeta, 100 px ficha, 80 px en pantallas bajas), sombra (brillo dorado en la #1) y salto al pasar el ratón. Ficha comprobada sin scroll a 1024×768.

## 2026-11-16 — Forever: Top 5 mascotas (estilo Pokédex) en Mascotas
- Sección `#pf-top5` al principio de `/forever/mascotas/` (primera del índice): 5 tarjetas (#1 → #5) con filtro por uso (Leveo, Mazmorras, PvP, Tanqueo AoE) y ficha en `<dialog>` con Anterior/Siguiente (también flechas del teclado): retrato (icono de familia), rareza y nivel, enlace al modelo 3D de Wowhead, mapa de la zona (zamimg classic es-ES) con todos los avistamientos en puntos y los principales como pines (pasar el ratón / tocar = coordenadas), reaparición y consejo, velocidad de ataque destacada (cifra grande, barra y golpes por minuto; sin salud/armadura/daño de familia, a petición de Mishuko), dieta, habilidad que enseña al domesticarla, qué enseñarle (sin repetir lo que ya trae), por qué es top y cuándo usarla. Evento GA4 `mascota_ficha`. El tooltip propio (`#tooltip`) se mueve dentro del modal mientras está abierto.
- Datos en `src/content/data/forever-mascotas-top5.json`. Nombres, nivel, zona y coordenadas de Wowhead Forever es-ES; velocidad y habilidad al domesticar de Petopia Forever. Nombres oficiales distintos de los del guion del vídeo: Broken Tooth = **Diente partido**, The Rake = **El Rastrillo**, Slavering Worg = **Lupo esclavizante**, Spiteflayer = **Escupetripas** (no «Despellejador»). Isla de Zephras no tiene mapa en Wowhead: Mishuko pasó una captura del juego, recortada a 3:2 en `public/maps/isla-de-zephras.webp` (`mapa` admite número de zamimg o ruta local). Melenaniebla en 60.0, 33.3 (RareScanner, Mishuko), bajo las Ruinas de Ban'Aethal; como el mapa está recortado, el pin lleva `mx`/`my` (posición en la imagen) además de las coordenadas del juego. Respawns aproximados (Wowhead no los da); Melenaniebla 15 min - 1 h (dato de Mishuko). Ficha en 2 columnas (izquierda: retrato, insignias, mapa y caza; derecha: velocidad, dieta, habilidades y análisis) con Anterior/Siguiente abajo. En escritorio cabe sin scroll: el mapa encoge con la altura de la pantalla (`max-width: calc((100dvh - 520px) * 1.5)`, centrado) y con `max-height: 720px` todo se compacta (comprobado de 1100×650 a 1920×950). Se probó una versión de 3 columnas y Mishuko prefirió esta. La ficha se centra con `position: fixed; inset: 0; margin: auto` (el reset global quitaba el margen del `<dialog>`).
- Retratos: miniatura del modelo de cada bestia (zamimg `modelviewer/classicplus/webthumbs/npc/<displayId % 256>/<displayId>.webp`, displayId sacado de la página de Wowhead Forever) guardada en `public/pets/<id>.webp`; sustituyen al icono de familia en tarjeta y ficha.
- Copiar al pulsar: `/tar <Nombre>` junto a «Ver modelo 3D» y cada coordenada copia `/way <Zona> <x> <y> <Nombre>` para TomTom (botones `.t5-copy[data-t5-copiar]`, aviso «Copiado»; `navigator.clipboard` con respaldo `execCommand`). Para que siga cabiendo sin scroll, el mapa en escritorio usa `calc((100dvh - 565px) * 1.5)` (comprobado 1024×768 y 1366×657).
- Archivos: `src/components/forever/MascotasTop5.astro`, `MascotasForever.astro`, bloque «TOP 5 MASCOTAS» en `forever.css`, `changelog.json`, `public/pets/`, `public/maps/`.

## 2026-11-15 — SEO on-page, menú móvil y lectura en móvil
- **Nombres:** títulos con «Cazador de Bestias» (lo más buscado); subtítulo del H1 de Midnight con «Maestro de bestias»; descripción de General y portada con ambos; `alternateName`/`about` del JSON-LD con los dos; `og:locale:alternate` es_MX. Forever mantiene «Dominio de bestias» (nombre del árbol en Classic) y sus títulos de pestaña pasan de «Beast Mastery Hunter» a «Hunter BM».
- **Preguntas frecuentes:** `src/components/Faq.astro` (`realm`, `tab`, `titulo`) al final de cada pestaña + `FAQPage` en `guideJsonLd` (seo.ts, `FAQ[realm][tab]`). Textos en `src/content/data/faq-midnight.json` y `faq-forever.json` (solo información que ya está en la guía). Leveling de Forever mantiene su propio FAQ.
- **Tablas:** Midnight: resumen de builds en Talentos (+ nota de que la rotación/opener de Dark Ranger están en desarrollo), BiS por ranura plegable, especializaciones de mascota como `<table>` real. Forever: `TablaForever.astro` (plegable «Ver en tabla», generada de los mismos JSON) en Talentos, Stats, Mascotas y Rotación.
- **Builds de Midnight en el HTML:** `SeccionTalentos.astro` las pinta en el servidor (para buscadores); `renderBuilds` de bm-guide.js las vuelve a pintar igual y añade los enlaces de Wowhead. Si cambias el marcado, cambia ambos.
- **Un solo H1 por página:** Coaching y Simulación pasan a H2 (`.mk-h-intro`, mismo aspecto).
- **Menú móvil (≤900 px):** `TabBar.astro` añade barra inferior (`.mk-dock`) que abre un panel desde abajo (`.mk-sheet`) con iconos del juego, cambio de versión, Coaching y botón «volver arriba»; la barra de pestañas superior se oculta en móvil. Estilos «MENÚ MÓVIL» en `marca.css`.
- **Cabecera compacta en móvil** y «Últimos cambios» plegable (`<details>`, se cierra en móvil antes de pintar). Aviso de Forever: «Recién lanzado» (sustituye los avisos de la beta a nivel 30 en cabecera, General, Stats, Talentos, BiS y Leveling).
- **Lectura en móvil:** bloque «LECTURA EN MÓVIL» al final de `marca.css` (texto 16 px, secundarios 14,5 px, etiquetas ≥12,5 px, tablas 15 px, botones ≥44 px). Entrada de página más rápida (`mk-rise-soft`).
- **Portada móvil:** las dos tarjetas lado a lado en una pantalla; se quita el enlace extra «O ve directo al leveling» de `realms.ts`.
- **Forever General:** bloque «Lo esencial en 30 segundos» (`esencial` en `forever-general.json`). Rotación con índice `IndiceForever`.
- **Arreglos:** orden de Stats AoE de Midnight (Versatilidad 5.ª, Celeridad 6.ª); «Perneras en espiral de víbora merodeadora» en BiS; alt descriptivos en BiS, consumibles, Simulación y Coaching.
- Pendiente: imagen de «Talentos por Boss» cargada desde `imgs.search.brave.com` (cambiarla por una propia).
- Arreglo (después del primer commit): la barra del menú móvil pasa a ir pegada al borde inferior y a todo el ancho; su entrada es solo de opacidad (antes subía 24 px y, si la animación no llegaba a ejecutarse —pestaña en segundo plano, navegador de TikTok/Instagram—, se quedaba medio fuera de la pantalla).

## 2026-11-15 — Forever: pestaña Stats (BiS preparada, sin publicar)
- `/forever/estadisticas/` con contenido (deja de ser `noindex` y entra en el sitemap al existir su `.md`). **BiS sigue «en preparación»** por decisión de Mishuko: el componente y los datos están hechos pero sin `src/content/forever/paginas/bis.md`; para publicarla basta con crear ese `.md` (`tab: bis`, `bloques: []`). Datos de guías de Forever (Icy Veins, wow.gg, Mobalytics, Timesaver, wowtbc.gg, WoWVendor), sin citarlas en la web. Se avisa de que son **provisionales** (beta hasta nivel 30).
- Stats: `StatsForever.astro` + `src/content/data/forever-estadisticas.json` (cabecera con datos, aviso, prioridad en 6 tarjetas numeradas `st-rank`, leveling / nivel 60 en columnas `gn-col`, notas de mascota y arma de melé, «Sigue con la guía»). Estilos «STATS» en `forever.css`.
- BiS: `BisForever.astro` + `src/content/data/forever-bis.json` (a mano: pre-raid 60 en tarjetas por ranura `bf-slot-card` con borde del color de calidad, arma a distancia por nivel Alianza/Horda, consumibles, encantamientos). Nombres es-ES, calidad e icono en `forever-objetos.json`, **generado** con `node scripts/gen-forever-objetos.mjs` (Wowhead Forever es → Classic es → nombre inglés si no hay traducción). Enlaces a Wowhead Forever es con icono propio (`data-wh-icon-added`). Estilos «BIS Y CONSUMIBLES» en `forever.css`; colores de calidad `--q-*` en `tokens.css`.
- `estado` de Forever en `realms.ts` incluye stats. Entrada en `changelog.json` (solo Stats).

## 2026-11-15 — Forever: pestaña Macros
- `/forever/macros/` con contenido (deja de ser `noindex` y entra en el sitemap al existir `macros.md`). 15 macros en 4 grupos (esenciales, daño, mascota, utilidad), sacadas de guías de Forever (Warcraft Tavern y RankedBoost; sin citarlas en la web, regla de Forever).
- Diseño del resto de Forever (`lv-*`/`gn-*` + bloque «MACROS» en `forever.css`, clases `mf-*`): cabecera con 4 datos, índice, «Cómo crear una macro» en 4 pasos con icono, caja de idioma y una sección por grupo con tarjetas de 2 columnas (icono de la habilidad con tooltip, etiqueta, código y botón «Copiar» con el estilo dorado de «Guardar imagen» de Talentos: reutiliza `.tc-shot`/`.tc-shot-wrap`; evento GA4 `macro_copiar`). Las tarjetas usan `subgrid` (4 filas: cabecera, texto, código, nota) para que el código quede a la misma altura en cada fila. Texto y nota de las tarjetas sin tooltips (`plano()`: `[[Hechizo]]` → negrita). No usa `.macro-card` de Midnight.
- Selector **Inglés / Español** del cliente: cada `pre` lleva `data-en` / `data-es` y el script cambia el código de todas (recuerda la elección en `localStorage` `fv-macro-idioma`). Por defecto inglés.
- Para añadir macros: un bloque más en `src/content/data/forever-macros.json` (`hechizo` = icono; `desc`/`tip` con `[[Hechizo]]` y `` `código` ``; el componente falla el build si un hechizo no está en `spells.json`).
- Se descarta la franja de donativo Ko-fi (`ApoyoMishuko.astro`, que estaba sin commit): Mishuko no la quiere.
- `estado` de Forever en `realms.ts` incluye macros. Entrada en `changelog.json`.
- Archivos: `src/components/forever/MacrosForever.astro`, `src/content/data/forever-macros.json`, `src/content/forever/paginas/macros.md`, `GuideForever.astro`.

## 2026-11-15 — Forever: «Guardar imagen» de los talentos
- Botón «Guardar imagen» en la barra de la calculadora (todas las builds: Raid, Leveling con su nivel del deslizador, Calculadora; también en la pestaña Leveling). Descarga un PNG 2160×~1660 (`talentos-forever-<build>-<reparto>.png`) dibujado en canvas (no captura del DOM): 3 árboles con fondos, flechas, iconos y rangos, y el diseño de las stories de TikTok (IDENTIDAD.md: fondo negro verdoso, lima, Barlow Condensed, esquinas cortadas, rayas y logo difuminado): cabecera con logo y «GUÍA HUNTER BM», chip con el nombre de la build, reparto y nivel, pie con botón lima «GUIAHUNTERBM.COM/<ruta>» y @mishuko.wow. Evento GA4 `talentos_imagen`. Botón destacado en dorado (como `.gn-banner__btn`): icono de cámara (SVG en línea), más grande, resplandor dorado (en `.tc-shot-wrap`, porque el `clip-path` recorta el `drop-shadow` del propio botón) y un brillo que lo recorre cada 3 s (sin animación con `prefers-reduced-motion`).
- En lima aunque Forever sea turquesa (las stories van en lima). Paleta fija en el JS (el canvas no lee `var()`). Iconos/fondos de zamimg con `crossOrigin` (mandan `Access-Control-Allow-Origin: *`).
- Archivos: `public/scripts/forever-talentos.js` (bloque «IMAGEN»), `src/components/forever/CalculadoraTalentos.astro` (iconos y fondos en `FV_TALENTOS`, `.tc-actions`), `src/styles/forever.css`.

## 2026-11-15 — Forever: calculadora de talentos editable (a9cf4b5)
- Pestaña Talentos: tercer botón «Calculadora» junto a «Raid y mazmorras» y «Leveling (con orden)». Árbol vacío donde se suman y quitan puntos con las reglas clásicas (5 puntos por fila, prerequisito al máximo, 51 máx.; no deja quitar un punto que rompa un talento superior). Clic +1, clic derecho / Mayús+clic −1; teclado Enter/+ y −/Supr; móvil: tocar +1, mantener pulsado −1 y botón «Quitar puntos». «Vaciar todo», × por árbol, puntos restantes. Lo montado se conserva al cambiar de build y volver.
- Solo en Talentos: prop `calculadora` de `CalculadoraTalentos.astro` (Leveling no la pasa). El JS trata la build `editable`; el resto siguen en solo lectura.
- Archivos: `src/components/forever/{CalculadoraTalentos,TalentosForever}.astro`, `public/scripts/forever-talentos.js`, `src/styles/forever.css`.

## 2026-11-14 — General de Forever rediseñada y Leveling destacado
- General (`/forever/`): el contenido pasa de `mecanicas.md` (queda solo con título) a `src/content/data/forever-general.json`, pintado por `GeneralForever.astro` con el diseño de Leveling (clases `lv-*` + bloque "GENERAL" en `forever.css`): resumen con 4 datos, banner a Leveling, índice, qué cambia (tarjetas con etiqueta Nuevo/Cambia), qué hereda la mascota (4 cifras), puntos fuertes/débiles, 4 mecánicas, razas en tarjetas (facción y «Recomendada») y «Sigue con la guía».
- Talentos (`/forever/talentos/`) con el mismo diseño: `TalentosForever.astro` + `src/content/data/forever-talentos-guia.json` (resumen con 4 datos, banner a la build de leveling, índice, calculadora, talentos clave en dos columnas con icono, puntos flexibles en tarjetas con etiqueta «Cuándo» y rangos entrenables). `talentos.md` queda solo con el título. «Rangos entrenables» ya **sin precios** (están en Leveling → Instructor).
- Mascotas (`/forever/mascotas/`) con el mismo diseño: cabecera con 4 datos, banner a «Mascotas para subir», índice, aviso, «Cómo enseñar» en 4 pasos con icono y secciones con separador (familias, dónde domesticar). Textos en `src/content/data/forever-mascotas-guia.json`; `mascotas.md` queda solo con el título; `MascotasForever.astro` pinta también la cabecera.
- Leveling: «Habilidades que debe tener» 2 por fila y «Consejos» 3 por fila (1 en móvil); «Armas» al final, oculta: solo se ve el aviso «En construcción» (`armas.enConstruccion: true` en el JSON; ponerlo a false para mostrar la tabla).
- Mascotas: selector Alianza/Horda con icono de estandarte y el color de cada facción.
- Coaching de Forever con el diseño nuevo: reglas `#tab-coaching` en `forever.css` (solo se carga en Forever; Midnight no cambia).
- Índice de página compartido: `IndiceForever.astro` (botones dorados, también en Leveling).
- Pestaña Leveling justo después de General con etiqueta «Nuevo» (`nuevo: true` en `tabs.ts`, `.mk-tab__new` en `marca.css`).
- Portada: la tarjeta pasa de `<a>` a `<div>` con enlace que la cubre (`.pt-card__link`) para poder llevar un enlace secundario (`extra` en `realms.ts`): Forever → «O ve directo al leveling 1-60».
- Archivos: `GeneralForever.astro`, `IndiceForever.astro`, `forever-general.json`, `mecanicas.md`, `GuideForever.astro`, `LevelingForever.astro`, `tabs.ts`, `TabBar.astro`, `marca.css`, `forever.css`, `realms.ts`, `index.astro`, `portada.css`.

## 2026-11-14 — Leveling 1-60 de Forever
- Nueva pestaña `/forever/leveling/`: índice (`INDICE` en el componente), 4 hitos (10/25/40/60), hoja de ruta por tramos (1-10 … 50-60) con selector y campo «¿Qué nivel eres?» (recuerda el nivel en `localStorage`), y en cada tramo talentos, munición y carcaj, mascota y claves. Después: «Instructor: qué comprar y qué no»: las 121 habilidades y rangos del instructor por nivel (lista y precios de Mishuko; iconos y descripciones de los tooltips de Wowhead Forever es-ES), clasificadas en Cómpralas / Opcionales / Sáltatelas con su motivo, filtro, totales (todo, recomendado y ahorro) y, en cada tramo, el coste de lo recomendado. Precios: un número suelto = cobre a nivel 1, plata hasta el 30 y oro desde el 32; dos números = plata y cobre hasta el 28, oro y plata desde el 40, la calculadora de talentos con la build de leveling ya elegida (`CalculadoraTalentos build="leveling" solo`: props nuevos, `solo` quita las demás builds y el selector; el JS lee `data-tc-inicial`), escalera de munición, tablas de munición especial y carcajes, mascotas recomendadas, habilidades de mascota, cuándo cambiarla y consejos.
- Datos en `src/content/data/forever-leveling.json`. Los talentos por tramo salen solos del `orden` de la build `leveling` (`forever-builds.json`); familias de `forever-mascotas.json`. Munición y carcajes: tooltips de Wowhead Forever es-ES (`nether.wowhead.com/forever/tooltip/item/<id>?locale=6`), enlaces a `wowhead.com/forever/es/item=<id>`.
- Nombres corregidos a mano (Wowhead es los trae mal o en inglés): «Flecha con punta de torio» (Wowhead: «Espada con punta de torio»), «Carcaj/Bandolera de Ribbly», «Balas de cañón en miniatura».
- Instructor en 2 columnas (`columns` en `.lv-ins-levels`), totales con texto claro y color legible. Filtros arreglados: `.lv [hidden] { display: none !important }` (las piezas con `display: grid` ignoraban `hidden`). Separador entre secciones (línea con rombo de la marca, `.lv-sec::before/::after`).
- Carcajes: selector centrado con icono «Carcaj (flechas)» / «Bolsa de munición (balas)» que cambia entre dos tablas (`data-q`), cada una con su lista (`municion.carcajes` y `municion.bolsas`, de la lista de carcajes de Wowhead Forever leída en el navegador, 2026-11-14): 13 carcajes y 8 bolsas con origen (vendedor, peletería, misión, botín, Valle de Alterac). Botón «Venta de NPC» → `#sold-by`. Faltriquera de munición pequeña y Faltriquera de pólvora fina fuera: en Forever no tienen fuente conocida. La faltriquera de cuero pesado es solo de peletería. En la hoja de ruta, carcaj y bolsa por separado.
- «Cómo pelear mientras subes» (`combate` en el JSON, **borrador de Claude** para que lo corrija Mishuko): selector Un enemigo / Se te pega / Varios a la vez / Entre combates, pasos numerados con icono y tooltip.
- «Armas a distancia para subir» (`armas`): tabla agrupada por tramo con DPS, origen y botón «Venta de NPC»; las «Mejor opción» resaltadas. Datos de los tooltips de Wowhead Forever es-ES (solo armas con nombre traducido).
- «Preguntas frecuentes» (`faq`): desplegables y JSON-LD `FAQPage` en la propia sección (texto plano, sin mini-formato).
- Orden de secciones: ruta → cómo pelear → instructor → talentos → mascotas → consejos → armas → munición y carcaj → preguntas frecuentes. Tablas en caja cerrada con cabecera dorada y filas alternas.
- «Orden de talentos» de la calculadora (también en Talentos) en columnas: de arriba abajo y luego la siguiente (`columns` en `.tc-order`).
- Estilos en el bloque "LEVELING" de `forever.css` (letra e iconos más grandes que en otras pestañas, a petición de Mishuko). SEO de la pestaña y `estado` de `realms.ts` actualizados.
- Archivos: `LevelingForever.astro`, `GuideForever.astro`, `forever-leveling.json`, `leveling.md`, `forever.css`, `seo.ts`, `realms.ts`, `changelog.json`, `CalculadoraTalentos.astro`, `public/scripts/forever-talentos.js`.

## 2026-11-14 — Ahorro de uso: publicar.bat
- `publicar.bat` (doble clic): `git push` + espera 60 s + `node scripts/indexnow.mjs`. El push lo hace Mishuko; Claude deja el commit hecho.
- `CLAUDE.md`: sección «Ahorro de uso» (revisa Mishuko en local, sin capturas de Claude; sin esperar al deploy).

## 2026-11-14 — Rotación de Forever
- Nueva pestaña Rotación de Forever (`/forever/rotacion/`): 3 ideas clave, lista antes del combate, selector Un objetivo / Área, escalera de prioridades con etiquetas por tipo, línea de tiempo de 36 s (relojes de 6 s, halcones, Aguijón, Tiro automático), inicio del combate en 7 pasos, tarjetas de cooldowns, «Júntalos con» y utilidad. Textos y errores frecuentes en `rotacion.md`.
- Datos en `src/content/data/forever-rotacion.json` (lo pinta `RotacionForever.astro`, que falla en el build si un hechizo no está en `spells.json`). Estilos en el bloque "ROTACIÓN" de `forever.css`.
- «Antes de empezar»: 3 tarjetas con icono grande y tooltip (`antes` en el JSON: `hechizo`, `cuando`, `texto`) y la mascota centrada debajo (`antesMascota`). Hover en iconos (sube y brilla con el color de su tipo) y tarjetas, número grande de fondo en las claves; sin movimiento con `prefers-reduced-motion`.
- Ciclo de 36 s animado (`CicloForever.astro`, uno por modo): reproducir/pausa, reiniciar, x1/x2/x4, reloj, cabezal, piezas que se iluminan al tocar, barras que se rellenan, carga de Puntería y panel «Ahora: pulsa / Siguiente en N s» con una nota por momento (`ciclos.<modo>.notas`). Clic en la línea = saltar a ese segundo. Arranca sola al verse (no con movimiento reducido) y se para fuera de pantalla o al cambiar de modo. Sin JS se ve estática. El script sigue en `RotacionForever.astro` (una sola vez para las dos).
- Área (2 a 7 enemigos): mismo ritmo, Multidisparo (instantáneo) en el reloj 2 y Trampa explosiva cada 30 s con su recarga. 8+ enemigos sin ciclo fijo (nota). Tiro automático cada 3 s (arma 3,0 de ejemplo, `ciclos.velocidadArma`) y **también durante Tiro de puntería** (notas de desarrollo de Blizzard, 16-10-2026: «still fire Auto Shot while casting… Aimed Shot»): esos disparos van en dorado (sin etiqueta, para no distraer) y lo explica una nota bajo la línea. Multidisparo en cuadradito como Puntería. Aguijón también en área (solo en enemigos que duren >15 s), con textura de veneno (rayas y burbujas lentas; quietas con movimiento reducido). Panel «Ahora» de altura fija (2 líneas de nota; en móvil, mínimo 304 px) para que la página no salte. En móvil, columna de nombres estrecha y fija.
- Forever ya no tiene pestaña Opener: el inicio del combate va dentro de Rotación (`TABS_FOREVER`).
- `spells.json`: hechizos nuevos (trampas, Golpe de raptor, Picadura de víbora, Llamar a mascota…) y campo opcional `iconForever` (icono distinto en Forever; lo usan `markup.ts` y `foreverIcon()` en `spells.ts`). `icons-hd.mjs` también lee `forever-rotacion.json`.
- Enlaces `#opener` desde otra página (`/forever/#opener`, `/midnight/#opener`) no redirigían (opener no tiene botón): ahora van a `/<versión>/rotacion/#opener` (`bm-guide.js`); en Forever la sección del inicio del combate lleva `id="opener"`.
- Fuentes: WoWTBC pone Multidisparo en un objetivo; se sigue la mayoría (solo Tiro de puntería, comparten reutilización).
- Archivos: `RotacionForever.astro`, `GuideForever.astro`, `forever-rotacion.json`, `rotacion.md`, `forever.css`, `spells.json`, `spells.ts`, `markup.ts`, `tabs.ts`, `realms.ts`, `changelog.json`, `scripts/icons-hd.mjs`.

## 2026-11-14 — Search Console e IndexNow
- Search Console: enviado `sitemap-index.xml` (estado Correcto) y reenviado `sitemap-0.xml`. Google no conocía `/forever/` ni `/midnight/talentos/`; el resto ya salía "Descubierta" por el sitemap.
- Indexación solicitada (cola prioritaria) el 2026-11-14: `/forever/`, `/forever/talentos/`, `/forever/mascotas/`, `/`, `/midnight/`, `/midnight/talentos/`. Límite diario alcanzado: **pendiente** `/forever/coaching/`, `/midnight/bis/`, `/midnight/rotacion/` (pedirlas otro día).
- IndexNow (Bing, Yandex…): clave en `public/<clave>.txt` y `scripts/indexnow.mjs`; enviadas las 14 URL del sitemap (HTTP 202).
- Archivos: `public/2bc3f289da037de495de3fd9daa2fbcf.txt`, `scripts/indexnow.mjs`, `CLAUDE.md`.

## 2026-11-14 — Coaching de Forever
- Nueva pestaña Coaching en Forever (`/forever/coaching/`, en `TABS_FOREVER` con `cta`). Mismo componente que Midnight: `SeccionCoaching.astro` con prop `version` y textos en `TEXTOS[version]` (Midnight sin cambios). En Forever fuera Raidbots/Top Gear/Optimizer, Gran Cámara y Archon; dentro rotación con Invocar halcón y maná, mascota, leveling y profesiones.
- Entrada en `changelog.json` (Forever, coaching).
- Archivos: `src/components/SeccionCoaching.astro`, `src/components/forever/GuideForever.astro`, `src/lib/tabs.ts`, `src/content/data/changelog.json`.

## 2026-11-14 — SEO: una página por pestaña, títulos, JSON-LD, robots y sitemap
- Search Console (28 días hasta 10-11): las consultas con más impresiones son «cazador bestias midnight» (64), «guia cazador bestias midnight» (51), «talentos cazador bestias midnight» (29); todas las impresiones iban a `/`. Ningún título decía «Cazador».
- **Una página por pestaña**: `/midnight/<tab>/` y `/forever/<tab>/` (`[tab].astro` + `PaginaMidnight`/`PaginaForever`), cada una solo con su panel, su título, descripción, H1 (subtítulo de la cabecera) y JSON-LD (Article + BreadcrumbList, autor Mishuko como Person, `dateModified` del changelog). General sigue en `/midnight/` y `/forever/`.
- **Sin romper enlaces**: `/#tab` y `/<versión>/#tab` (y alias `#mec`, `#rot`…) redirigen con `location.replace` a la página; `#opener` → `/<versión>/rotacion/#opener`. Pestañas = enlaces `<a>`. Comprobadas 26 URL (200) y todas las redirecciones en local.
- Pestañas de Forever sin contenido: página con `noindex` (no 404) y fuera del sitemap.
- `src/lib/seo.ts` (rutas, títulos con «Hunter» y «Cazador de Bestias», descripciones, JSON-LD, OG); portada con H1 de palabras clave, texto y enlaces; imagen para redes de Forever (`scripts/og-images.mjs`); `public/robots.txt`; sitemap con `lastmod` y filtro (`astro.config.mjs`); enlaces del pie entre guías; Analytics con la misma ruta limpia de siempre.
- Archivos: `src/lib/seo.ts`, `src/pages/{index,midnight/index,midnight/[tab],forever/index,forever/[tab]}.astro`, `src/components/guide/{GuideContent,PaginaMidnight}.astro`, `src/components/forever/{GuideForever,PaginaForever}.astro`, `src/components/{TabBar,Header,SeccionMecanicas,SeccionBiS}.astro`, `src/layouts/MainLayout.astro`, `public/scripts/bm-guide.js`, `public/robots.txt`, `public/brand/og-forever.png`, `scripts/og-images.mjs`, `astro.config.mjs`, `src/styles/{marca,portada}.css`, `CLAUDE.md`.

## 2026-11-13 — Forever disponible en la portada (publicado)
- `disponible: true` y nuevo campo `estado` en `src/lib/realms.ts` (texto de la tarjeta: "General, talentos y mascotas · se amplía cada día"); `src/pages/index.astro` lo usa.
- Publicado junto al commit `0cb0d04` (General, Talentos, Mascotas), deploy en success.

## 2026-11-13 — Partículas en toda la web y cabecera de Forever (sin publicar)
- Las brasas de la portada pasan a ser comunes: `src/components/Particulas.astro` en `MainLayout` (capa fija `z-index: -1`, `body { isolation: isolate }`), colores por versión en `marca.css` (portada violeta/turquesa como antes, Midnight violeta/lima, Forever turquesa/bronce). Fuera `.pt-ember` de la portada.
- Cabecera de Forever sin las tarjetas "Ira de bestias" / "Invocar halcón" (solo Midnight muestra talentos de héroe); fuera `.mk-chip--fv`.
- Archivos: `src/components/{Particulas,Header}.astro`, `src/layouts/MainLayout.astro`, `src/pages/index.astro`, `src/styles/{marca,portada}.css`.

## 2026-11-13 — Forever: rediseño de Mascotas (sin publicar)
- Aviso visual de exclusividad (un oso nunca podrá tener Embestir ni Aullido furioso).
- Familias: tarjeta más amplia con solo su habilidad propia (icono, descripción, "Solo X") y dieta; fuera los iconos de comunes.
- Dónde domesticar: selector Alianza/Horda (una columna en vez de dos), comunes arriba (+ instructor), rangos como pasos: más bajo, intermedio (si hay más de 3) y más alto conocido; aviso de rangos aún sin bestia.
- "Diligencia" → "Carrerilla" (generador, `spells.json`, texto).
- Archivos: `src/components/forever/MascotasForever.astro`, `src/styles/forever.css`, `scripts/gen-forever-mascotas.mjs`, `src/content/data/{forever-mascotas,spells}.json`, `src/content/forever/paginas/mascotas.md`, `CLAUDE.md`.

## 2026-11-13 — Forever: pestaña Mascotas (sin publicar)
- 18 familias con su habilidad propia (exclusiva, con candado), habilidades comunes (Mordedura, Zarpa, Diligencia, Lanzada, Pavor) e instructor (Bramido, Gran aguante, Armadura natural, resistencias), dieta de cada familia.
- "Dónde domesticar cada habilidad": 23 habilidades × rango más bajo y más alto con fuente × Alianza/Horda (80 bestias enlazadas a Wowhead es, con nivel y zona en español).
- Datos generados con `scripts/gen-forever-mascotas.mjs` (Petopia Forever + Wowhead es) → `forever-mascotas.json`; 22 habilidades de mascota en `spells.json`; 24 iconos HD más; tokens `--alianza`/`--horda`.
- Archivos: `src/components/forever/{MascotasForever,GuideForever}.astro`, `src/content/forever/paginas/mascotas.md`, `scripts/{gen-forever-mascotas,icons-hd}.mjs`, `src/content/data/{forever-mascotas,spells,changelog}.json`, `src/styles/{forever,tokens}.css`, `public/icons/`.

## 2026-11-13 — Forever: retoques de Talentos (sin publicar)
- Selector de build movido debajo de la descripción y centrado (`.tc-builds`).
- Orden de talentos: el rango se cortaba con la esquina del recuadro y los nombres largos se montaban encima (`.bf` trae `white-space: nowrap`). Más padding derecho, nombre en `.tc-step__name` que parte en dos líneas, columnas de 300 px.
- Rangos entrenables: filtros Cazador (por defecto) · Mascota · Todas · Novedades; las de mascota salen ocultas ya en el HTML. Más padding derecho en las fichas.
- Costes verificados de nuevo en Wowhead (9 hechizos, coinciden).
- Archivos: `src/components/forever/{CalculadoraTalentos,RangosEntrenables}.astro`, `src/styles/forever.css`.

## 2026-11-13 — Forever: ajustes de Talentos y fuera las fuentes (sin publicar)
- Árbol: flechas que acababan 38 px dentro del talento destino (punta oculta) → ahora terminan en su borde; árboles de ancho fijo (312 px) y fondo original entero (300×331 con `100% 100%`) en vez de `cover` estirado, que recortaba los lados (se notaba en Supervivencia).
- Calculadora en solo lectura: sin sumar/quitar puntos ni "Vaciar árbol"; etiqueta con el nombre de la build ("Build estándar" / "Build de leveling"); soporte de `cadena` → botón "Copiar talentos" (Forever no tiene strings, así que no se muestra).
- Rangos entrenables: coste de entrenamiento en oro/plata/cobre (50 habilidades, dato de Wowhead), etiqueta y filtro "Mascota" (resistencias, Gran aguante, Armadura natural, Bramido, Pisotón de trueno), fuera Baile de timador. Colores de monedas como tokens en `tokens.css`.
- Sin fuentes en Forever: fuera cajas "Fuente", campo `fuentes` del esquema, menciones a guías en General/Talentos/builds y en el pie; "Puntos flexibles según la situación".
- Archivos: `src/components/forever/{CalculadoraTalentos,RangosEntrenables,SeccionForever,GuideForever}.astro`, `public/scripts/forever-talentos.js`, `scripts/{gen-forever-talentos,check-content}.mjs`, `src/content/data/{forever-talentos,forever-builds,changelog}.json`, `src/content/forever/paginas/{mecanicas,talentos}.md`, `src/content.config.ts`, `src/styles/{forever,tokens}.css`, `CLAUDE.md`.

## 2026-11-13 — Forever: pestaña Talentos con calculadora (sin publicar)
- Calculadora de talentos al estilo Wowhead: 3 árboles con fondos originales, flechas de requisitos, clic +1 / clic derecho −1 con reglas clásicas (5 puntos por fila, prerequisitos, 51 máx.), tooltip propio con rango actual y siguiente.
- Builds: Raid y mazmorras 31/20/0 (Wowhead) y Leveling 31/16/4 con orden por nivel, deslizador de nivel y lista de orden.
- "Rangos entrenables más altos a nivel 60" (62 habilidades por nivel, insignias Nueva / Cambia de nivel / Ahora entrenable, filtro de novedades).
- Datos generados con `scripts/gen-forever-talentos.mjs` (Wowhead Forever es-ES) → `forever-talentos.json`; builds en `forever-builds.json`; 39 talentos más en `spells.json`; 69 iconos HD más.
- `talentos.md` (intro, talentos clave, puntos flexibles por fuente); `SeccionForever` admite `intro` y slot; estilos nuevos en `src/styles/forever.css`.
- Archivos: `src/components/forever/{CalculadoraTalentos,RangosEntrenables,GuideForever,SeccionForever}.astro`, `public/scripts/forever-talentos.js`, `scripts/{gen-forever-talentos,icons-hd}.mjs`, `src/content/data/{forever-talentos,forever-builds,spells,changelog}.json`, `src/content/forever/paginas/talentos.md`, `src/content.config.ts`, `src/styles/forever.css`, `src/pages/forever/index.astro`, `public/icons/`.

## 2026-11-13 — Iconos HD en Forever, texto más grande y fuera los exámenes (sin publicar)
- Iconos HD: nuevo `scripts/icons-hd.mjs` (zamimg → Real-ESRGAN x4 del proyecto TikTok → 128 px WebP en `public/icons/`, 42 iconos). `iconUrl()` (`src/lib/spells.ts`) usa el local si existe.
- Mini-formato (`src/lib/markup.ts`): `[[Hechizo]]` lleva icono pequeño (`.sp-ico`, visible solo en el tema Forever) con el tooltip propio; nuevo `{{Hechizo}}` / `{{Hechizo>Texto}}` = icono grande con el nombre debajo. Validador y script de iconos reconocen `{{ }}`.
- General (Forever): iconos grandes en "Qué cambia en Forever", raciales y habilidades con `[[ ]]` (19 entradas nuevas en `spells.json`), nombres corregidos (Disparo de concusión, Lluvia).
- Texto de Forever más grande (cajas 17,5 px, filas 18 px; 16,5 px en móvil) en `marca.css`.
- Exámenes ST/AoE eliminados por completo: `SeccionExamenes.astro`, motor y preguntas en `bm-guide.js`, estilos `.quiz-*`/`.btn`/`.score-*` en `bm-guide.css`, alias `#qst`/`#qaoe`, punto de la lista de Coaching, README y CLAUDE.md.
- Archivos: `scripts/icons-hd.mjs`, `public/icons/*.webp`, `src/lib/{spells,markup}.ts`, `scripts/check-content.mjs`, `src/styles/{marca,bm-guide}.css`, `src/content/forever/paginas/mecanicas.md`, `src/content/data/spells.json`, `public/scripts/bm-guide.js`, `src/components/{SeccionCoaching,guide/GuideContent}.astro`, `README.md`, `CLAUDE.md`.

## 2026-11-13 — Guía de WoW Forever: estructura + pestaña General (sin publicar)
- Investigación de fuentes (Icy Veins, Wowhead, Warcraft Tavern, WoWTBC.gg, Method) e índice de pestañas aprobado.
- Nuevo `CHANGELOG.md` técnico (este archivo) y aviso en `CLAUDE.md` para leerlo al empezar cada sesión.
- Pestañas por versión en `src/lib/tabs.ts` (`TabBar.astro` recibe `realm`); `Header.astro` con textos por versión.
- `changelog.json`: campo opcional `version` (`forever`); `changelog.ts`/`sectionDates.ts` filtran por versión; validador comprueba pestañas por versión y revisa también `src/content/forever/`.
- Colección `foreverPaginas` (una `.md` por pestaña) y bloques nuevos `tarjeta`, `tabla` y `columnas.filas` en `Bloques.astro` (+ estilos `.blk-*` en `marca.css`).
- `/forever/` pasa de "en construcción" a la guía (`GuideForever.astro`, `SeccionForever.astro`); pestañas sin contenido muestran "en preparación".
- Pestaña General (`mecanicas.md`) y 24 hechizos de Forever en `spells.json` con nombre oficial es-ES de Wowhead.
- `bm-guide.js`: examen y contador BiS protegidos si no existen (en Forever cortaban el script).
- Archivos: `CHANGELOG.md`, `CLAUDE.md`, `src/lib/tabs.ts`, `src/lib/changelog.ts`, `src/lib/sectionDates.ts`, `src/components/{TabBar,Header,Bloques}.astro`, `src/components/forever/*`, `src/content.config.ts`, `src/content/forever/paginas/mecanicas.md`, `src/content/data/{spells,changelog}.json`, `src/pages/forever/index.astro`, `scripts/check-content.mjs`, `public/scripts/bm-guide.js`, `src/styles/marca.css`.

## 2026-11-12 — Portada Midnight/Forever (`4bf6cfe`)
- Nueva portada `/` para elegir versión (logos oficiales en WebP, tarjetas con inclinación 3D); redirige `/#tab` a `/midnight/#tab`.
- La guía pasa a `/midnight/`; `/forever/` queda "en construcción" con tema turquesa propio (`:root[data-realm="forever"]`).
- Analytics: `page_view` con ruta limpia y `content_group` por versión. Arreglo del guardado del progreso BiS. `favicon.ico` desde el logo.
- Archivos: `src/pages/index.astro`, `src/pages/midnight/index.astro`, `src/pages/forever/index.astro`, `src/lib/realms.ts`, `src/components/RealmSwitch.astro`, `src/layouts/MainLayout.astro`, `src/styles/portada.css`, `src/styles/obra.css`, `src/styles/tokens.css`, `public/brand/realms/`.

## 2026-11-11 — Revisión general, changelog, refactor y nueva marca
- `2de850c` Nuevo diseño con la identidad de Mishuko: `tokens.css` (colores, fuentes, esquinas cortadas, movimiento), `marca.css` (cabecera, pestañas, cajas, tarjetas, footer), favicon/og-image, 369 colores fijos pasados a variables, pestañas desde lista en `TabBar.astro`.
- `09c26c3` Rotación y Opener generados desde `src/content/rotacion|opener/*.md` (bloques + `[[Hechizo]]`); validador de hechizos contra `spells.json`; fuera CMS Decap, `bis.json` y código muerto.
- `f6176a9` `src/content/data/changelog.json` como lista de cambios; "Última revisión" y fecha del footer automáticas (`src/lib/changelog.ts`, `sectionDates.ts`); validación en build.
- `09431cc` Añade `CLAUDE.md`; quita `<div id="tab-bis">` duplicado en `SeccionBiS.astro`.
- `ab64c06` Revisión general: fechas de revisión, SEO, validador (`scripts/check-content.mjs`), limpieza de archivos viejos (`index.html`, logs).

## 2026-10-14 — BiS (`9eb83a8`, `a50a6ca`)
- Actualización de la lista BiS. Archivos: `SeccionBiS.astro`, `Header.astro`, `GuideContent.astro`.

## 2026-09-18 — Ajustes de cabecera (`be88a2d`)
- Archivos: `Header.astro`, `GuideContent.astro`.

## 2026-09-14 — Recuperación y lista BiS
- Conflictos de merge y carpetas de copia (`Contenido/`, `Para Gemini/`); se revierte el proyecto a la versión estable `c9c858b` (`b52ef17`).
- Arreglo de `deploy.yml` y dependencias; `check-content` fuera del build temporalmente (`e0feb90`).
- Lista de BiS y fechas (`3192a25`, `750fed9`). Archivos: `SeccionBiS.astro`, `Header.astro`, `GuideContent.astro`.

## 2026-08-24 — Actualización 24 agosto (`8204f47`)
- Cambios en BiS y cabecera; se suben copias del proyecto para revisión externa (`Para Gemini/`, `proyecto_completo.txt`).

## 2026-08-12 — Actualización 12.1 (`c9c858b`)
- Builds, rotación, opener, talentos y BiS para el parche 12.1. Archivos: `src/content/builds/*.md`, `Seccion*.astro`, layouts, `index.astro`.

## 2026-05-01 / 05-03 — Analytics, reporte de errores, sitemap y BiS completa
- Analytics GA4 con seguimiento de pestañas por `#` (`MainLayout.astro`).
- Botón de reportar error (webhook Discord) en `bm-guide.js`.
- Favicon PNG, sitemap (`astro.config.mjs`), sección Coaching, vídeos de jefes.
- `2110cfc` Sección BiS completa; ajustes en Mascotas, Mecánicas, Rotación y Stats.

## 2026-04-25 / 04-27 — Builds y talentos por jefe
- Strings de builds (`src/content/builds/*.md`) y talentos de cada jefe (`src/content/Bosses/*.md`); vídeos en talentos (`content.config.ts`, `bm-guide.js`).

## 2026-04-17 / 04-23 — Opener, simulación
- Nueva versión de botones y opener (`SeccionOpener.astro`) y hotfixes.
- Sección Simulación con vídeo de Top Gear (`SeccionSimulacion.astro`, `TabBar.astro`).

## 2026-04-03 / 04-09 — Mejoras de UI y recuperación
- Mejoras de UI, animaciones, pestañas "próximamente", esquema opcional, sincronización de talentos (`6971864`).
- Jefes de raid en `src/content/Bosses/`, sección Coaching.
- Recuperación de BiS/CSS/opener tras un conflicto (`4887253`); arreglos de scroll al navegar por `#`.

## 2026-04-01 — Migración a Astro (`382dba1`)
- La guía pasa de un `index.html` único a un sitio Astro con componentes por sección, contenido en Markdown y deploy a GitHub Pages con GitHub Actions.
- Ajustes de rutas base, Node 24 en CI, macros con botón copiar, talentos flexibles.

## 2026-03-21 / 03-30 — Primera versión
- Repositorio creado y guía en un único `index.html` editado a mano; `README.md`.
