import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import type { RespuestaEquipo } from '../types';
import {
  Titulo,
  Formulario,
  Etiqueta,
  Campo,
  Selector,
  Boton,
  TextoError,
} from '../styles/EquipoFormulario.styles';

const REGIONES = [
  'Europe',
  'CIS',
  'North America',
  'South America',
  'China',
  'Southeast Asia',
  'MENA',
  'Other',
];

function EquipoFormulario() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [name, setName] = useState('');
  const [region, setRegion] = useState('');
  const [country, setCountry] = useState('');
  const [foundedYear, setFoundedYear] = useState('');
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    setCargando(true);

    api('/teams/' + id)
      .then((respuesta: RespuestaEquipo) => {
        const equipo = respuesta.data;
        setName(equipo.name);
        setRegion(equipo.region || '');
        setCountry(equipo.country || '');
        setFoundedYear(String(equipo.foundedYear || ''));
      })
      .catch((err) => setError(err.message))
      .finally(() => setCargando(false));
  }, [id]);

  async function enviar(e: FormEvent) {
    e.preventDefault();

    if (name === '' || region === '' || country === '' || foundedYear === '') {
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
        name,
        region,
        country,
        foundedYear: Number(foundedYear),
      });

      if (id) {
        await api('/teams/' + id, { method: 'PUT', body: cuerpo });
      } else {
        await api('/teams', { method: 'POST', body: cuerpo });
      }

      navigate('/equipos');
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
    } finally {
      setEnviando(false);
    }
  }

  if (cargando) {
    return <p>Cargando equipo...</p>;
  }

  return (
    <div>
      <Titulo>{id ? 'Editar equipo' : 'Nuevo equipo'}</Titulo>
      <Formulario onSubmit={enviar}>
        <Etiqueta>
          Nombre
          <Campo value={name} onChange={(e) => setName(e.target.value)} />
        </Etiqueta>
        <Etiqueta>
          Región
          <Selector value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">Elige una región</option>
            {REGIONES.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </Selector>
        </Etiqueta>
        <Etiqueta>
          País
          <Campo value={country} onChange={(e) => setCountry(e.target.value)} />
        </Etiqueta>
        <Etiqueta>
          Año de fundación
          <Campo
            type="number"
            value={foundedYear}
            onChange={(e) => setFoundedYear(e.target.value)}
          />
        </Etiqueta>
        {error !== '' && <TextoError>{error}</TextoError>}
        <Boton type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Guardar'}
        </Boton>
        <Link to="/equipos">Cancelar</Link>
      </Formulario>
    </div>
  );
}

export default EquipoFormulario;