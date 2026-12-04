// Logo horizontal: el círculo de la hoja + "BRUNDEIS / SALAD".
// claro = versión blanca para fondos oscuros.
export default function Logo({ claro = false }) {
  return (
    <a href="/" className="flex items-center gap-3" aria-label="Brundeis Salad, inicio">
      <img src={claro ? '/img/logo-marca-blanco.png' : '/img/logo-marca.png'} alt="" className="w-11 h-11 object-contain object-top" />
      <span className={`leading-none ${claro ? 'text-white' : 'text-marca'}`}>
        <span className="block font-titulo font-bold text-[22px] tracking-wide">BRUNDEIS</span>
        <span className="block text-[11px] tracking-[0.55em] font-medium mt-1 pl-0.5">SALAD</span>
      </span>
    </a>
  );
}
