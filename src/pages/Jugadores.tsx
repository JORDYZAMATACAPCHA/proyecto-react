import { useGet } from '../hooks/useGet';
import type { RespuestaJugadores } from '../types';
import { Titulo, Tabla } from '../styles/Jugadores.styles';

function Jugadores() {
  const { datos, cargando, error } = useGet<RespuestaJugadores>('/players');

  if (cargando) {
    return <p>Cargando jugadores...</p>;
  }

  if (error !== '') {
    return <p>{error}</p>;
  }

  return (
    <div>
      <Titulo>Jugadores</Titulo>
      <p>
        Mostrando {datos?.results.length} de {datos?.count} jugadores
      </p>
      <Tabla cellPadding={8}>
        <thead>
          <tr>
            <th>Nickname</th>
            <th>Nombre</th>
            <th>Posición</th>
            <th>MMR</th>
            <th>Equipo</th>
          </tr>
        </thead>
        <tbody>
          {datos?.results.map((jugador) => (
            <tr key={jugador._id}>
              <td>{jugador.nickname}</td>
              <td>{jugador.name}</td>
              <td>{jugador.position}</td>
              <td>{jugador.mmr}</td>
              <td>
                {typeof jugador.team === 'object' ? jugador.team?.name : jugador.team}
              </td>
            </tr>
          ))}
        </tbody>
      </Tabla>
    </div>
  );
}

export default Jugadores;