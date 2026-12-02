import { Lateral, Enlace } from '../styles/Sidebar.styles';

function Sidebar() {
  return (
    <Lateral>
      <Enlace to="/" end>Inicio</Enlace>
      <Enlace to="/jugadores">Jugadores</Enlace>
      <Enlace to="/equipos">Equipos</Enlace>
      <Enlace to="/usuarios">Usuarios</Enlace>
    </Lateral>
  );
}

export default Sidebar;
