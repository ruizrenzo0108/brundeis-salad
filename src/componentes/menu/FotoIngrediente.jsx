import { SIN_FOTO } from '../../datos/menu-salad';

// Foto redonda de un ingrediente. Si no tiene foto, dibuja un círculo de color.
export default function FotoIngrediente({ ingrediente, className = '' }) {
  const color = SIN_FOTO[ingrediente.id];
  if (color) {
    return (
      <span
        className={`block rounded-full ${className}`}
        style={{ background: `radial-gradient(circle at 35% 30%, ${color}cc, ${color} 60%, #3a0d20)` }}
        role="img"
        aria-label={ingrediente.nombre}
      />
    );
  }
  return <img src={ingrediente.foto} alt={ingrediente.nombre} loading="lazy" className={`block rounded-full object-cover ${className}`} />;
}
