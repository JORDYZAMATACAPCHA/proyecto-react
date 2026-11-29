import { useGet } from '../hooks/useGet';
import type { RespuestaEquipos } from '../types';
import { Titulo, Tabla } from '../styles/Equipos.styles';

function Equipos() {
  const { datos, cargando, error } = useGet<RespuestaEquipos>('/teams');

  if (cargando) {
    return <p>Cargando equipos...</p>;
  }

  if (error !== '') {
    return <p>{error}</p>;
  }

  return (
    <div>
      <Titulo>Equipos</Titulo>
      <p>
        Mostrando {datos?.results.length} de {datos?.count} equipos
      </p>
      <Tabla cellPadding={8}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>País</th>
            <th>Región</th>
            <th>Año de fundación</th>
            <th>Ganancias totales</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {datos?.results.map((equipo) => (
            <tr key={equipo._id}>
              <td>{equipo.name}</td>
              <td>{equipo.country}</td>
              <td>{equipo.region}</td>
              <td>{equipo.foundedYear}</td>
              <td>${equipo.totalEarnings.toLocaleString()}</td>
              <td>{equipo.isActive ? 'Activo' : 'Inactivo'}</td>
            </tr>
          ))}
        </tbody>
      </Tabla>
    </div>
  );
}

export default Equipos;