import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGet } from '../hooks/useGet';
import { useDebounce } from '../hooks/useDebounce';
import { api } from '../services/api';
import type { RespuestaJugadores, Jugador } from '../types';
import {
  Titulo,
  Buscador,
  Tabla,
  BotonEliminar,
  MensajeError,
} from '../styles/Jugadores.styles';

function Jugadores() {
  const [busqueda, setBusqueda] = useState('');
  const [errorBorrar, setErrorBorrar] = useState('');
  const textoBuscado = useDebounce(busqueda, 400);

  let ruta = '/players';
  if (textoBuscado !== '') {
    ruta = '/players?q=' + encodeURIComponent(textoBuscado);
  }

  const { datos, cargando, error, recargar } =
    useGet<RespuestaJugadores>(ruta);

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

  return (
    <div>
      <Titulo>Jugadores</Titulo>
      <Buscador
        placeholder="Buscar jugadores..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <Link to="/jugadores/nuevo">Nuevo jugador</Link>
      {cargando && <p>Cargando jugadores...</p>}
      {error !== '' && <MensajeError>{error}</MensajeError>}
      {errorBorrar !== '' && <MensajeError>{errorBorrar}</MensajeError>}
      {!cargando && datos && datos.count === 0 && (
        <p>No se encontraron jugadores</p>
      )}
      {!cargando && datos && datos.count > 0 && (
        <>
          <p>
            Mostrando {datos.results.length} de {datos.count} jugadores
          </p>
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
              {datos.results.map((jugador) => (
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
        </>
      )}
    </div>
  );
}

export default Jugadores;