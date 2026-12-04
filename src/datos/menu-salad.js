// =====================================================================
//  CARTA DEL MENÚ SALAD (página /menu)
//  Es solo para ver: los clientes no piden desde aquí.
//
//  Los bowls y las promos se toman de src/datos/sitio.js, para que
//  el precio se cambie en un solo lugar.
//
//  Para el resto de la carta (bases, carbohidratos, verduras,
//  proteínas, toppings y salsas) completa la lista INGREDIENTES.
//  Cada grupo tiene un nombre y sus opciones.
// =====================================================================

// Mientras esté en true, la página muestra un aviso de "carta en
// preparación". Cámbialo a false cuando la carta esté completa.
export const CARTA_DE_EJEMPLO = true;

// Ejemplo de cómo se llena:
//   { id: 'proteinas', nombre: 'Proteínas', opciones: ['Pollo', 'Carne', 'Atún'] },
export const INGREDIENTES = [
  { id: 'bases', nombre: 'Base', opciones: ['Lechuga'] },
  { id: 'carbohidratos', nombre: 'Carbohidratos', opciones: [] },
  { id: 'verduras', nombre: 'Verduras', opciones: [] },
  { id: 'proteinas', nombre: 'Proteínas', opciones: [] },
  { id: 'toppings', nombre: 'Toppings', opciones: [] },
  { id: 'salsas', nombre: 'Salsas', opciones: [] },
];
