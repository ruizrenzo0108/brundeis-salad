import ArmaTuBowl from '../componentes/ArmaTuBowl';
import Encabezado from '../componentes/Encabezado';
import Galeria from '../componentes/Galeria';
import ModalProximamente from '../componentes/ModalProximamente';
import Opciones from '../componentes/Opciones';
import PiePagina from '../componentes/PiePagina';
import Portada from '../componentes/Portada';
import Promos from '../componentes/Promos';
import Ubicacion from '../componentes/Ubicacion';
import useProximamente from '../utilidades/useProximamente';

// Página principal (/)
export default function Inicio() {
  const proximamente = useProximamente();

  return (
    <>
      <Encabezado transparente />
      <main>
        <Portada />
        <ArmaTuBowl />
        <Promos />
        <Opciones alFaltar={proximamente.abrir} />
        <Galeria />
        <Ubicacion />
      </main>
      <PiePagina />

      {proximamente.titulo && <ModalProximamente titulo={proximamente.titulo} alCerrar={proximamente.cerrar} />}
    </>
  );
}
