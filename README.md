# Lazo Canino — sitio de escuela de adiestramiento

Sitio de marketing construido con Vite, HTML, CSS y JavaScript modular. La información editable de cursos, espacios, testimonios ilustrativos, artículos, horario y ubicación vive en `src/data/schoolData.js`.

## Movimiento, accesibilidad y temas

`src/motion.js` y `src/motion.css` coordinan la barra de lectura, revelados escalonados, el contador principal, parallax progresivo con fallback, el rastro decorativo de huellas y el foco de luz en tarjetas. El movimiento se limita a opacidad y transformaciones, se omite en punteros táctiles y respeta `prefers-reduced-motion`.

El botón del menú permite cambiar entre el tema claro y oscuro. Ambos usan variables de color para superficies, texto, bordes y acentos.

## Desarrollo

```powershell
npm install
npm run dev
```

## Build y despliegue

```powershell
npm run build
npx vercel --prod --yes
```

## Antes de anunciar la escuela

- Cambiar la marca, dirección, horario y ubicación en `src/data/schoolData.js` por información confirmada.
- Confirmar la cifra de 350 perros y los datos de formación/certificación antes de anunciarlos como datos reales.
- Reemplazar los relatos ilustrativos por testimonios reales con autorización.
- Reemplazar los enlaces genéricos de redes con los perfiles oficiales.
- El formulario valida y confirma en el navegador; necesita conectarse a un correo/CRM autorizado para entregar consultas al equipo. No se almacenan ni envían datos personales desde este prototipo.
- Las imágenes son enlaces de imágenes alojadas en Unsplash; validar su selección definitiva antes de publicación comercial.
