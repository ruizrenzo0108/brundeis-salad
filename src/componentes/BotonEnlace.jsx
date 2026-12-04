// Botón que abre un link. Si el link todavía no existe (null),
// avisa con el modal de "Próximamente" en lugar de no hacer nada.
export default function BotonEnlace({ url, externo = false, alFaltar, className = '', children }) {
  if (!url) {
    return (
      <button type="button" onClick={alFaltar} className={className}>
        {children}
      </button>
    );
  }
  return (
    <a
      href={url}
      className={className}
      {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
    </a>
  );
}
