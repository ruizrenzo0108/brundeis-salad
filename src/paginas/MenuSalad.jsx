import { ArrowDown, ArrowLeft, Dumbbell, ExternalLink } from 'lucide-react';
import BotonEnlace from '../componentes/BotonEnlace';
import Logo from '../componentes/Logo';
import ArmadorBowl from '../componentes/menu/ArmadorBowl';
import FotoIngrediente from '../componentes/menu/FotoIngrediente';
import ModalProximamente from '../componentes/ModalProximamente';
import PiePagina from '../componentes/PiePagina';
import { GRUPOS, JUGOS } from '../datos/menu-salad';
import { BOWLS, ENLACES, FOTOS, PROMOS } from '../datos/sitio';
import { formatearPrecio } from '../utilidades/formato';
import useProximamente from '../utilidades/useProximamente';

const SECCIONES = [
  { id: 'armar', nombre: 'Arma tu bowl' },
  { id: 'carta', nombre: 'Ingredientes' },
  { id: 'promos', nombre: 'Promos' },
  { id: 'jugos', nombre: 'Jugos de la casa' },
];

function Encabezado({ eyebrow, titulo, nota }) {
  return (
    <div className="mb-10 max-w-2xl">
      {eyebrow && <p className="text-marca font-semibold tracking-[0.2em] text-xs uppercase">{eyebrow}</p>}
      <h2 className="font-titulo font-bold text-4xl md:text-5xl mt-3 leading-tight [text-wrap:balance]">{titulo}</h2>
      {nota && <p className="mt-3 text-bosque/70 text-lg">{nota}</p>}
    </div>
  );
}

// Tarjeta de ingrediente para la carta (foto redonda + nombre)
function Ingrediente({ ing }) {
  return (
    <li className="flex items-center gap-3.5">
      <FotoIngrediente ingrediente={ing} className="w-16 h-16 shrink-0 shadow-sm ring-1 ring-bosque/5" />
      <div className="min-w-0">
        <p className="font-medium leading-snug">{ing.nombre}</p>
        {ing.detalle && <p className="text-sm text-bosque/60 leading-snug mt-0.5">{ing.detalle}</p>}
      </div>
    </li>
  );
}

