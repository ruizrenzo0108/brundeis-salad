import { Clock, MapPin, MessageCircle, Navigation } from 'lucide-react';
import { SITIO } from '../datos/sitio';
import { linkMapa, linkMapaIncrustado } from '../utilidades/formato';
import IconoInstagram from './IconoInstagram';

export default function Ubicacion() {
  return (
    <section id="ubicacion" className="pb-20 md:pb-28 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-5">
        <div className="rounded-[2rem] overflow-hidden bg-white border border-bosque/10 grid lg:grid-cols-2">
          <div className="p-8 md:p-12">
            <p className="text-marca font-semibold tracking-[0.2em] text-xs uppercase">Visítanos</p>
            <h2 className="font-titulo font-bold text-4xl mt-3">Te esperamos</h2>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <MapPin className="w-6 h-6 text-marca shrink-0" />
                <div>
                  <p className="font-semibold">Dirección</p>
                  <p className="text-bosque/75">{SITIO.direccion}</p>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock className="w-6 h-6 text-marca shrink-0" />
                <div className="flex-1">
                  <p className="font-semibold">Horario</p>
                  <dl className="text-bosque/75">
                    {SITIO.horario.map((h) => (
                      <div key={h.dias} className="flex justify-between gap-4 max-w-xs">
                        <dt>{h.dias}</dt>
                        <dd className="whitespace-nowrap">{h.horas}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <div className="flex gap-4">
                <IconoInstagram className="w-6 h-6 text-marca shrink-0" />
                <div>
                  <p className="font-semibold">Instagram</p>
                  <a href={SITIO.instagram.url} target="_blank" rel="noopener noreferrer" className="text-bosque/75 underline hover:text-marca">
                    {SITIO.instagram.usuario}
                  </a>
                </div>
              </div>
              {SITIO.whatsapp && (
                <div className="flex gap-4">
                  <MessageCircle className="w-6 h-6 text-marca shrink-0" />
                  <a href={`https://wa.me/${SITIO.whatsapp}`} target="_blank" rel="noopener noreferrer" className="underline">
                    Escríbenos por WhatsApp
                  </a>
                </div>
              )}
            </div>

            <a
              href={linkMapa(SITIO.busquedaMapa)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-2 px-6 py-3 rounded-full bg-marca text-white font-semibold hover:bg-hoja transition-colors"
            >
              <Navigation className="w-4 h-4" /> Cómo llegar
            </a>
          </div>

          <div className="min-h-[320px] bg-arena">
            <iframe
              title={`Mapa de ${SITIO.nombre}`}
              src={linkMapaIncrustado(SITIO.busquedaMapa)}
              className="w-full h-full min-h-[320px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
