import { useCallback, useState } from 'react';

// Controla el modal de "Próximamente".
// Uso: const { abrir, titulo, cerrar } = useProximamente();
export default function useProximamente() {
  const [titulo, setTitulo] = useState(null);
  const abrir = useCallback((nuevoTitulo) => setTitulo(nuevoTitulo), []);
  const cerrar = useCallback(() => setTitulo(null), []);
  return { titulo, abrir, cerrar };
}
