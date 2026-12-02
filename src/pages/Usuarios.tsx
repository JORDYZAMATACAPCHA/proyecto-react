import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useGet } from '../hooks/useGet';
import { useDebounce } from '../hooks/useDebounce';
import { useEnviar } from '../hooks/useEnviar';
import type { RespuestaUsuarios, Usuario } from '../types';
import {
  Titulo,
  Buscador,
  Tabla,
  BotonEliminar,
  MensajeError,
} from '../styles/Usuarios.styles';

function Usuarios() {
  const sesion = useAuth();
  const [busqueda, setBusqueda] = useState('');
  const { enviar, error: errorBorrar } = useEnviar();
  const textoBuscado = useDebounce(busqueda, 400);

  let ruta = '/users';
  if (textoBuscado !== '') {
    ruta = '/users?q=' + encodeURIComponent(textoBuscado);
  }

  const { datos, cargando, error, recargar } = useGet<RespuestaUsuarios>(ruta);

  async function eliminar(usuario: Usuario) {
    const seguro = window.confirm(
      '¿Seguro que quieres eliminar al usuario ' + usuario.username + '?'
    );

    if (!seguro) {
      return;
    }

    const correcto = await enviar('/users/' + usuario._id, 'DELETE');

    if (correcto) {
      recargar();
    }
  }

  return (
    <div>
      <Titulo>Usuarios</Titulo>
      <Buscador
        placeholder="Buscar usuarios..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <Link to="/usuarios/nuevo">Nuevo usuario</Link>
      {cargando && <p>Cargando usuarios...</p>}
      {error !== '' && <MensajeError>{error}</MensajeError>}
      {errorBorrar !== '' && <MensajeError>{errorBorrar}</MensajeError>}
      {!cargando && datos && datos.count === 0 && (
        <p>
          {textoBuscado !== ''
            ? 'No hay usuarios que coincidan con «' + textoBuscado + '»'
            : 'Todavía no hay usuarios registrados'}
        </p>
      )}
      {!cargando && datos && datos.count > 0 && (
        <>
          <p>
            Mostrando {datos.results.length} de {datos.count} usuarios
          </p>
          <Tabla cellPadding={8}>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Usuario</th>
                <th>Correo</th>
                <th>Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {datos.results.map((usuario) => (
                <tr key={usuario._id}>
                  <td>{usuario.nombre}</td>
                  <td>{usuario.username}</td>
                  <td>{usuario.email}</td>
                  <td>{usuario.role}</td>
                  <td>
                    <Link to={'/usuarios/editar/' + usuario._id}>Editar</Link>{' '}
                    {sesion.usuario?.username !== usuario.username && (
                      <BotonEliminar onClick={() => eliminar(usuario)}>
                        Eliminar
                      </BotonEliminar>
                    )}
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

export default Usuarios;