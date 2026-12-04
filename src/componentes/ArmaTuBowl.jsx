import { BOWLS, FOTOS } from '../datos/sitio';
import { formatearPrecio } from '../utilidades/formato';

function TarjetaBowl({ bowl }) {
  return (
    <div className={`rounded-3xl p-7 ${bowl.destacado ? 'bg-bosque text-white' : 'bg-white border border-bosque/10'}`}>
      <div>
        <h3 className="font-titulo font-bold text-2xl">{bowl.nombre}</h3>
        <span className={`block mt-1 font-titulo font-bold text-4xl whitespace-nowrap ${bowl.destacado ? 'text-oliva' : 'text-marca'}`}>
          {formatearPrecio(bowl.precio)}
        </span>
      </div>
      <ol className="mt-6 space-y-3">
        {bowl.pasos.map((paso, i) => (
          <li key={paso} className="flex items-center gap-3.5">
            <span
              className={`w-7 h-7 shrink-0 rounded-full text-xs font-bold flex items-center justify-center ${
                bowl.destacado ? 'bg-white/10 text-oliva' : 'bg-menta text-marca'
              }`}
            >
              {i + 1}
            </span>
            <span className={bowl.destacado ? 'text-white/90' : 'text-bosque/85'}>{paso}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function ArmaTuBowl() {
  return (
    <section id="arma-tu-bowl" className="py-20 md:py-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5 grid lg:grid-cols-[5fr_7fr] gap-12 items-center">
        <div>
          <p className="text-marca font-semibold tracking-[0.2em] text-xs uppercase">Cómo funciona</p>
          <h2 className="font-titulo font-bold text-4xl md:text-5xl mt-3 leading-tight [text-wrap:balance]">
            Tu bowl, a tu manera
          </h2>
          <p className="mt-5 text-bosque/75 text-lg leading-relaxed">
            Elige el tamaño y recorre la barra paso a paso. Todo se sirve en el momento, para comer aquí o para llevar.
          </p>
          <img src={FOTOS.bowl.src} alt={FOTOS.bowl.alt} loading="lazy" className="mt-8 w-full aspect-[4/3] object-cover rounded-3xl" />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          {BOWLS.map((bowl) => (
            <TarjetaBowl key={bowl.nombre} bowl={bowl} />
          ))}
        </div>
      </div>
    </section>
  );
}
