import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import { GRUPOS } from '../../datos/menu-salad';
import { BOWLS } from '../../datos/sitio';
import { formatearPrecio } from '../../utilidades/formato';
import BowlVisual from './BowlVisual';
import FotoIngrediente from './FotoIngrediente';

// Orden en que se arma el bowl (igual que en la barra del local)
const ORDEN = ['carbohidratos', 'vegetales', 'proteinas', 'dressings', 'toppings'];
const PASOS = ['tamano', 'base', ...ORDEN, 'listo'];
const TITULOS = {
  tamano: 'Tamaño',
  base: 'Base',
  carbohidratos: 'Carbohidratos',
  vegetales: 'Vegetales',
  proteinas: 'Proteína',
  dressings: 'Dressing',
  toppings: 'Toppings',
  listo: 'Tu bowl',
};

const VACIO = { carbohidratos: [], vegetales: [], proteinas: [], dressings: [], toppings: [] };

export default function ArmadorBowl() {
  const [tamano, setTamano] = useState(null);
  const [lechuga, setLechuga] = useState(null);
  const [elegidos, setElegidos] = useState(VACIO);
  const [paso, setPaso] = useState(0);
  const [aviso, setAviso] = useState('');

  const grupos = useMemo(() => Object.fromEntries(GRUPOS.map((g) => [g.id, g])), []);
  const porId = useMemo(() => {
    const mapa = {};
    GRUPOS.forEach((g) => g.ingredientes.forEach((i) => (mapa[i.id] = i)));
    return (id) => mapa[id];
  }, []);

  const bowl = BOWLS.find((b) => b.id === tamano);
  const idPaso = PASOS[paso];
  const limite = (grupo) => bowl?.limites[grupo] ?? 0;

  function elegirTamano(id) {
    const nuevo = BOWLS.find((b) => b.id === id);
    setTamano(id);
    // Si baja de grande a mediano, se recortan los ingredientes que sobran
    setElegidos((prev) => Object.fromEntries(ORDEN.map((g) => [g, prev[g].slice(0, nuevo.limites[g])])));
    setAviso('');
    setPaso(1);
  }

  function alternar(grupo, id) {
    setAviso('');
    const lista = elegidos[grupo];
    const max = limite(grupo);
    if (lista.includes(id)) {
      setElegidos({ ...elegidos, [grupo]: lista.filter((x) => x !== id) });
    } else if (max === 1) {
      setElegidos({ ...elegidos, [grupo]: [id] }); // si lleva uno solo, se reemplaza
    } else if (lista.length >= max) {
      setAviso(
        `Tu ${bowl.nombre.toLowerCase()} lleva ${max} ${grupos[grupo].corto.toLowerCase()}. Quita uno para cambiarlo${
          tamano === 'mediano' ? ' o cambia a bowl grande' : ''
        }.`,
      );
    } else {
      setElegidos({ ...elegidos, [grupo]: [...lista, id] });
    }
  }

  function reiniciar() {
    setTamano(null);
    setLechuga(null);
    setElegidos(VACIO);
    setPaso(0);
    setAviso('');
  }

  const puedeAvanzar = paso === 0 ? Boolean(tamano) : paso === 1 ? lechuga !== null : true;
  const irA = (i) => {
    if (i === 0 || tamano) {
      setPaso(i);
      setAviso('');
    }
  };

  return (
    <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 items-start">
      {/* Bowl: fijo arriba mientras se eligen ingredientes */}
      <div className="sticky top-[136px] lg:top-36 z-20 bg-crema/95 backdrop-blur lg:bg-transparent -mx-5 px-5 pb-3 lg:mx-0 lg:px-0">
        <div className="flex lg:block items-center gap-4">
          <div className="w-[42%] max-w-[190px] lg:w-full lg:max-w-[440px] lg:mx-auto shrink-0">
            <BowlVisual tamano={tamano} lechuga={lechuga} elegidos={elegidos} porId={porId} />
          </div>
          <div className="flex-1 lg:mt-6 lg:text-center">
            <p className="font-titulo font-bold text-2xl lg:text-3xl">{bowl ? bowl.nombre : 'Tu bowl'}</p>
            <p className="font-titulo font-bold text-3xl lg:text-4xl text-marca mt-1">{bowl ? formatearPrecio(bowl.precio) : '—'}</p>
            {bowl && (
              <p className="text-sm text-bosque/60 mt-2">
                {ORDEN.map((g) => `${elegidos[g].length}/${limite(g)} ${grupos[g].corto.toLowerCase()}`).join(' · ')}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Pasos */}
      <div className="min-w-0">
        <ol className="flex gap-1.5 overflow-x-auto pb-2 -mx-5 px-5 lg:mx-0 lg:px-0" aria-label="Pasos">
          {PASOS.map((p, i) => {
            const hecho = i < paso;
            const activo = i === paso;
            return (
              <li key={p} className="shrink-0">
                <button
                  type="button"
                  onClick={() => irA(i)}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium border transition-colors ${
                    activo
                      ? 'bg-bosque text-white border-bosque'
                      : hecho
                        ? 'bg-menta text-hoja border-transparent'
                        : 'bg-white border-bosque/15 text-bosque/70'
                  } ${!tamano && i > 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
                  aria-current={activo ? 'step' : undefined}
                >
                  {i + 1}. {TITULOS[p]}
                </button>
              </li>
            );
          })}
        </ol>

        <div className="mt-5 min-h-[320px]">
          {idPaso === 'tamano' && (
            <Paso titulo="Elige el tamaño de tu bowl">
              <div className="grid sm:grid-cols-2 gap-4">
                {BOWLS.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => elegirTamano(b.id)}
                    className={`text-left rounded-3xl p-6 border-2 transition-all ${
                      tamano === b.id ? 'border-marca bg-white shadow-lg' : 'border-bosque/10 bg-white hover:border-marca/50'
                    }`}
                  >
                    <div className="flex items-baseline justify-between">
                      <span className="font-titulo font-bold text-2xl">{b.nombre}</span>
                      <span className="font-titulo font-bold text-2xl text-marca">{formatearPrecio(b.precio)}</span>
                    </div>
                    <ul className="mt-3 text-[15px] text-bosque/75 space-y-1">
                      {b.pasos.map((p) => (
                        <li key={p}>· {p}</li>
                      ))}
                    </ul>
                  </button>
                ))}
              </div>
            </Paso>
          )}

          {idPaso === 'base' && (
            <Paso titulo="¿Quieres base de lechuga?" nota="Es opcional y no cambia el precio.">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { v: true, t: 'Sí, con lechuga' },
                  { v: false, t: 'Sin lechuga' },
                ].map((o) => (
                  <button
                    key={String(o.v)}
                    type="button"
                    onClick={() => {
                      setLechuga(o.v);
                      setPaso(2);
                    }}
                    className={`rounded-3xl p-6 border-2 font-semibold text-lg transition-all ${
                      lechuga === o.v ? 'border-marca bg-white shadow-lg' : 'border-bosque/10 bg-white hover:border-marca/50'
                    }`}
                  >
                    {o.t}
                  </button>
                ))}
              </div>
            </Paso>
          )}

          {ORDEN.includes(idPaso) && (
            <Paso
              titulo={grupos[idPaso].nombre}
              nota={`Elige ${limite(idPaso)} · llevas ${elegidos[idPaso].length}`}
            >
              {aviso && <p className="mb-4 p-3 rounded-2xl bg-[#FFF3E0] text-[#8A4B00] text-sm">{aviso}</p>}
              <div className="grid grid-cols-3 sm:grid-cols-4 xl:grid-cols-5 gap-x-3 gap-y-5">
                {grupos[idPaso].ingredientes.map((ing) => {
                  const sel = elegidos[idPaso].includes(ing.id);
                  const lleno = !sel && limite(idPaso) > 1 && elegidos[idPaso].length >= limite(idPaso);
                  return (
                    <button
                      key={ing.id}
                      type="button"
                      onClick={() => alternar(idPaso, ing.id)}
                      aria-pressed={sel}
                      className={`group flex flex-col items-center text-center transition-opacity ${lleno ? 'opacity-40' : ''}`}
                    >
                      <span className="relative block w-full max-w-[96px] aspect-square">
                        <FotoIngrediente
                          ingrediente={ing}
                          className={`w-full h-full transition-all duration-200 ${
                            sel ? 'ring-4 ring-marca scale-95' : 'ring-1 ring-bosque/10 group-hover:scale-105'
                          }`}
                        />
                        {sel && (
                          <span className="absolute -top-1 -right-1 w-7 h-7 rounded-full bg-marca text-white flex items-center justify-center shadow">
                            <Check className="w-4 h-4" strokeWidth={3} />
                          </span>
                        )}
                      </span>
                      <span className={`mt-2 text-[13px] leading-tight ${sel ? 'font-semibold text-marca' : 'text-bosque/85'}`}>
                        {ing.nombre}
                      </span>
                    </button>
                  );
                })}
              </div>
            </Paso>
          )}

          {idPaso === 'listo' && bowl && (
            <Paso titulo="¡Así queda tu bowl!" nota="Es solo una vista previa. Ven a la barra y arma el tuyo.">
              <div className="bg-white rounded-3xl border border-bosque/10 p-6">
                <dl className="divide-y divide-bosque/10">
                  <Linea etiqueta="Base" valor={lechuga ? 'Lechuga' : 'Sin lechuga'} />
                  {ORDEN.map((g) => (
                    <Linea
                      key={g}
                      etiqueta={grupos[g].corto}
                      valor={elegidos[g].length ? elegidos[g].map((id) => porId(id).nombre).join(', ') : 'Sin elegir'}
                      falta={elegidos[g].length < limite(g)}
                    />
                  ))}
                </dl>
                <div className="mt-5 pt-5 border-t border-bosque/10 flex items-baseline justify-between">
                  <span className="font-semibold">{bowl.nombre}</span>
                  <span className="font-titulo font-bold text-3xl text-marca">{formatearPrecio(bowl.precio)}</span>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={reiniciar}
                  className="px-5 py-3 rounded-full border border-bosque/20 font-semibold flex items-center gap-2 hover:bg-white"
                >
                  <RotateCcw className="w-4 h-4" /> Armar otro
                </button>
              </div>
            </Paso>
          )}
        </div>

        {/* Navegación */}
        {idPaso !== 'listo' && (
          <div className="sticky bottom-0 z-10 -mx-5 px-5 py-3 mt-6 bg-crema/95 backdrop-blur border-t border-bosque/10 lg:static lg:mx-0 lg:px-0 lg:py-0 lg:mt-8 lg:bg-transparent lg:border-0 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => irA(Math.max(0, paso - 1))}
              disabled={paso === 0}
              className="px-5 py-3 rounded-full font-semibold flex items-center gap-2 disabled:opacity-0"
            >
              <ArrowLeft className="w-4 h-4" /> Atrás
            </button>
            <button
              type="button"
              onClick={() => irA(paso + 1)}
              disabled={!puedeAvanzar}
              className="px-6 py-3 rounded-full bg-bosque text-white font-semibold flex items-center gap-2 hover:bg-hoja disabled:opacity-40"
            >
              {PASOS[paso + 1] === 'listo' ? 'Ver mi bowl' : 'Siguiente'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Paso({ titulo, nota, children }) {
  return (
    <div>
      <h3 className="font-titulo font-bold text-2xl md:text-3xl">{titulo}</h3>
      {nota && <p className="text-bosque/65 mt-1 mb-5">{nota}</p>}
      {!nota && <div className="mb-5" />}
      {children}
    </div>
  );
}

function Linea({ etiqueta, valor, falta }) {
  return (
    <div className="py-3 grid grid-cols-[7.5rem_1fr] gap-3">
      <dt className="text-bosque/60 text-sm pt-0.5">{etiqueta}</dt>
      <dd className={falta ? 'text-bosque/80' : 'text-bosque'}>
        {valor}
        {falta && <span className="ml-2 text-xs text-[#8A4B00]">(puedes sumar más)</span>}
      </dd>
    </div>
  );
}
