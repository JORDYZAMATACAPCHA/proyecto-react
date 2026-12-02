import { useAuth } from '../hooks/useAuth';
import { useGet } from '../hooks/useGet';
import type { RespuestaTotal } from '../types';
import {
  Caja,
  Titulo,
  Subtitulo,
  Resumen,
  Tarjeta,
  Numero,
} from '../styles/Inicio.styles';

function Inicio() {
  const { usuario } = useAuth();
  const jugadores = useGet<RespuestaTotal>('/players?limit=1');
  const equipos = useGet<RespuestaTotal>('/teams?limit=1');
  const usuarios = useGet<RespuestaTotal>('/users?limit=1');

  return (
    <Caja>
      <Titulo>Bienvenido, {usuario?.username}</Titulo>
      <p>Desde aquí gestionas los jugadores y los equipos de Dota 2 tambien los usuarios registrados.</p>
      <Subtitulo>Reporte general</Subtitulo>
      <Resumen>
        <Tarjeta>
          <strong>Jugadores</strong>
          <Numero>{jugadores.datos?.count}</Numero>
          <small>Total de jugadores registrados</small>
        </Tarjeta>
        <Tarjeta>
          <strong>Equipos</strong>
          <Numero>{equipos.datos?.count}</Numero>
          <small>Total de equipos registrados</small>
        </Tarjeta>
        <Tarjeta>
          <strong>Usuarios</strong>
          <Numero>{usuarios.datos?.count}</Numero>
          <small>Total de usuarios registrados</small>
        </Tarjeta>
      </Resumen>
    </Caja>

  );
}

export default Inicio;
