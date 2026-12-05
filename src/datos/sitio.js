// =====================================================================
//  DATOS GENERALES DEL SITIO
//  Todo lo que cambia con frecuencia está aquí: links, dirección,
//  horario, precios de los bowls, promos y fotos. No hace falta tocar
//  los componentes para actualizar la página.
// =====================================================================

export const SITIO = {
  nombre: 'Brundeis Salad',

  direccion: 'José Miguel Carrera 1865, Antofagasta',
  // Texto que se usa para buscar el local en Google Maps
  busquedaMapa: 'José Miguel Carrera 1865, Antofagasta, Chile',
  horario: [
    { dias: 'Lunes a sábado', horas: '08:00 a 20:00 hrs' },
    { dias: 'Domingo', horas: 'Cerrado' },
  ],
  horarioCorto: 'Lun a sáb · 08:00 a 20:00',

  instagram: {
    usuario: '@brundeis_salad',
    url: 'https://www.instagram.com/brundeis_salad/',
  },

  // Si no hay WhatsApp público, déjalo en null y no se muestra.
  // Formato: '56912345678' (sin +, sin espacios)
  whatsapp: null,
};

// ---------------------------------------------------------------------
//  ENLACES DE LAS CARTAS Y PLATAFORMAS
//  Si un enlace está en null, el botón muestra "Próximamente".
// ---------------------------------------------------------------------
export const ENLACES = {
  menuSalad: '/menu', // página interna de este mismo sitio
  nutrifit: 'https://menudesayunosfit.vercel.app',
  uberEats: 'https://www.ubereats.com/cl/store/brundeis-salad/gDBfZBn5WeKCoWtrVdhvKA',
  pedidosYa:
    'https://www.pedidosya.cl/restaurantes/antofagasta/brundeis-salad-fababfa4-b4e4-4e81-86c1-3be1cfdcb873-menu',
};

// Aviso que aparece junto a los botones de Uber Eats y PedidosYa
export const AVISO_DELIVERY =
  'En Uber Eats y PedidosYa los precios son un poco más altos que en el local, porque incluyen la comisión de cada plataforma. Si nos visitas, pagas el precio de nuestra carta.';

// ---------------------------------------------------------------------
//  ARMA TU BOWL (lo mismo que muestran las pantallas del local)
// ---------------------------------------------------------------------
export const BOWLS = [
  {
    id: 'mediano',
    nombre: 'Bowl mediano',
    precio: 7000,
    pasos: ['Base de lechuga (opcional)', '1 carbohidrato', '3 vegetales', '1 proteína', '1 dressing (aderezo)', '1 topping'],
  },
  {
    id: 'grande',
    nombre: 'Bowl grande',
    precio: 9000,
    destacado: true,
    pasos: ['Base de lechuga (opcional)', '2 carbohidratos', '4 vegetales', '1 proteína', '2 dressings (aderezos)', '2 toppings'],
  },
];

export const PROMOS = [
  {
    nombre: 'Promo 1',
    precio: 10500,
    foto: '/img/promo-1.jpg',
    incluye: ['Bowl mediano', 'Ensalada de frutas fresca', 'Bebida mini en lata o agua'],
  },
  {
    nombre: 'Promo 2',
    precio: 10500,
    foto: '/img/promo-2.jpg',
    incluye: ['Bowl grande', 'Ensalada de frutas o bebida en lata (350 ml)'],
  },
  { nombre: 'Promo 3', precio: 10500, foto: '/img/promo-3.jpg', incluye: ['Bowl mediano', 'Jugo natural de fruta de temporada'] },
  { nombre: 'Promo 4', precio: 12500, foto: '/img/promo-4.jpg', incluye: ['Bowl grande', 'Jugo natural de fruta de temporada'] },
];

// ---------------------------------------------------------------------
//  TARJETAS DE "CARTAS Y PEDIDOS"
//  icono: 'salad' | 'nutrifit' | 'bolsa'
//  color: 'marca' | 'nutrifit' | 'uber' | 'pedidosya'
//  externo: true abre en una pestaña nueva
// ---------------------------------------------------------------------
export const OPCIONES = [
  {
    id: 'salad',
    titulo: 'Menú Salad',
    descripcion: 'Bowls, promos y todo lo que puedes elegir en nuestra barra.',
    icono: 'salad',
    color: 'marca',
    url: ENLACES.menuSalad,
    textoBoton: 'Ver menú',
    externo: false,
  },
  {
    id: 'nutrifit',
    titulo: 'Nutrifit & Proteicos',
    descripcion: 'Opciones fit y altas en proteína, a cualquier hora del día.',
    icono: 'nutrifit',
    color: 'nutrifit',
    url: ENLACES.nutrifit,
    textoBoton: 'Ver carta',
    externo: true,
  },
  {
    id: 'uber',
    titulo: 'Uber Eats',
    descripcion: 'Recibe tu bowl en casa o en la oficina.',
    icono: 'bolsa',
    color: 'uber',
    url: ENLACES.uberEats,
    textoBoton: 'Pedir',
    externo: true,
  },
  {
    id: 'pedidosya',
    titulo: 'PedidosYa',
    descripcion: 'También estamos en PedidosYa, con entrega en Antofagasta.',
    icono: 'bolsa',
    color: 'pedidosya',
    url: ENLACES.pedidosYa,
    textoBoton: 'Pedir',
    externo: true,
  },
];

// ---------------------------------------------------------------------
//  FOTOS (guardadas en public/img/)
// ---------------------------------------------------------------------
export const FOTOS = {
  portada: { src: '/img/portada-barra.jpg', alt: 'Barra de ingredientes frescos frente al muro verde de Brundeis Salad' },
  bowl: { src: '/img/bowl-carne.jpg', alt: 'Bowl con carne, verduras, salsa y huevo visto desde arriba' },
  local: { src: '/img/local-mesas.jpg', alt: 'Interior del local con mesas de madera y muro verde' },
};

// Galería "El local". tamano: 'grande' ocupa dos columnas.
export const GALERIA = [
  { src: '/img/ingredientes.jpg', alt: 'Barra con verduras y toppings', texto: 'Ingredientes frescos cada día', tamano: 'grande' },
  { src: '/img/proteinas.jpg', alt: 'Proteínas calientes en la barra', texto: 'Proteínas preparadas en el día' },
  { src: '/img/jugos.jpg', alt: 'Dos bebidas Hidratantes y Energéticas Brundeis', texto: 'Hidratantes y Energéticas' },
  { src: '/img/batidos.jpg', alt: 'Cinco smoothies Brundeis con chocolate', texto: 'Smoothies' },
  { src: '/img/local-barra.jpg', alt: 'Mesón de atención del local', texto: 'Nuestro local en Carrera' },
];
