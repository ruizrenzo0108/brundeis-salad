import { ArrowRight, Dumbbell, ExternalLink, Info, Salad, ShoppingBag } from 'lucide-react';
import { AVISO_DELIVERY, OPCIONES } from '../datos/sitio';
import BotonEnlace from './BotonEnlace';

const ICONOS = { salad: Salad, nutrifit: Dumbbell, bolsa: ShoppingBag };

// Clases por color (escritas completas para que Tailwind las detecte)
const ESTILOS = {
  marca: 'bg-marca hover:bg-hoja',
  nutrifit: 'bg-nutrifit hover:bg-[#9c6800]',
  uber: 'bg-uber hover:bg-[#05a357]',
  pedidosya: 'bg-pedidosya hover:bg-[#c90023]',
};

function TarjetaOpcion({ opcion, alFaltar }) {
  const Icono = ICONOS[opcion.icono] ?? ShoppingBag;
  const disponible = Boolean(opcion.url);
  const Flecha = opcion.externo ? ExternalLink : ArrowRight;

  return (
    <div className="rounded-3xl p-7 bg-white/[0.06] border border-white/10 flex flex-col">
      <Icono className="w-8 h-8 text-oliva" strokeWidth={1.6} />
      <h3 className="font-titulo font-bold text-2xl mt-6">{opcion.titulo}</h3>
      <p className="text-white/70 mt-2 leading-relaxed flex-1">{opcion.descripcion}</p>

      <BotonEnlace
        url={opcion.url}
        externo={opcion.externo}
        alFaltar={() => alFaltar(opcion.titulo)}
        className={`mt-7 w-full py-3 px-4 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-colors text-white ${
          disponible ? ESTILOS[opcion.color] : 'bg-white/10 hover:bg-white/15'
        }`}
      >
        {disponible ? opcion.textoBoton : 'Próximamente'}
        <Flecha className="w-4 h-4" />
      </BotonEnlace>
    </div>
  );
}

export default function Opciones({ alFaltar }) {
  return (
    <section id="pedidos" className="py-20 md:py-28 bg-bosque text-white scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="max-w-2xl mb-12">
          <p className="text-oliva font-semibold tracking-[0.2em] text-xs uppercase">Cartas y pedidos</p>
          <h2 className="font-titulo font-bold text-4xl md:text-5xl mt-3 leading-tight">Míralo, elígelo, pídelo</h2>
          <p className="mt-4 text-white/70 text-lg">Revisa nuestras cartas o pide a domicilio por nuestros canales oficiales.</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OPCIONES.map((opcion) => (
            <TarjetaOpcion key={opcion.id} opcion={opcion} alFaltar={alFaltar} />
          ))}
        </div>

        <p className="mt-8 flex gap-2.5 items-start text-sm text-white/60 max-w-3xl">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-oliva" />
          {AVISO_DELIVERY}
        </p>
      </div>
    </section>
  );
}
