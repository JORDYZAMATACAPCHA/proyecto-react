import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import type { RespuestaUsuario } from '../types';
import {
  Titulo,
  Formulario,
  Etiqueta,
  Campo,
  Selector,
  Boton,
  TextoError,
} from '../styles/UsuarioFormulario.styles';

function UsuarioFormulario() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [nombre, setNombre] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    setCargando(true);

    api('/users/' + id)
      .then((respuesta: RespuestaUsuario) => {
        const usuario = respuesta.data;
        setNombre(usuario.nombre);
        setUsername(usuario.username || '');
        setEmail(usuario.email);
        setRole(usuario.role);
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, [id]);

  async function enviar(e: FormEvent) {
    e.preventDefault();

    if (nombre === '' || username === '' || email === '') {
      setError('Rellena todos los campos');
      return;
    }

    if (!id && password === '') {
      setError('Rellena todos los campos');
      return;
    }

    if (enviando) {
      return;
    }

    setEnviando(true);
    setError('');

    try {
      if (id) {
        await api('/users/' + id, {
          method: 'PUT',
          body: JSON.stringify({ nombre, username, email, role }),
        });
      } else {
        await api('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ nombre, username, email, password }),
        });
      }

      navigate('/usuarios');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setEnviando(false);
    }
  }

  if (cargando) {
    return <p>Cargando usuario...</p>;
  }

  return (
    <div>
      <Titulo>{id ? 'Editar usuario' : 'Nuevo usuario'}</Titulo>
      <Formulario onSubmit={enviar}>
        <Etiqueta>
          Nombre
          <Campo value={nombre} onChange={(e) => setNombre(e.target.value)} />
        </Etiqueta>
        <Etiqueta>
          Usuario
          <Campo value={username} onChange={(e) => setUsername(e.target.value)} />
        </Etiqueta>
        <Etiqueta>
          Correo
          <Campo
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </Etiqueta>
        {!id && (
          <Etiqueta>
            Contraseña (mínimo 6, con mayúscula, minúscula y símbolo)
            <Campo
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </Etiqueta>
        )}
        {id && (
          <Etiqueta>
            Rol
            <Selector value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="user">user</option>
              <option value="admin">admin</option>
            </Selector>
          </Etiqueta>
        )}
        {error !== '' && <TextoError>{error}</TextoError>}
        <Boton type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Guardar'}
        </Boton>
        <Link to="/usuarios">Cancelar</Link>
      </Formulario>
    </div>
  );
}

export default UsuarioFormulario;