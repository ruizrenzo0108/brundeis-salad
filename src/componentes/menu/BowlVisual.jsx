import { COLOR_DRESSING } from '../../datos/menu-salad';
import FotoIngrediente from './FotoIngrediente';

// Dibuja el bowl visto desde arriba con lo que el cliente va eligiendo.
// Las posiciones se calculan en % del tamaño del bowl, así se ve igual en celular y computador.
export default function BowlVisual({ tamano, lechuga, elegidos, porId }) {
  const principales = [...elegidos.carbohidratos, ...elegidos.vegetales].map(porId);
  const proteina = elegidos.proteinas.map(porId)[0];
  const toppings = elegidos.toppings.map(porId);
  const dressings = elegidos.dressings;

  const n = principales.length;
  const tam = n <= 2 ? 40 : n <= 4 ? 37 : 32; // diámetro de cada porción, en %
  const radio = n <= 1 ? 0 : n <= 4 ? 26 : 30; // distancia al centro, en %
  const vacio = !tamano;

  return (
    <div className={`relative aspect-square w-full transition-transform duration-500 ${tamano === 'mediano' ? 'scale-[0.9]' : ''}`}>
      {/* Borde de cartón kraft */}
      <div className="absolute inset-0 rounded-full bg-[#C9A27A] shadow-[0_30px_60px_-20px_rgba(27,48,16,0.45),inset_0_-6px_12px_rgba(0,0,0,0.15)]" />
      <div className="absolute inset-[3.5%] rounded-full bg-[#B98F64]" />

      {/* Fondo del bowl: lechuga o vacío */}
      <div
        className="absolute inset-[6%] rounded-full overflow-hidden transition-[background] duration-500 shadow-[inset_0_8px_24px_rgba(0,0,0,0.25)]"
        style={{
          background: lechuga
            ? 'radial-gradient(circle at 30% 30%, #b6d77a 0 14%, transparent 15%), radial-gradient(circle at 70% 35%, #8fbf4d 0 16%, transparent 17%), radial-gradient(circle at 40% 72%, #a5cd62 0 17%, transparent 18%), radial-gradient(circle at 75% 72%, #7aae3b 0 15%, transparent 16%), radial-gradient(circle at 50% 50%, #9ccb5a, #5f9a2a)'
            : '#EFE6D6',
        }}
      >
        {vacio && (
          <p className="absolute inset-0 flex items-center justify-center text-center px-10 text-bosque/50 font-medium">
            Elige un tamaño para empezar
          </p>
        )}

        {/* Carbohidratos y vegetales alrededor */}
        {principales.map((ing, i) => {
          const ang = (i / Math.max(n, 1)) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + radio * Math.cos(ang);
          const y = 50 + radio * Math.sin(ang);
          return (
            <div
              key={ing.id}
              className="absolute aparecer"
              style={{ width: `${tam}%`, height: `${tam}%`, left: `${x - tam / 2}%`, top: `${y - tam / 2}%` }}
            >
              <FotoIngrediente ingrediente={ing} className="w-full h-full shadow-lg ring-2 ring-white/30" />
            </div>
          );
        })}

        {/* Proteína al centro */}
        {proteina && (
          <div key={proteina.id} className="absolute aparecer z-10" style={{ width: '34%', height: '34%', left: '33%', top: '33%' }}>
            <FotoIngrediente ingrediente={proteina} className="w-full h-full shadow-xl ring-4 ring-white/40" />
          </div>
        )}

        {/* Dressing: un chorrito en zigzag sobre el bowl */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full z-20 pointer-events-none">
          {dressings.map((id, i) => (
            <path
              key={id}
              className="chorrito"
              d={
                i === 0
                  ? 'M18 40 Q 26 30 34 42 T 50 42 T 66 42 T 82 40'
                  : 'M20 60 Q 28 70 36 58 T 52 58 T 68 58 T 82 62'
              }
              fill="none"
              stroke={COLOR_DRESSING[id] ?? '#fff'}
              strokeWidth="2.4"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 1px 1px rgba(0,0,0,0.35))' }}
            />
          ))}
        </svg>

        {/* Toppings espolvoreados encima */}
        {toppings.map((ing, i) => (
          <div
            key={ing.id}
            className="absolute aparecer z-30"
            style={{ width: '17%', height: '17%', left: i === 0 ? '58%' : '25%', top: i === 0 ? '24%' : '60%' }}
          >
            <FotoIngrediente ingrediente={ing} className="w-full h-full shadow-lg ring-2 ring-white" />
          </div>
        ))}
      </div>
    </div>
  );
}
