# Eureka site

Landing estática sin build de deploy. Para desarrollo local:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## Chalkflow Geometry

`components/originkit/ui/chalkflow-geometry-base.tsx` es la salida exacta de Originkit MCP para `chalkflow-geometry` (`preset=base`). No editarla a mano. Si el componente se vuelve a descargar o actualizar desde Originkit, reemplazar ese archivo completo y regenerar el bundle:

```sh
npm ci
npm run build:chalkflow
```

El resultado commiteado es `vendor/chalkflow-geometry.js`; GitHub Pages puede seguir sirviendo el sitio como estático. La capa de montaje vive en `src/chalkflow-cta.jsx` y la integración visual en `index.html`.
