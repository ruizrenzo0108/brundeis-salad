import { useEffect } from 'react';
import { Info } from 'lucide-react';
import { SITIO } from '../datos/sitio';
import IconoInstagram from './IconoInstagram';

// Aviso que aparece al tocar una opción cuyo link aún no está listo.
export default function ModalProximamente({ titulo, alCerrar }) {
  // Cerrar con la tecla Escape
  useEffect(() => {
    const alPresionar = (e) => e.key === 'Escape' && alCerrar();
    window.addEventListener('keydown', alPresionar);
    return () => window.removeEventListener('keydown', alPresionar);
  }, [alCerrar]);

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={alCerrar}
      role="dialog"
      aria-modal="true"
      aria-labelledby="titulo-modal"
    >
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4" onClick={(e) => e.stopPropagation()}>
        <div className="w-12 h-12 rounded-full bg-menta text-bosque flex items-center justify-center mx-auto">
          <Info className="w-6 h-6" />
        </div>
        <div className="text-center">
          <h3 id="titulo-modal" className="font-titulo font-bold text-xl text-bosque">
            {titulo}: muy pronto
          </h3>
          <p className="text-sm text-bosque/75 mt-2 leading-relaxed">
            Estamos afinando los últimos detalles de este canal. Mientras tanto, revisa nuestras novedades en Instagram.
          </p>
        </div>
        <div className="pt-2 flex gap-3">
          <button
            type="button"
            onClick={alCerrar}
            className="w-1/2 py-2.5 rounded-xl border border-bosque/20 text-sm font-semibold text-bosque hover:bg-bosque/5"
          >
            Cerrar
          </button>
          <a
            href={SITIO.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-1/2 py-2.5 rounded-xl bg-bosque text-white text-sm font-semibold hover:bg-hoja flex items-center justify-center gap-1.5"
          >
            <IconoInstagram className="w-4 h-4" />
            Instagram
          </a>
        </div>
      </div>
    </div>
  );
}
