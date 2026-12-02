import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useGet } from '../hooks/useGet';
import { api } from '../services/api';
import { useEnviar } from '../hooks/useEnviar';
import type { RespuestaEquipos, RespuestaJugador } from '../types';
import {
  Titulo,
  Formulario,
  Etiqueta,
  Campo,
  Selector,
  Boton,
  TextoError,
} from '../styles/JugadorFormulario.styles';

const POSICIONES = [
  'Hard Carry',
  'Mid',
  'Offlane',
  'Soft Support',
  'Hard Support',
];

function JugadorFormulario() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { datos } = useGet<RespuestaEquipos>('/teams?limit=100');

  const [nickname, setNickname] = useState('');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [position, setPosition] = useState('');
  const [hero, setHero] = useState('');
  const [team, setTeam] = useState('');
  const [error, setError] = useState('');
  const { enviar: guardar, enviando, error: errorEnvio } = useEnviar();
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controlador = new AbortController();

    setCargando(true);

    api('/players/' + id, { signal: controlador.signal })
      .then((respuesta: RespuestaJugador) => {
        const jugador = respuesta.data;
        setNickname(jugador.nickname);
        setName(jugador.name);
        setAge(String(jugador.age));
        setPosition(jugador.position);
        setHero(jugador.hero);
        if (jugador.team) {
          setTeam(jugador.team._id);
        }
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

    if (
      nickname === '' ||
      name === '' ||
      age === '' ||
      position === '' ||
      hero === '' ||
      team === ''
    ) {
      setError('Rellena todos los campos');
      return;
    }

    setError('');

    const cuerpo = {
      nickname,
      name,
      age: Number(age),
      position,
      hero,
      team,
    };

    const correcto = id
      ? await guardar('/players/' + id, 'PUT', cuerpo)
      : await guardar('/players', 'POST', cuerpo);

    if (correcto) {
      navigate('/jugadores');
    }
  }

  if (cargando) {
    return <p>Cargando jugador...</p>;
  }

  return (
    <div>
      <Titulo>{id ? 'Editar jugador' : 'Nuevo jugador'}</Titulo>
      <Formulario onSubmit={enviar}>
        <Etiqueta>
          Nickname
          <Campo value={nickname} onChange={(e) => setNickname(e.target.value)} />
        </Etiqueta>
        <Etiqueta>
          Nombre
          <Campo value={name} onChange={(e) => setName(e.target.value)} />
        </Etiqueta>
        <Etiqueta>
          Edad
          <Campo
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </Etiqueta>
        <Etiqueta>
          Posición
          <Selector value={position} onChange={(e) => setPosition(e.target.value)}>
            <option value="">Elige una posición</option>
            {POSICIONES.map((posicion) => (
              <option key={posicion} value={posicion}>
                {posicion}
              </option>
            ))}
          </Selector>
        </Etiqueta>
        <Etiqueta>
          Héroe
          <Campo value={hero} onChange={(e) => setHero(e.target.value)} />
        </Etiqueta>
        <Etiqueta>
          Equipo
          <Selector value={team} onChange={(e) => setTeam(e.target.value)}>
            <option value="">Elige un equipo</option>
            {datos?.results.map((equipo) => (
              <option key={equipo._id} value={equipo._id}>
                {equipo.name}
              </option>
            ))}
          </Selector>
        </Etiqueta>
        {(error !== '' || errorEnvio !== '') && (
          <TextoError>{error || errorEnvio}</TextoError>
        )}
        <Boton type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Guardar'}
        </Boton>
        <Link to="/jugadores">Cancelar</Link>
      </Formulario>
    </div>
  );
}

export default JugadorFormulario;
