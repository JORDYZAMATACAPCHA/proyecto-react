import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGet } from '../hooks/useGet';
import { api } from '../services/api';
import type { RespuestaJugadores, Jugador } from '../types';
import {
  Titulo,
  Tabla,
  BotonEliminar,
  MensajeError,
} from '../styles/Jugadores.styles';

function Jugadores() {
  const { datos, cargando, error, recargar } =
    useGet<RespuestaJugadores>('/players');
  const [errorBorrar, setErrorBorrar] = useState('');

  async function eliminar(jugador: Jugador) {
    const seguro = window.confirm(
      '¿Seguro que quieres eliminar a ' + jugador.nickname + '?'
    );

    if (!seguro) {
      return;
    }

    setErrorBorrar('');

    try {
      await api('/players/' + jugador._id, { method: 'DELETE' });
      recargar();
    } catch (err) {
      if (err instanceof Error) {
        setErrorBorrar(err.message);
      }
    }
  }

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
      <Link to="/jugadores/nuevo">Nuevo jugador</Link>
      {errorBorrar !== '' && <MensajeError>{errorBorrar}</MensajeError>}
      <Tabla cellPadding={8}>
        <thead>
          <tr>
            <th>Nickname</th>
            <th>Nombre</th>
            <th>Edad</th>
            <th>Posición</th>
            <th>Héroe</th>
            <th>Equipo</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {datos?.results.map((jugador) => (
            <tr key={jugador._id}>
              <td>{jugador.nickname}</td>
              <td>{jugador.name}</td>
              <td>{jugador.age}</td>
              <td>{jugador.position}</td>
              <td>{jugador.hero}</td>
              <td>{jugador.team?.name}</td>
              <td>
                <Link to={'/jugadores/editar/' + jugador._id}>Editar</Link>{' '}
                <BotonEliminar onClick={() => eliminar(jugador)}>
                  Eliminar
                </BotonEliminar>
              </td>
            </tr>
          ))}
        </tbody>
      </Tabla>
    </div>
  );
}

export default Jugadores;