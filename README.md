# Brundeis Salad · sitio web

Página oficial de Brundeis Salad (Antofagasta). React + Vite + Tailwind, publicada en Vercel.

## Páginas

| Ruta    | Qué muestra |
|---------|-------------|
| `/`     | Inicio: portada, arma tu bowl, promos, cartas y pedidos, el local y ubicación |
| `/menu` | Menú Salad: armador interactivo de bowl, carta completa con fotos, promos y jugos de la casa (solo para ver, sin pedidos) |

La carta **Nutrifit & Proteicos** es otro sitio (menudesayunosfit.vercel.app) y se abre desde aquí con un link.

## Dónde se edita cada cosa

Casi todo se cambia en **`src/datos/`**, sin tocar el diseño:

- **`src/datos/sitio.js`**: dirección, horario, Instagram, links de Uber Eats y PedidosYa, precios y pasos de los bowls, promos, tarjetas y fotos.
- **`src/datos/menu-salad.js`**: ingredientes de la barra por grupo (vegetales, carbohidratos, proteínas, dressings, toppings), colores de los dressings y jugos de la casa. Cada ingrediente usa la foto `public/img/ingredientes/<id>.webp`.
- Cuánto lleva cada tamaño de bowl (los `limites` que usa el armador) está en `BOWLS` dentro de `sitio.js`.

Los bowls y promos se escriben una sola vez en `sitio.js` y aparecen en el inicio y en el menú.

Las fotos propias van en `public/img/` y se escriben como `'/img/nombre.jpg'`.
Los colores de la marca (verde del logo) y las tipografías (Playfair Display y DM Sans) están en `tailwind.config.js`.

## Estructura

```
src/
├── datos/           ← contenido editable (links, textos, carta)
├── componentes/     ← piezas de la página (encabezado, portada, tarjetas…)
│   └── menu/        ← armador de bowl y fotos de ingredientes
├── paginas/         ← Inicio y MenuSalad
├── utilidades/      ← formato de precios, mapa, modal
├── App.jsx          ← decide qué página mostrar según la ruta
├── main.jsx
└── index.css
```

## Comandos

```bash
npm install     # la primera vez
npm run dev     # verla en tu computador (http://localhost:5173)
npm run build   # compilar (lo hace Vercel solo al subir a GitHub)
```
