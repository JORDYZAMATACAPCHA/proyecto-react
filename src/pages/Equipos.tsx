import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGet } from '../hooks/useGet';
import { useDebounce } from '../hooks/useDebounce';
import { useEnviar } from '../hooks/useEnviar';
import type { RespuestaEquipos, Equipo } from '../types';
import {
  Titulo,
  Buscador,
  Tabla,
  BotonEliminar,
  MensajeError,
} from '../styles/Equipos.styles';

function Equipos() {
  const [busqueda, setBusqueda] = useState('');
  const textoBuscado = useDebounce(busqueda, 400);
  const { enviar, error: errorBorrar } = useEnviar();

  let ruta = '/teams';
  if (textoBuscado !== '') {
    ruta = '/teams?q=' + encodeURIComponent(textoBuscado);
  }

  const { datos, cargando, error, recargar } = useGet<RespuestaEquipos>(ruta);

  async function eliminar(equipo: Equipo) {
    const seguro = window.confirm(
      '¿Seguro que quieres eliminar el equipo ' + equipo.name + '?'
    );

    if (!seguro) {
      return;
    }

    const correcto = await enviar('/teams/' + equipo._id, 'DELETE');

    if (correcto) {
      recargar();
    }
  }

  return (
    <div>
      <Titulo>Equipos</Titulo>
      <Buscador
        placeholder="Buscar equipos..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <Link to="/equipos/nuevo">Nuevo equipo</Link>
      {cargando && <p>Cargando equipos...</p>}
      {error !== '' && <MensajeError>{error}</MensajeError>}
      {errorBorrar !== '' && <MensajeError>{errorBorrar}</MensajeError>}
      {!cargando && datos && datos.count === 0 && (
        <p>
          {textoBuscado !== ''
            ? 'No hay equipos que coincidan con «' + textoBuscado + '»'
            : 'Todavía no hay equipos registrados'}
        </p>
      )}
      {!cargando && datos && datos.count > 0 && (
        <>
          <p>
            Mostrando {datos.results.length} de {datos.count} equipos
          </p>
          <Tabla cellPadding={8}>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>País</th>
                <th>Región</th>
                <th>Año de fundación</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {datos.results.map((equipo) => (
                <tr key={equipo._id}>
                  <td>{equipo.name}</td>
                  <td>{equipo.country}</td>
                  <td>{equipo.region}</td>
                  <td>{equipo.foundedYear}</td>
                  <td>
                    <Link to={'/equipos/editar/' + equipo._id}>Editar</Link>{' '}
                    <BotonEliminar onClick={() => eliminar(equipo)}>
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

export default Equipos;
