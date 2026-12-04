/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Colores de la marca Brundeis Salad (tomados del logo y del local).
      // Úsalos como: bg-marca, text-bosque, border-bosque/10, etc.
      colors: {
        marca: '#4D7B19', // verde del logo
        hoja: '#3C6113', // verde del logo, más oscuro (hover)
        bosque: '#1B3010', // verde casi negro: textos y franjas oscuras
        oliva: '#7FA43A', // verde claro para acentos sobre fondo oscuro
        crema: '#FAF8F3', // fondo general
        arena: '#F2EDE3', // fondo de secciones alternas
        madera: '#C49A6C', // tono del mesón de madera
        menta: '#EDF3E4', // fondo suave de íconos
        uber: '#06C167',
        pedidosya: '#EA0029',
        nutrifit: '#B87A00',
      },
      fontFamily: {
        titulo: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
