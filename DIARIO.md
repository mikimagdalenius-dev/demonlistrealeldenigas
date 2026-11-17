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

## Estado (10/11/2026)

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
