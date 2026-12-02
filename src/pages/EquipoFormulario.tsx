import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';
import { useEnviar } from '../hooks/useEnviar';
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
  const { enviar: guardar, enviando, error: errorEnvio } = useEnviar();
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    if (!id) {
      return;
    }

    const controlador = new AbortController();

    setCargando(true);

    api('/teams/' + id, { signal: controlador.signal })
      .then((respuesta: RespuestaEquipo) => {
        const equipo = respuesta.data;
        setName(equipo.name);
        setRegion(equipo.region || '');
        setCountry(equipo.country || '');
        setFoundedYear(String(equipo.foundedYear || ''));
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

    if (name === '' || region === '' || country === '' || foundedYear === '') {
      setError('Rellena todos los campos');
      return;
    }

    setError('');

    const cuerpo = {
      name,
      region,
      country,
      foundedYear: Number(foundedYear),
    };

    const correcto = id
      ? await guardar('/teams/' + id, 'PUT', cuerpo)
      : await guardar('/teams', 'POST', cuerpo);

    if (correcto) {
      navigate('/equipos');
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
        {(error !== '' || errorEnvio !== '') && (
          <TextoError>{error || errorEnvio}</TextoError>
        )}
        <Boton type="submit" disabled={enviando}>
          {enviando ? 'Guardando...' : 'Guardar'}
        </Boton>
        <Link to="/equipos">Cancelar</Link>
      </Formulario>
    </div>
  );
}

export default EquipoFormulario;
