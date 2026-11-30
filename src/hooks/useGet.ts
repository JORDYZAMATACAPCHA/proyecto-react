import { useEffect, useState } from 'react';
import { api } from '../services/api';

export function useGet<T>(ruta: string) {
  const [datos, setDatos] = useState<T | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);

  useEffect(() => {
    const controlador = new AbortController();

    setCargando(true);
    setError('');

    api(ruta, { signal: controlador.signal })
      .then((respuesta) => setDatos(respuesta))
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
    
  }, [ruta, version]);

  function recargar() {
    setVersion(version + 1);
  }

  return { datos, cargando, error, recargar };
}