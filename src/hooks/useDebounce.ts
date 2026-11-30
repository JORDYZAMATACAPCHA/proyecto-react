import { useEffect, useState } from 'react';

export function useDebounce(valor: string, espera: number) {
  const [valorDebounce, setValorDebounce] = useState(valor);

  useEffect(() => {
    const temporizador = setTimeout(() => {
      setValorDebounce(valor);
    }, espera);

    return () => clearTimeout(temporizador);
  }, [valor, espera]);

  return valorDebounce;
}