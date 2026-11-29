import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useGet } from '../hooks/useGet';
import { api } from '../services/api';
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
  const [enviando, setEnviando] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    setCargando(true);

    api('/players/' + id)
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
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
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

    if (enviando) {
      return;
    }

    setEnviando(true);
    setError('');

    try {
      const cuerpo = JSON.stringify({
        nickname,
        name,
        age: Number(age),
        position,
        hero,
        team,
      });

      if (id) {
        await api('/players/' + id, { method: 'PUT', body: cuerpo });
      } else {
        await api('/players', { method: 'POST', body: cuerpo });
      }

      navigate('/jugadores');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setEnviando(false);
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
        {error !== '' && <TextoError>{error}</TextoError>}
        <Boton type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Guardar'}
        </Boton>
        <Link to="/jugadores">Cancelar</Link>
      </Formulario>
    </div>
  );
}

export default JugadorFormulario;