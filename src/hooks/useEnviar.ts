import { useState } from 'react';
import { api } from '../services/api';

type Metodo = 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export function useEnviar() {
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState('');

  async function enviar(ruta: string, metodo: Metodo, cuerpo?: object) {
    if (enviando) {
      return false;
    }

    setEnviando(true);
    setError('');

    try {
      await api(ruta, {
        method: metodo,
        body: cuerpo ? JSON.stringify(cuerpo) : undefined,
      });
      return true;
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      }
      return false;
    } finally {
      setEnviando(false);
    }
  }

  return { enviar, enviando, error };
}