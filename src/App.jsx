import Inicio from './paginas/Inicio';
import MenuSalad from './paginas/MenuSalad';

// Rutas del sitio:
//   /      -> página principal
//   /menu  -> Menú Salad
// (vercel.json se encarga de que /menu funcione al abrirlo directo o por QR)
export default function App() {
  const ruta = window.location.pathname.replace(/\/+$/, '') || '/';
  if (ruta === '/menu') return <MenuSalad />;
  return <Inicio />;
}
