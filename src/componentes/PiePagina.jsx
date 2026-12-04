import { ENLACES, SITIO } from '../datos/sitio';

export default function PiePagina() {
  return (
    <footer className="bg-bosque text-white">
      <div className="max-w-6xl mx-auto px-5 py-14 grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <img src="/img/logo-blanco.png" alt="Brundeis Salad" className="w-24" />
          <p className="mt-5 text-white/60 text-sm max-w-xs">Salad bar en Antofagasta. Bowls armados al momento con ingredientes frescos.</p>
        </div>

        <div className="text-sm">
          <p className="font-semibold mb-3">Cartas</p>
          <ul className="space-y-2 text-white/70">
            <li><a href={ENLACES.menuSalad} className="hover:text-white">Menú Salad</a></li>
            <li><a href={ENLACES.nutrifit} target="_blank" rel="noopener noreferrer" className="hover:text-white">Nutrifit & Proteicos</a></li>
            {ENLACES.uberEats && <li><a href={ENLACES.uberEats} target="_blank" rel="noopener noreferrer" className="hover:text-white">Uber Eats</a></li>}
            {ENLACES.pedidosYa && <li><a href={ENLACES.pedidosYa} target="_blank" rel="noopener noreferrer" className="hover:text-white">PedidosYa</a></li>}
          </ul>
        </div>

        <div className="text-sm">
          <p className="font-semibold mb-3">Local</p>
          <ul className="space-y-2 text-white/70">
            <li>{SITIO.direccion}</li>
            <li>{SITIO.horarioCorto}</li>
            <li><a href={SITIO.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-white">{SITIO.instagram.usuario}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="max-w-6xl mx-auto px-5 py-6 text-xs text-white/40">© {new Date().getFullYear()} {SITIO.nombre}</p>
      </div>
    </footer>
  );
}
