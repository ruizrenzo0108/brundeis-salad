import { Check } from 'lucide-react';
import { FOTOS, PROMOS } from '../datos/sitio';
import { formatearPrecio } from '../utilidades/formato';

export default function Promos() {
  return (
    <section id="promos" className="relative py-20 md:py-28 bg-arena scroll-mt-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-10 items-end mb-12">
          <div>
            <p className="text-marca font-semibold tracking-[0.2em] text-xs uppercase">Nuestras promos</p>
            <h2 className="font-titulo font-bold text-4xl md:text-5xl mt-3 leading-tight">Bowl + algo rico</h2>
          </div>
          <p className="text-bosque/75 text-lg leading-relaxed md:text-right">
            Combina tu bowl con fruta, jugo o bebida, todo por un solo precio.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_1fr_1fr_1.15fr] gap-5">
          {PROMOS.map((promo) => (
            <div key={promo.nombre} className="bg-white rounded-3xl p-7 flex flex-col border border-bosque/5">
              <h3 className="font-titulo font-bold text-xl">{promo.nombre}</h3>
              <ul className="mt-5 space-y-2.5 flex-1">
                {promo.incluye.map((item) => (
                  <li key={item} className="flex gap-2.5 text-bosque/85">
                    <Check className="w-5 h-5 text-marca shrink-0 mt-0.5" />
                    <span className="first-letter:uppercase">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-7 pt-5 border-t border-bosque/10 font-titulo font-bold text-3xl text-marca">
                {formatearPrecio(promo.precio)}
              </p>
            </div>
          ))}
          <img
            src={FOTOS.promos.src}
            alt={FOTOS.promos.alt}
            loading="lazy"
            className="hidden lg:block w-full h-full min-h-[280px] object-cover rounded-3xl"
          />
        </div>
      </div>
    </section>
  );
}
