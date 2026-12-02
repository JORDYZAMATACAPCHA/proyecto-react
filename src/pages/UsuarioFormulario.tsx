import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { useEnviar } from '../hooks/useEnviar';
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
  const { enviar: guardar, enviando, error: errorEnvio } = useEnviar();
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controlador = new AbortController();

    setCargando(true);

    api('/users/' + id, { signal: controlador.signal })
      .then((respuesta: RespuestaUsuario) => {
        const usuario = respuesta.data;
        setNombre(usuario.nombre);
        setUsername(usuario.username || '');
        setEmail(usuario.email);
        setRole(usuario.role);
      })
      .catch((err) => {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      })
      .finally(() => {
        if (!controlador.signal.aborted) {
          setCargando(false);
        }
      });

    return () => controlador.abort();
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

    setError('');

    const correcto = id
      ? await guardar('/users/' + id, 'PUT', { nombre, username, email, role })
      : await guardar('/auth/register', 'POST', {
          nombre,
          username,
          email,
          password,
        });

    if (correcto) {
      navigate('/usuarios');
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
        {(error !== '' || errorEnvio !== '') && (
          <TextoError>{error || errorEnvio}</TextoError>
        )}
        <Boton type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Guardar'}
        </Boton>
        <Link to="/usuarios">Cancelar</Link>
      </Formulario>
    </div>
  );
}

export default UsuarioFormulario;
