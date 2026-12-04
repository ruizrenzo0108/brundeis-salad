import { ArrowLeft, Dumbbell, ExternalLink, Info } from 'lucide-react';
import BotonEnlace from '../componentes/BotonEnlace';
import Logo from '../componentes/Logo';
import ModalProximamente from '../componentes/ModalProximamente';
import PiePagina from '../componentes/PiePagina';
import { CARTA_DE_EJEMPLO, INGREDIENTES } from '../datos/menu-salad';
import { BOWLS, ENLACES, FOTOS, PROMOS } from '../datos/sitio';
import { formatearPrecio } from '../utilidades/formato';
import useProximamente from '../utilidades/useProximamente';

function Titulo({ children, nota }) {
  return (
    <div className="mb-5">
      <h2 className="font-titulo font-bold text-3xl">{children}</h2>
      {nota && <p className="text-bosque/70 mt-1">{nota}</p>}
    </div>
  );
}

// Fila de carta: nombre ...... precio
function Fila({ nombre, detalle, precio, foto }) {
  return (
    <div className="py-4 border-b border-bosque/10 last:border-0 flex gap-4 items-center">
      {foto && <img src={foto} alt="" loading="lazy" className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover object-bottom shrink-0" />}
      <div className="flex-1">
      <div className="flex items-baseline gap-3">
        <h3 className="font-semibold text-lg">{nombre}</h3>
        <span className="flex-1 border-b border-dotted border-bosque/25 translate-y-[-4px]" />
        <span className="font-titulo font-bold text-xl text-marca whitespace-nowrap">{formatearPrecio(precio)}</span>
      </div>
      {detalle && <p className="text-bosque/70 mt-1 text-[15px]">{detalle}</p>}
      </div>
    </div>
  );
}

// Página del Menú Salad (/menu). Solo para ver: no se hacen pedidos aquí.
export default function MenuSalad() {
  const proximamente = useProximamente();
  const gruposConOpciones = INGREDIENTES.filter((g) => g.opciones.length > 0);
  const secciones = [
    { id: 'bowls', nombre: 'Bowls' },
    { id: 'promos', nombre: 'Promos' },
    ...(gruposConOpciones.length ? [{ id: 'ingredientes', nombre: 'Ingredientes' }] : []),
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-crema/95 backdrop-blur-md border-b border-bosque/10">
        <div className="max-w-3xl mx-auto px-5 h-20 flex items-center justify-between">
          <Logo />
          <a href="/" className="flex items-center gap-1.5 text-sm font-semibold hover:text-marca">
            <ArrowLeft className="w-4 h-4" /> Inicio
          </a>
        </div>
      </header>

      {/* Portada corta */}
      <section className="relative h-56 md:h-72 text-white flex items-end">
        <img src={FOTOS.portada.src} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bosque/90 to-bosque/30" />
        <div className="relative max-w-3xl w-full mx-auto px-5 pb-8">
          <p className="text-oliva font-semibold tracking-[0.2em] text-xs uppercase">Carta</p>
          <h1 className="font-titulo font-bold text-5xl mt-2">Menú Salad</h1>
        </div>
      </section>

      {/* Accesos rápidos */}
      <nav className="sticky top-20 z-30 bg-crema border-b border-bosque/10" aria-label="Secciones">
        <div className="max-w-3xl mx-auto px-5 py-3 flex gap-2 overflow-x-auto">
          {secciones.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="shrink-0 px-4 py-2 rounded-full bg-white border border-bosque/15 text-sm font-medium hover:bg-menta">
              {s.nombre}
            </a>
          ))}
        </div>
      </nav>

      <main className="max-w-3xl mx-auto px-5 py-10">
        {CARTA_DE_EJEMPLO && (
          <div className="mb-10 flex gap-3 items-start p-4 rounded-2xl bg-menta text-sm text-hoja">
            <Info className="w-5 h-5 shrink-0" />
            <p>Estamos completando la carta. Consulta en el local por los ingredientes del día.</p>
          </div>
        )}

        <section id="bowls" className="mb-12 scroll-mt-40">
          <Titulo nota="Recorre la barra y arma tu bowl paso a paso.">Bowls</Titulo>
          <div className="grid sm:grid-cols-2 gap-4">
            {BOWLS.map((b) => (
              <div key={b.nombre} className="bg-white rounded-3xl border border-bosque/10 p-6">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-titulo font-bold text-2xl">{b.nombre}</h3>
                  <span className="font-titulo font-bold text-2xl text-marca">{formatearPrecio(b.precio)}</span>
                </div>
                <ol className="mt-4 space-y-1.5 text-bosque/80 list-decimal list-inside marker:text-marca marker:font-bold">
                  {b.pasos.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <section id="promos" className="mb-12 scroll-mt-40">
          <Titulo>Promos</Titulo>
          <div className="bg-white rounded-3xl border border-bosque/10 px-6">
            {PROMOS.map((p) => (
              <Fila key={p.nombre} nombre={p.nombre} detalle={p.incluye.join(' + ')} precio={p.precio} foto={p.foto} />
            ))}
          </div>
        </section>

        {gruposConOpciones.length > 0 && (
          <section id="ingredientes" className="mb-12 scroll-mt-40">
            <Titulo nota="Lo que puedes elegir en la barra.">Ingredientes</Titulo>
            <div className="grid sm:grid-cols-2 gap-4">
              {gruposConOpciones.map((g) => (
                <div key={g.id} className="bg-white rounded-3xl border border-bosque/10 p-6">
                  <h3 className="font-semibold text-lg">{g.nombre}</h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {g.opciones.map((o) => (
                      <span key={o} className="px-3 py-1 rounded-full bg-menta text-hoja text-sm">{o}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Cierre: dónde pedir y la otra carta */}
        <section className="mt-14 bg-bosque text-white rounded-[2rem] p-8 text-center">
          <h2 className="font-titulo font-bold text-3xl">¿Se te antojó?</h2>
          <p className="text-white/70 mt-2">Pídelo en el local o a domicilio.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <BotonEnlace
              url={ENLACES.uberEats}
              externo
              alFaltar={() => proximamente.abrir('Uber Eats')}
              className="px-6 py-3 rounded-full bg-uber text-white font-semibold flex items-center gap-2 hover:bg-[#05a357]"
            >
              Uber Eats <ExternalLink className="w-4 h-4" />
            </BotonEnlace>
            <BotonEnlace
              url={ENLACES.pedidosYa}
              externo
              alFaltar={() => proximamente.abrir('PedidosYa')}
              className="px-6 py-3 rounded-full bg-pedidosya text-white font-semibold flex items-center gap-2 hover:bg-[#c90023]"
            >
              PedidosYa <ExternalLink className="w-4 h-4" />
            </BotonEnlace>
          </div>
          <a
            href={ENLACES.nutrifit}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-7 font-semibold text-oliva hover:underline"
          >
            <Dumbbell className="w-4 h-4" /> Ver también la carta Nutrifit & Proteicos
          </a>
        </section>
      </main>

      <PiePagina />

      {proximamente.titulo && <ModalProximamente titulo={proximamente.titulo} alCerrar={proximamente.cerrar} />}
    </>
  );
}
