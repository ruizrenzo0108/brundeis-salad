import { Clock, MapPin } from 'lucide-react';
import { ENLACES, FOTOS, SITIO } from '../datos/sitio';

// Portada a pantalla completa con la foto de la barra del local
export default function Portada() {
  return (
    <section className="relative min-h-[88vh] flex items-end text-white">
      <img src={FOTOS.portada.src} alt={FOTOS.portada.alt} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/60 to-bosque/30" />

      <div className="relative w-full max-w-6xl mx-auto px-5 pt-32 pb-14 md:pb-20">
        <p className="text-oliva font-semibold tracking-[0.2em] text-xs uppercase mb-5">Salad bar · Antofagasta</p>
        <h1 className="font-titulo font-bold text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-7xl max-w-3xl [text-wrap:balance]">
          Arma tu bowl con las mejores combinaciones.
        </h1>
        <p className="mt-6 text-lg text-white/85 max-w-xl leading-relaxed">
          Eliges la base, las verduras, la proteína y la salsa. Nosotros lo armamos al momento, con ingredientes frescos
          del día.
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href={ENLACES.menuSalad} className="px-7 py-3.5 rounded-full bg-marca text-white font-semibold hover:bg-hoja transition-colors">
            Ver menú
          </a>
          <a href="#pedidos" className="px-7 py-3.5 rounded-full bg-white/10 border border-white/40 backdrop-blur font-semibold hover:bg-white/20 transition-colors">
            Pedir a domicilio
          </a>
        </div>

        <div className="mt-12 pt-6 border-t border-white/20 flex flex-wrap gap-x-10 gap-y-3 text-sm text-white/85">
          <span className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-oliva" /> {SITIO.direccion}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-oliva" /> {SITIO.horarioCorto}
          </span>
        </div>
      </div>
    </section>
  );
}