function GrupoCarta({ grupo }) {
  const porId = Object.fromEntries(grupo.ingredientes.map((i) => [i.id, i]));
  return (
    <div className="py-10 border-t border-bosque/10 grid lg:grid-cols-[16rem_1fr] gap-6 lg:gap-10">
      <div>
        <h3 className="font-titulo font-bold text-2xl lg:text-3xl">{grupo.nombre}</h3>
        <p className="text-sm text-bosque/60 mt-1">{grupo.ingredientes.length} opciones</p>
      </div>
      {grupo.subgrupos ? (
        <div className="space-y-8">
          {grupo.subgrupos.map((sg) => (
            <div key={sg.nombre}>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-marca mb-4">{sg.nombre}</p>
              <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-4">
                {sg.ids.map((id) => (
                  <Ingrediente key={id} ing={porId[id]} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <ul className="grid sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-4">
          {grupo.ingredientes.map((ing) => (
            <Ingrediente key={ing.id} ing={ing} />
          ))}
        </ul>
      )}
    </div>
  );
}

// Página del Menú Salad (/menu). Solo para ver: no se hacen pedidos aquí.
export default function MenuSalad() {
  const proximamente = useProximamente();

  return (
    <>
      <header className="sticky top-0 z-40 bg-crema/95 backdrop-blur-md border-b border-bosque/10">
        <div className="max-w-6xl mx-auto px-5 h-20 flex items-center justify-between">
          <Logo />
          <a href="/" className="flex items-center gap-1.5 text-sm font-semibold hover:text-marca">
            <ArrowLeft className="w-4 h-4" /> Inicio
          </a>
        </div>
      </header>

      {/* Portada */}
      <section className="relative text-white">
        <img src={FOTOS.portada.src} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/70 to-bosque/30" />
        <div className="relative max-w-6xl mx-auto px-5 pt-20 pb-14 md:pt-28 md:pb-20">
          <p className="text-oliva font-semibold tracking-[0.3em] text-xs uppercase">Brundeis Salad · Carta</p>
          <h1 className="font-titulo font-bold text-5xl md:text-7xl mt-3 leading-[1.02]">Arma tu bowl</h1>
          <p className="mt-4 text-xl md:text-2xl text-white/85 max-w-xl">Fresco, nutritivo y a tu medida.</p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            {BOWLS.map((b) => (
              <span key={b.id} className="px-4 py-2 rounded-full bg-white/10 border border-white/25 backdrop-blur">
                {b.nombre} <strong className="ml-1">{formatearPrecio(b.precio)}</strong>
              </span>
            ))}
          </div>
          <a href="#armar" className="mt-10 inline-flex items-center gap-2 font-semibold text-oliva hover:text-white">
            Empieza a armarlo <ArrowDown className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* Accesos rápidos */}
      <nav className="sticky top-20 z-30 h-14 bg-crema border-b border-bosque/10" aria-label="Secciones">
        <div className="max-w-6xl mx-auto px-5 h-full flex items-center gap-2 overflow-x-auto">
          {SECCIONES.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="shrink-0 px-4 py-2 rounded-full bg-white border border-bosque/15 text-sm font-medium hover:bg-menta"
            >
              {s.nombre}
            </a>
          ))}
        </div>
      </nav>

      <main>
        {/* Armador interactivo */}
        <section id="armar" className="max-w-6xl mx-auto px-5 py-14 md:py-20 scroll-mt-36">
          <Encabezado
            eyebrow="Paso a paso"
            titulo="Juega a armar tu bowl"
            nota="Toca los ingredientes y mira cómo va quedando. Es solo para explorar la carta: los pedidos se hacen en la barra o por delivery."
          />
          <ArmadorBowl />
        </section>

        {/* Carta completa */}
        <section id="carta" className="bg-white scroll-mt-36">
          <div className="max-w-6xl mx-auto px-5 py-16 md:py-24">
            <Encabezado eyebrow="La carta" titulo="Todo lo que puedes elegir" />

            <div className="pb-10 grid lg:grid-cols-[16rem_1fr] gap-6 lg:gap-10">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-marca">Paso 1</p>
                <h3 className="font-titulo font-bold text-2xl lg:text-3xl mt-1">Elige el tamaño</h3>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {BOWLS.map((b) => (
                  <div key={b.id} className={`rounded-3xl p-6 ${b.destacado ? 'bg-bosque text-white' : 'bg-crema'}`}>
                    <div className="flex items-baseline justify-between">
                      <h4 className="font-titulo font-bold text-2xl">{b.nombre}</h4>
                      <span className={`font-titulo font-bold text-2xl ${b.destacado ? 'text-oliva' : 'text-marca'}`}>
                        {formatearPrecio(b.precio)}
                      </span>
                    </div>
                    <ul className={`mt-4 space-y-1.5 ${b.destacado ? 'text-white/85' : 'text-bosque/80'}`}>
                      {b.pasos.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className={b.destacado ? 'text-oliva' : 'text-marca'}>•</span> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-marca pt-6">Paso 2 · Selecciona tus ingredientes</p>
            {GRUPOS.map((g) => (
              <GrupoCarta key={g.id} grupo={g} />
            ))}
          </div>
        </section>

        {/* Promos */}
        <section id="promos" className="max-w-6xl mx-auto px-5 py-16 md:py-24 scroll-mt-36">
          <Encabezado eyebrow="Promociones & combos" titulo="Bowl + algo rico" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROMOS.map((p) => (
              <article key={p.nombre} className="bg-white rounded-3xl overflow-hidden border border-bosque/10 flex flex-col">
                <img src={p.foto} alt={`${p.nombre}: ${p.incluye.join(', ')}`} loading="lazy" className="w-full aspect-[4/3] object-cover object-bottom" />
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-titulo font-bold text-xl">{p.nombre}</h3>
                    <span className="font-titulo font-bold text-2xl text-marca">{formatearPrecio(p.precio)}</span>
                  </div>
                  <p className="mt-3 text-bosque/75 leading-relaxed">{p.incluye.join(' + ')}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Jugos de la casa */}
        <section id="jugos" className="bg-bosque text-white scroll-mt-36">
          <div className="max-w-6xl mx-auto px-5 py-16 md:py-24 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6">
            <div className="col-span-2 sm:col-span-3 lg:col-span-3 self-end pb-2">
              <p className="text-oliva font-semibold tracking-[0.2em] text-xs uppercase">Para acompañar</p>
              <h2 className="font-titulo font-bold text-4xl md:text-6xl mt-3 leading-tight">Jugos de la casa</h2>
              <p className="mt-4 text-white/70 text-lg max-w-md">Naturales, preparados al momento con fruta fresca.</p>
            </div>
            {JUGOS.map((j) => (
              <article key={j.nombre} className="group">
                <div className="overflow-hidden rounded-3xl bg-white/5">
                  {j.foto && (
                    <img
                      src={j.foto}
                      alt={j.nombre}
                      loading="lazy"
                      className="w-full aspect-square object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-2">
                  <h3 className="font-semibold leading-snug">{j.nombre}</h3>
                  <span className="font-titulo font-bold text-lg text-oliva whitespace-nowrap">{formatearPrecio(j.precio)}</span>
                </div>
                {j.detalle && <p className="text-white/60 text-sm mt-1 leading-snug">{j.detalle}</p>}
              </article>
            ))}
          </div>
        </section>

        {/* Cierre */}
        <section className="max-w-6xl mx-auto px-5 py-16 md:py-24">
          <div className="rounded-[2rem] bg-arena p-8 md:p-14 text-center">
            <h2 className="font-titulo font-bold text-4xl md:text-5xl">¿Se te antojó?</h2>
            <p className="text-bosque/70 mt-3 text-lg">Ven a la barra o pídelo a domicilio.</p>
            <div className="flex flex-wrap justify-center gap-3 mt-8">
              <BotonEnlace
                url={ENLACES.uberEats}
                externo
                alFaltar={() => proximamente.abrir('Uber Eats')}
                className="px-7 py-3.5 rounded-full bg-uber text-white font-semibold flex items-center gap-2 hover:bg-[#05a357]"
              >
                Pedir por Uber Eats <ExternalLink className="w-4 h-4" />
              </BotonEnlace>
              <BotonEnlace
                url={ENLACES.pedidosYa}
                externo
                alFaltar={() => proximamente.abrir('PedidosYa')}
                className="px-7 py-3.5 rounded-full bg-pedidosya text-white font-semibold flex items-center gap-2 hover:bg-[#c90023]"
              >
                Pedir por PedidosYa <ExternalLink className="w-4 h-4" />
              </BotonEnlace>
            </div>
            <a
              href={ENLACES.nutrifit}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 font-semibold text-nutrifit hover:underline"
            >
              <Dumbbell className="w-4 h-4" /> Ver también la carta Nutrifit & Proteicos
            </a>
          </div>
        </section>
      </main>

      <PiePagina />

      {proximamente.titulo && <ModalProximamente titulo={proximamente.titulo} alCerrar={proximamente.cerrar} />}
    </>
  );
}
