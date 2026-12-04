import { Check } from 'lucide-react';
import { PROMOS } from '../datos/sitio';
import { formatearPrecio } from '../utilidades/formato';

export default function Promos() {
  return (
    <section id="promos" className="py-20 md:py-28 bg-arena scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="grid md:grid-cols-2 gap-6 items-end mb-12">
          <div>
            <p className="text-marca font-semibold tracking-[0.2em] text-xs uppercase">Nuestras promos</p>
            <h2 className="font-titulo font-bold text-4xl md:text-5xl mt-3 leading-tight">Bowl + algo rico</h2>
          </div>
          <p className="text-bosque/75 text-lg leading-relaxed md:text-right">
            Combina tu bowl con fruta, jugo o bebida, todo por un solo precio.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROMOS.map((promo) => (
            <article key={promo.nombre} className="bg-white rounded-3xl overflow-hidden flex flex-col border border-bosque/5">
              {promo.foto && (
                <img src={promo.foto} alt={`${promo.nombre}: ${promo.incluye.join(', ')}`} loading="lazy" className="w-full aspect-[4/3] object-cover object-bottom" />
              )}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-titulo font-bold text-xl">{promo.nombre}</h3>
                  <span className="font-titulo font-bold text-2xl text-marca whitespace-nowrap">{formatearPrecio(promo.precio)}</span>
                </div>
                <ul className="mt-4 space-y-2 flex-1">
                  {promo.incluye.map((item) => (
                    <li key={item} className="flex gap-2.5 text-bosque/85 text-[15px]">
                      <Check className="w-5 h-5 text-marca shrink-0" />
                      <span className="first-letter:uppercase">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
