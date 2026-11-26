# Diario de la Demonlist Eldenigas

Este archivo es la memoria del proyecto. Claude lo lee antes de trabajar y apunta aquí todo lo que hace, con fecha.
Las notas técnicas están en `CLAUDE.md`, y el diseño en `PRODUCT.md`, `DESIGN.md` y `.impeccable/`.

## Resumen

- **Qué es:** la demonlist privada de Geometry Dash del grupo Eldenigas: una lista de los demons más difíciles completados, con puntos por jugador, envío de récords y progreso, y un panel de administración.
- **Con qué está hecha:** Next 15, Prisma y Neon (Postgres).
- **Dónde está:** en Vercel, que se despliega solo al hacer push a `master`.
- **Repositorio:** `mikimagdalenius-dev/demonlistrealeldenigas`.
- **Idioma:** la interfaz está en inglés, a petición de Miki. Los comentarios del código están en español.

### Quién ha hecho qué

- **Miki:** la idea, las decisiones y las pruebas.
- **Asistentes de IA:** el código y el diseño. Desde noviembre de 2026, Claude.

### Normas

- Miki aprueba cada push por separado, porque cada push publica la web.

## Estado (26/11/2026)

- **Publicado:** botón para cambiar entre el catálogo negro y un diseño clásico tipo Pointercrate, en todas las páginas (commit 1104e9b). Comprobado en Vercel con los datos reales, sin errores.

### Antes (10/11/2026)

- Rediseño "catálogo negro" hecho y publicado. Último commit: 953c70b.
- **Sin verificar:**
  - el panel de administración con la sesión iniciada;
  - el despliegue en Vercel con datos reales.
- **Descartado por Miki:** enseñar los récords (%) en la lista principal.
- **Probar en local:** con PGlite. Los pasos están en la memoria de Claude.

## Registro

### 18/02/2026: primera versión
- **La app:** Next.js, Prisma y Docker, con un estilo parecido a Pointercrate.
- **Funciones:**
  - envío de demons;
  - progreso;
  - varias pruebas en vídeo;
  - puntos;
  - top 5 por jugador.
- **Despliegue:** preparado en Vercel con Neon.

### 23/02/2026
- **Puntos:** curva mucho más inclinada, de 500 a 10.

### 13 y 14/04/2026
- **Funciones:**
  - panel de administración con contraseña;
  - buscador;
  - puntos por demon;
  - el progreso se borra al completar un demon;
  - páginas de cada demon;
  - arrastrar para reordenar;
  - historial de posiciones.
- **Aspecto:** modo oscuro.

### 22 al 30/04/2026
- **Notas técnicas:** `CLAUDE.md`.
- **Seguridad:**
  - límite de envíos;
  - protección del login contra ataques de contraseña;
  - errores limpios;
  - solo se aceptan URLs http.
- **App instalable (PWA):** iconos y manifiesto.
- **Rendimiento:** las páginas públicas se refrescan cada 60 s.

### 10/11/2026: rediseño "catálogo negro"
- **El estilo:** inspirado en Factory Records, con fondo negro mate y el número de posición como titular. El #01 va en rojo.
- **Más color:** Miki lo vio demasiado apagado y se subió el color.
- **Novedades en la lista:**
  - subidas y bajadas de posición (+N/−N);
  - la fila entera se puede pulsar;
  - toda la interfaz en inglés.
- **Resto de páginas:** Players y Submit con el mismo estilo.
- **Imagen para compartir (OG):** enseña el #01.

### 26/11/2026: botón para cambiar de diseño (publicado)
- **Lo que pidió Miki:** a unos les gusta mucho el catálogo negro y otros lo odian, así que un botón para cambiar a un segundo diseño calcado a Pointercrate.
- **Cómo funciona:** el botón está en la barra de arriba («Classic style» / «New style»). El diseño elegido se guarda en el navegador de cada uno; las páginas siguen siendo estáticas y no parpadean al cargar.
- **Diseño clásico:** hecho a partir del CSS público de Pointercrate (licencia MIT): Montserrat, paneles con borde discontinuo, «#1 – Nombre», columna lateral con botones azules, menú hamburguesa en el móvil y pie oscuro. Los cuadrados azules del fondo son un dibujo propio (no la imagen de Pointercrate) y el logo dice ELDENIGAS con la fuente Norwester.
- **Muestra:** primero se hizo solo la portada. A Miki le gustó ("es muy parecida") y pidió adaptarlo a cómo funciona nuestra lista, que no es como Pointercrate.
- **Resto de páginas, con nuestros datos:**
  - lista: subidas y bajadas (▲/▼) y «Video proofs» de cada completado; columna lateral con info de la lista, cómo van los puntos, Submit y Stats Viewer;
  - demon: flechas ‹ › al anterior y al siguiente, vídeo, datos (posición, puntos, completados, mejor y peor posición), historial con filas verdes/rojas/amarillas y una tabla de «Records» con completados (100 %, en negrita, con vídeo) y progresos;
  - Players: como el Stats Viewer de Pointercrate, con buscador y ranking a la izquierda y ficha del jugador a la derecha (el top 5 en negrita y sus progresos);
  - Submit, admin, carga y error: mismo HTML de siempre, vestido solo con CSS.
- **Arreglo de paso:** la lista arrastrable del admin daba dos errores en la consola (un `<div>` dentro de la tabla y un id que cambiaba). Corregido. Primera vez que se revisa el admin con la sesión iniciada.
- **Comprobado:** capturas de todas las páginas en PC y móvil en los dos diseños, sin errores en la consola, y `next build` correcto (las páginas siguen siendo estáticas).
- **Capturas:** en Obsidian, `Galerías/Demonlist - capturas.md`.
- **Publicado:** Miki lo aprobó ("me parece muy correcto, publícalo"). Commit 1104e9b; la web de Vercel ya lo enseña con los datos reales y sin errores en la consola. Ya está verificado el despliegue con datos reales.
