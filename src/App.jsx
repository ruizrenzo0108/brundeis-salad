import React, { useState } from 'react';
import { 
  MapPin, 
  Clock, 
  ArrowRight, 
  Salad, 
  Coffee, 
  ShoppingBag, 
  ExternalLink,
  ChevronRight,
  Sparkles,
  Phone,
  Info
} from 'lucide-react';

// Icono SVG oficial de Instagram (evita problemas de compatibilidad con paquetes externos)
const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

// ==========================================
// CONFIGURACIÓN CENTRALIZADA DE DESTINOS
// ==========================================
// Cuando tengas las URLs listas, solo reemplaza el null por el enlace entre comillas.
const CONFIG = {
  menuSaladUrl: null,       // Ej: "https://menu.boulevardbrundeis.cl/salad"
  desayunosFitUrl: null,    // Ej: "https://menu.boulevardbrundeis.cl/desayunos-fit"
  uberEatsUrl: null,        // Ej: "https://www.ubereats.com/store/brundeis-salad/..."
  pedidosYaUrl: null,       // Ej: "https://www.pedidosya.cl/restaurantes/antofagasta/..."
  
  // Canales oficiales activos
  instagramUrl: "https://www.instagram.com/brundeis_salad/",
  boulevardUrl: "https://boulevardbrundeis.cl",
  
  // Información de contacto y ubicación
  direccion: "Boulevard Brundeis, Antofagasta, Chile",
  horario: "Lunes a Domingo • 09:00 a 22:00 hrs",
  whatsapp: "+56 9 1234 5678"
};

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");

  const handleActionClick = (url, title) => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    } else {
      setModalTitle(title);
      setModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] text-[#1E3F20] font-sans antialiased selection:bg-[#2D5A27] selection:text-white">
      {/* 1. BARRA DE NAVEGACIÓN */}
      <header className="sticky top-0 z-40 bg-[#FAF9F5]/90 backdrop-blur-md border-b border-[#1E3F20]/10">
        <div className="max-w-6xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1E3F20] flex items-center justify-center text-white font-bold text-xl shadow-inner">
              B
            </div>
            <div>
              <span className="block font-serif text-xl tracking-tight font-bold text-[#1E3F20]">Brundeis Salad</span>
              <span className="block text-[10px] tracking-widest uppercase font-semibold text-[#6B8E23]">Boulevard Brundeis</span>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#opciones" className="hover:text-[#2D5A27] transition-colors">Carta & Pedidos</a>
            <a href="#galeria" className="hover:text-[#2D5A27] transition-colors">Gastronomía</a>
            <a href="#contacto" className="hover:text-[#2D5A27] transition-colors">Ubicación</a>
            <a 
              href={CONFIG.instagramUrl} 
              target="_blank" 
              rel="noreferrer"
              className="p-2 rounded-full hover:bg-[#1E3F20]/5 text-[#1E3F20] transition-colors"
              title="Síguenos en Instagram"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => handleActionClick(CONFIG.menuSaladUrl, "Menú Salad")}
              className="px-5 py-2.5 rounded-full bg-[#1E3F20] text-white text-xs md:text-sm font-semibold tracking-wide hover:bg-[#2D5A27] transition-all shadow-sm"
            >
              Ver Menú
            </button>
          </div>
        </div>
      </header>

      {/* 2. PORTADA PRINCIPAL */}
      <section className="relative pt-12 pb-16 md:pt-20 md:pb-24 overflow-hidden border-b border-[#1E3F20]/5">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#EBF3E8] text-[#1E3F20] text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-[#6B8E23]" />
              Cocina Saludable en Antofagasta
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-[#1E3F20] leading-[1.1]">
              Frescura que <br />
              <span className="italic font-normal text-[#2D5A27]">se disfruta.</span>
            </h1>
            <p className="text-base sm:text-lg text-[#1E3F20]/80 leading-relaxed max-w-lg">
              Descubre nuestras opciones frescas y encuentra tu próxima comida favorita. Bowls equilibrados, ensaladas de autor y desayunos fit pensados para tu bienestar.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#opciones"
                className="px-7 py-3.5 rounded-full bg-[#1E3F20] text-white font-medium text-sm hover:bg-[#2D5A27] transition-all flex items-center gap-2 shadow-md shadow-[#1E3F20]/10"
              >
                Explorar Opciones
                <ArrowRight className="w-4 h-4" />
              </a>
              <a 
                href={CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 rounded-full bg-white text-[#1E3F20] font-medium text-sm border border-[#1E3F20]/15 hover:bg-white/80 transition-all flex items-center gap-2 shadow-sm"
              >
                <InstagramIcon className="w-4 h-4 text-[#E1306C]" />
                @brundeis_salad
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="w-full aspect-square rounded-3xl overflow-hidden shadow-2xl bg-[#EFECE6] border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1000&q=80" 
                alt="Ensalada fresca Brundeis Salad" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. SECCIÓN PRINCIPAL: CUATRO OPCIONES */}
      <section id="opciones" className="py-20 max-w-6xl mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl font-serif font-bold text-[#1E3F20]">Carta & Plataformas</h2>
          <p className="text-[#1E3F20]/75 text-sm mt-2">
            Accede a nuestra propuesta gastronómica o realiza tus pedidos a través de los canales oficiales.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Opción 1: Menú Salad */}
          <div className="bg-white rounded-2xl p-6 border border-[#1E3F20]/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EBF3E8] flex items-center justify-center text-[#1E3F20] mb-5">
                <Salad className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1E3F20] mb-2">Menú Salad</h3>
              <p className="text-xs text-[#1E3F20]/70 leading-relaxed mb-6">
                Ensaladas de autor, bowls frescos y preparaciones con ingredientes seleccionados.
              </p>
            </div>
            <button 
              onClick={() => handleActionClick(CONFIG.menuSaladUrl, "Menú Salad")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                CONFIG.menuSaladUrl 
                  ? "bg-[#1E3F20] text-white hover:bg-[#2D5A27]" 
                  : "bg-[#1E3F20]/5 text-[#1E3F20]/70 hover:bg-[#1E3F20]/10"
              }`}
            >
              {CONFIG.menuSaladUrl ? "Ver Menú Completo" : "Próximamente"}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Opción 2: Desayunos Fit */}
          <div className="bg-white rounded-2xl p-6 border border-[#1E3F20]/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#FFF6E5] flex items-center justify-center text-[#B87A00] mb-5">
                <Coffee className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1E3F20] mb-2">Desayunos Fit</h3>
              <p className="text-xs text-[#1E3F20]/70 leading-relaxed mb-6">
                Comienza el día con energía: opciones balanceadas, bowls matutinos y recetas nutritivas.
              </p>
            </div>
            <button 
              onClick={() => handleActionClick(CONFIG.desayunosFitUrl, "Desayunos Fit")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                CONFIG.desayunosFitUrl 
                  ? "bg-[#1E3F20] text-white hover:bg-[#2D5A27]" 
                  : "bg-[#1E3F20]/5 text-[#1E3F20]/70 hover:bg-[#1E3F20]/10"
              }`}
            >
              {CONFIG.desayunosFitUrl ? "Ver Desayunos" : "Próximamente"}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Opción 3: Uber Eats */}
          <div className="bg-white rounded-2xl p-6 border border-[#1E3F20]/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#06C167]/10 flex items-center justify-center text-[#06C167] mb-5">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1E3F20] mb-2">Uber Eats</h3>
              <p className="text-xs text-[#1E3F20]/70 leading-relaxed mb-6">
                Pide directamente a tu domicilio u oficina a través de la plataforma Uber Eats.
              </p>
            </div>
            <button 
              onClick={() => handleActionClick(CONFIG.uberEatsUrl, "Uber Eats")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                CONFIG.uberEatsUrl 
                  ? "bg-[#06C167] text-white hover:bg-[#05a357]" 
                  : "bg-[#1E3F20]/5 text-[#1E3F20]/70 hover:bg-[#1E3F20]/10"
              }`}
            >
              {CONFIG.uberEatsUrl ? "Pedir por Uber Eats" : "Próximamente"}
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Opción 4: PedidosYa */}
          <div className="bg-white rounded-2xl p-6 border border-[#1E3F20]/10 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow">
            <div>
              <div className="w-12 h-12 rounded-xl bg-[#EA0029]/10 flex items-center justify-center text-[#EA0029] mb-5">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-[#1E3F20] mb-2">PedidosYa</h3>
              <p className="text-xs text-[#1E3F20]/70 leading-relaxed mb-6">
                Encuentra nuestro local en PedidosYa y disfruta de entrega rápida en Antofagasta.
              </p>
            </div>
            <button 
              onClick={() => handleActionClick(CONFIG.pedidosYaUrl, "PedidosYa")}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors ${
                CONFIG.pedidosYaUrl 
                  ? "bg-[#EA0029] text-white hover:bg-[#c90023]" 
                  : "bg-[#1E3F20]/5 text-[#1E3F20]/70 hover:bg-[#1E3F20]/10"
              }`}
            >
              {CONFIG.pedidosYaUrl ? "Pedir por PedidosYa" : "Próximamente"}
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 4. GALERÍA VISUAL */}
      <section id="galeria" className="py-16 bg-[#F3F0E6] border-y border-[#1E3F20]/5">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#6B8E23] font-bold">Experiencia Culinaria</span>
              <h2 className="text-3xl font-serif font-bold text-[#1E3F20] mt-1">Nuestra Propuesta Fresca</h2>
            </div>
            <a 
              href={CONFIG.instagramUrl} 
              target="_blank" 
              rel="noreferrer"
              className="mt-4 md:mt-0 text-xs font-semibold text-[#1E3F20] hover:text-[#2D5A27] flex items-center gap-1.5"
            >
              Ver más preparaciones en Instagram <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=700&q=80" 
                alt="Bowls nutritivos"
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h4 className="font-serif font-bold text-lg text-[#1E3F20]">Ingredientes Seleccionados</h4>
                <p className="text-xs text-[#1E3F20]/70 mt-1">Combinaciones balanceadas con vegetales y aderezos pensados para el día a día.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=700&q=80" 
                alt="Desayunos Fit"
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h4 className="font-serif font-bold text-lg text-[#1E3F20]">Mañanas Llenas de Vitalidad</h4>
                <p className="text-xs text-[#1E3F20]/70 mt-1">Desayunos fit ligeros para arrancar la jornada con energía natural.</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <img 
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=700&q=80" 
                alt="Presentación gastronómica"
                className="w-full h-56 object-cover"
              />
              <div className="p-5">
                <h4 className="font-serif font-bold text-lg text-[#1E3F20]">Preparación al Momento</h4>
                <p className="text-xs text-[#1E3F20]/70 mt-1">Texturas crujientes y frescura real en cada plato servido.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. UBICACIÓN Y CONTACTO */}
      <section id="contacto" className="py-20 max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-3xl p-8 md:p-12 border border-[#1E3F20]/10 shadow-sm grid md:grid-cols-2 gap-8 items-center">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#6B8E23] font-bold">Encuéntranos</span>
            <h2 className="text-3xl font-serif font-bold text-[#1E3F20] mt-1 mb-6">Boulevard Brundeis</h2>
            
            <div className="space-y-4 text-sm text-[#1E3F20]/80">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#6B8E23] shrink-0 mt-0.5" />
                <span>{CONFIG.direccion}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-[#6B8E23] shrink-0 mt-0.5" />
                <span>{CONFIG.horario}</span>
              </div>
              <div className="flex items-start gap-3">
                <InstagramIcon className="w-5 h-5 text-[#6B8E23] shrink-0 mt-0.5" />
                <a href={CONFIG.instagramUrl} target="_blank" rel="noreferrer" className="underline hover:text-[#1E3F20]">
                  @brundeis_salad
                </a>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#1E3F20]/10 flex flex-wrap gap-4 items-center">
              <a 
                href={CONFIG.boulevardUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-[#1E3F20] hover:underline"
              >
                Conocer Boulevard Brundeis →
              </a>
            </div>
          </div>

          <div className="h-64 rounded-2xl bg-[#EFECE6] border border-[#1E3F20]/10 flex flex-col items-center justify-center text-center p-6">
            <MapPin className="w-10 h-10 text-[#6B8E23] mb-3" />
            <p className="font-semibold text-sm text-[#1E3F20]">Antofagasta, Chile</p>
            <p className="text-xs text-[#1E3F20]/60 mt-1 max-w-xs">
              Ubicados en el corazón de Boulevard Brundeis. Espacio gastronómico para disfrutar in situ o pedir para llevar.
            </p>
          </div>
        </div>
      </section>

      {/* 6. PIE DE PÁGINA */}
      <footer className="bg-[#1E3F20] text-white py-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-sm">
              B
            </div>
            <div>
              <p className="font-serif font-bold text-sm">Brundeis Salad</p>
              <p className="text-[10px] text-white/60">Boulevard Brundeis • Antofagasta</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-white/70">
            <a href="#opciones" className="hover:text-white transition-colors">Menú</a>
            <a href="#contacto" className="hover:text-white transition-colors">Ubicación</a>
            <a href={CONFIG.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Instagram</a>
            <a href={CONFIG.boulevardUrl} target="_blank" rel="noreferrer" className="hover:text-white transition-colors">Boulevard Brundeis</a>
          </div>

          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Brundeis Salad. Todos los derechos reservados.
          </p>
        </div>
      </footer>

      {/* MODAL INFORMATIVO PARA ENLACES EN PREPARACIÓN */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="w-12 h-12 rounded-full bg-[#EBF3E8] text-[#1E3F20] flex items-center justify-center mx-auto">
              <Info className="w-6 h-6" />
            </div>
            <div className="text-center">
              <h3 className="font-serif font-bold text-xl text-[#1E3F20]">{modalTitle} en Preparación</h3>
              <p className="text-xs text-[#1E3F20]/75 mt-2 leading-relaxed">
                Estamos afinando los últimos detalles de esta carta y canal oficial. Pronto estará disponible en línea.
              </p>
              <p className="text-xs font-semibold text-[#6B8E23] mt-2">
                Consulta nuestras novedades y disponibilidad del día en Instagram.
              </p>
            </div>
            <div className="pt-2 flex gap-3">
              <button 
                onClick={() => setModalOpen(false)}
                className="w-1/2 py-2.5 rounded-xl border border-[#1E3F20]/20 text-xs font-semibold text-[#1E3F20] hover:bg-[#1E3F20]/5"
              >
                Cerrar
              </button>
              <a 
                href={CONFIG.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-1/2 py-2.5 rounded-xl bg-[#1E3F20] text-white text-xs font-semibold text-center hover:bg-[#2D5A27] flex items-center justify-center gap-1.5"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                Ir a Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}