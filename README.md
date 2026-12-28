# Ruta de monigotes gigantes

Web con las paradas de los monigotes gigantes en Guayaquil: Google Maps, Waze, mapa de calles, planificador desde tu ubicación y uso sin internet.

- `index.html`: toda la página. Las paradas están en la lista `S`.
- `sw.js`: guarda la web en el teléfono. Si cambias algo en `vendor/` o el icono, sube la versión `V`.
- `vendor/`: Leaflet y las tipografías, con sus licencias. El mapa usa datos de © OpenStreetMap.

No necesita compilación. Netlify publica cada cambio que llega a la rama `main`.
