// =====================================================================
//  CARTA DEL MENÚ SALAD (página /menu)
//  Es solo para ver: los clientes no piden desde aquí.
//
//  Los tamaños (precios y cuánto lleva cada bowl) y las promos están
//  en src/datos/sitio.js. Aquí van los ingredientes y los jugos.
//
//  Cada ingrediente:  ['id', 'Nombre', 'detalle opcional']
//  La foto se busca sola en public/img/ingredientes/<id>.webp
//  (si no existe, se muestra un círculo de color).
//  Para quitar un ingrediente, borra su línea.
// =====================================================================

const foto = (id) => `/img/ingredientes/${id}.webp`;
const lista = (filas) => filas.map(([id, nombre, detalle]) => ({ id, nombre, detalle, foto: foto(id) }));

// Ingredientes sin foto todavía: se dibujan con este color.
// Ej: { betarraga: '#7A1F45' }
// (la foto de betarraga es una imagen generada; si sacas una foto real, reemplaza el archivo)
export const SIN_FOTO = {};

export const GRUPOS = [
  {
    id: 'vegetales',
    nombre: 'Vegetales & mix de la casa',
    corto: 'Vegetales',
    ingredientes: lista([
      ['zanahoria-rallada', 'Zanahoria rallada fresca'],
      ['zanahoria-cocida', 'Bastones de zanahoria cocida'],
      ['betarraga', 'Betarraga cocida'],
      ['habas', 'Habas tiernas cocidas'],
      ['arvejas', 'Arvejas cocidas'],
      ['porotos-verdes', 'Porotos verdes al vapor'],
      ['tomate-cherry', 'Tomates cherry frescos'],
      ['tomate-pepino', 'Mix tomate & pepino en cubos'],
      ['palmitos', 'Palmitos en trozos'],
      ['esparragos', 'Espárragos al vapor'],
      ['berenjenas', 'Berenjenas asadas'],
      ['pimenton', 'Pimentón salteado al wok'],
      ['champinones', 'Champiñones salteados'],
      ['zapallo-italiano', 'Zapallo italiano salteado'],
      ['cebolla-morada', 'Cebolla morada asada'],
      ['cebolla-caramelizada', 'Cebolla caramelizada'],
      ['coleslaw', 'Clásico coleslaw'],
      ['tomate-palta', 'Dúo tomate & palta'],
      ['waldorf', 'Ensalada Waldorf', 'Manzana, apio y mayo ligera'],
      ['rabano-coliflor', 'Ensalada rábano & coliflor', 'Con mayo'],
      ['choclo-queso', 'Choclo dulce con queso', 'Con mayo'],
      ['mix-tropical-1', 'Mix Tropical 1', 'Naranja fresca, pasas oscuras, zanahoria rallada y nueces'],
      ['mix-tropical-2', 'Mix Tropical 2', 'Lechuga crujiente, zanahoria rallada, reducción balsámica y sésamo'],
    ]),
  },
  {
    id: 'carbohidratos',
    nombre: 'Carbohidratos & granos',
    corto: 'Carbohidratos',
    ingredientes: lista([
      ['arroz-integral', 'Arroz integral'],
      ['arroz-arabe', 'Arroz árabe aromático'],
      ['quinua', 'Quinua perlada'],
      ['cuscus', 'Cuscús'],
      ['fideos-integrales', 'Fideos integrales'],
      ['fideos-wok', 'Fideos salteados al wok'],
      ['camote', 'Camote cocido'],
      ['choclo', 'Choclo tierno'],
      ['porotos-negros', 'Porotos negros'],
      ['lentejas', 'Lentejas caseras'],
      ['garbanzos', 'Garbanzos tiernos'],
      ['papas-oregano', 'Papas fritas con orégano'],
      ['platano-maduro', 'Plátano maduro frito'],
    ]),
  },
  {
    id: 'proteinas',
    nombre: 'Proteínas',
    corto: 'Proteína',
    ingredientes: lista([
      ['pollo-oriental', 'Pollo oriental'],
      ['pollo-asado', 'Pollo asado'],
      ['pollo-plancha', 'Pechuga de pollo a la plancha'],
      ['carne-salteada', 'Carne salteada al jugo'],
      ['tortilla', 'Tortilla de verduras', 'Con queso crema'],
      ['huevo', 'Huevo duro cocido'],
      ['atun', 'Atún'],
    ]),
  },
  {
    id: 'dressings',
    nombre: 'Dressings (salsas)',
    corto: 'Dressing',
    ingredientes: lista([
      ['cilantro', 'Cilantro fresh'],
      ['mostaza-miel', 'Mostaza miel'],
      ['sriracha', 'Sriracha'],
      ['ranch', 'Ranch tradicional'],
    ]),
  },
  {
    id: 'toppings',
    nombre: 'Toppings & crunch',
    corto: 'Toppings',
    subgrupos: [
      { nombre: 'Frutales', ids: ['pina', 'coco', 'pasas', 'chips-platano-dulce'] },
      { nombre: 'Frutos secos & semillas', ids: ['almendras', 'nueces', 'mani', 'semillas-calabaza', 'sesamo'] },
      { nombre: 'Crocantes', ids: ['crutones', 'quinua-pop', 'chips-platano-salado'] },
      { nombre: 'Gourmet', ids: ['aceitunas', 'alcaparras'] },
    ],
    ingredientes: lista([
      ['pina', 'Piña en cubos'],
      ['coco', 'Coco laminado tostado'],
      ['pasas', 'Pasas oscuras'],
      ['chips-platano-dulce', 'Chips de plátano dulce'],
      ['almendras', 'Almendras laminadas'],
      ['nueces', 'Nueces en trozos'],
      ['mani', 'Maní'],
      ['semillas-calabaza', 'Semillas de calabaza'],
      ['sesamo', 'Semillas de sésamo'],
      ['crutones', 'Crutones dorados'],
      ['quinua-pop', 'Quinua pop crocante'],
      ['chips-platano-salado', 'Chips de plátano salado'],
      ['aceitunas', 'Aceitunas'],
      ['alcaparras', 'Alcaparras'],
    ]),
  },
];

