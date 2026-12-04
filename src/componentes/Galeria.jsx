import { ArrowUpRight } from 'lucide-react';
import { GALERIA, SITIO } from '../datos/sitio';
import IconoInstagram from './IconoInstagram';

export default function Galeria() {
  return (
    <section id="local" className="py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-marca font-semibold tracking-[0.2em] text-xs uppercase">El local</p>
            <h2 className="font-titulo font-bold text-4xl md:text-5xl mt-3 leading-tight">Fresco, a la vista</h2>
          </div>
          <a
            href={SITIO.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-marca hover:text-hoja"
          >
            <IconoInstagram className="w-5 h-5" /> Síguenos en Instagram <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[180px] md:auto-rows-[240px]">
          {GALERIA.map((foto) => (
            <figure
              key={foto.src}
              className={`relative overflow-hidden rounded-3xl group ${foto.tamano === 'grande' ? 'col-span-2' : ''}`}
            >
              <img
                src={foto.src}
                alt={foto.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 pt-10 bg-gradient-to-t from-black/60 to-transparent text-white text-sm font-medium">
                {foto.texto}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
