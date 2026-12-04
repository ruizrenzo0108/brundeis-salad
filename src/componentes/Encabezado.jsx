import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { ENLACES, SITIO } from '../datos/sitio';
import IconoInstagram from './IconoInstagram';
import Logo from './Logo';

const LINKS = [
  { href: '#arma-tu-bowl', texto: 'Arma tu bowl' },
  { href: '#promos', texto: 'Promos' },
  { href: '#pedidos', texto: 'Cartas y pedidos' },
  { href: '#ubicacion', texto: 'Ubicación' },
];

// transparente = sobre la foto de portada hasta que se hace scroll
export default function Encabezado({ transparente = false }) {
  const [abierto, setAbierto] = useState(false);
  const [bajo, setBajo] = useState(false);

  useEffect(() => {
    const alMover = () => setBajo(window.scrollY > 40);
    alMover();
    window.addEventListener('scroll', alMover, { passive: true });
    return () => window.removeEventListener('scroll', alMover);
  }, []);

  const sobreFoto = transparente && !bajo && !abierto;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        sobreFoto ? 'bg-transparent' : 'bg-crema/95 backdrop-blur-md shadow-[0_1px_0_rgba(27,48,16,0.08)]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between">
        <Logo claro={sobreFoto} />

        <nav className={`hidden lg:flex items-center gap-8 text-[15px] font-medium ${sobreFoto ? 'text-white' : 'text-bosque'}`}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:opacity-70 transition-opacity">
              {l.texto}
            </a>
          ))}
          <a href={SITIO.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:opacity-70">
            <IconoInstagram />
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={ENLACES.menuSalad}
            className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors ${
              sobreFoto ? 'bg-white text-bosque hover:bg-crema' : 'bg-marca text-white hover:bg-hoja'
            }`}
          >
            Ver menú
          </a>
          <button
            type="button"
            onClick={() => setAbierto(!abierto)}
            className={`lg:hidden w-11 h-11 flex items-center justify-center rounded-full ${sobreFoto ? 'text-white' : 'text-bosque'}`}
            aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={abierto}
          >
            {abierto ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Menú en celulares */}
      {abierto && (
        <nav className="lg:hidden border-t border-bosque/10 bg-crema px-5 pb-5">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setAbierto(false)} className="block py-3.5 text-lg font-medium border-b border-bosque/5">
              {l.texto}
            </a>
          ))}
          <a href={SITIO.instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 py-3.5 text-lg font-medium">
            <IconoInstagram /> {SITIO.instagram.usuario}
          </a>
        </nav>
      )}
    </header>
  );
}