// Color de cada dressing para dibujar el "chorrito" sobre el bowl
export const COLOR_DRESSING = {
  cilantro: '#B9D49A',
  'mostaza-miel': '#E9B530',
  sriracha: '#E0532B',
  ranch: '#F4F1E6',
};

// ---------------------------------------------------------------------
//  JUGOS DE LA CASA (mismos de la carta de Fudo)
//  foto: guardada en public/img/jugos/
// ---------------------------------------------------------------------
export const JUGOS = [
  { nombre: 'Jugo de frutilla', precio: 4500, foto: '/img/jugos/frutilla.jpg' },
  { nombre: 'Jugo de mango', precio: 4700, foto: '/img/jugos/mango.jpg' },
  { nombre: 'Jugo de piña', precio: 4500, foto: '/img/jugos/pina.jpg' },
  { nombre: 'Jugo de melón', precio: 4700, foto: '/img/jugos/melon.jpg' },
  { nombre: 'Jugo de naranja', precio: 4500, foto: '/img/jugos/naranja.jpg' },
  { nombre: 'Jugo de maracuyá', precio: 4700, foto: '/img/jugos/maracuya.jpg' },
  { nombre: 'Limonada tradicional', precio: 4000, foto: '/img/jugos/limonada-tradicional.jpg' },
  { nombre: 'Limonada brasileña', precio: 5500, detalle: 'Con leche condensada y hielo', foto: '/img/jugos/limonada-brasilena.jpg' },
  { nombre: 'Limonada menta jengibre', precio: 4500, foto: '/img/jugos/limonada-menta-jengibre.jpg' },
  { nombre: 'Frutos del bosque', precio: 6000, detalle: 'Frutilla, moras, arándanos y frambuesa', foto: '/img/jugos/frutos-del-bosque.jpg' },
  { nombre: 'Tropical Basil', precio: 6000, detalle: 'Mango, banana y albahaca', foto: '/img/jugos/tropical-basil.jpg' },
  { nombre: 'Brundeis Mix', precio: 6000, detalle: 'Piña, albahaca y limón', foto: '/img/jugos/brundeis-mix.jpg' },
  { nombre: 'Açaí Brundeis', precio: 7500, detalle: 'Pulpa de açaí, banana y leche', foto: '/img/jugos/acai.jpg' },
];

// Mientras esté en true, la página muestra un aviso. Ya no hace falta.
export const CARTA_DE_EJEMPLO = false;
