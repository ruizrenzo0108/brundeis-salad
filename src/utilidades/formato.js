// Convierte 6990 en "$6.990"
export function formatearPrecio(valor) {
  if (valor == null) return '';
  return '$' + Number(valor).toLocaleString('es-CL');
}

// Link de Google Maps para "Cómo llegar"
export function linkMapa(busqueda) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(busqueda);
}

// Mapa incrustado (no necesita clave de API)
export function linkMapaIncrustado(busqueda) {
  return 'https://maps.google.com/maps?q=' + encodeURIComponent(busqueda) + '&z=16&output=embed';
}
