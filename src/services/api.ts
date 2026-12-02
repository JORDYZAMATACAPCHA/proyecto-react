const API_URL = import.meta.env.VITE_API_URL;

export async function api(ruta: string, opciones: RequestInit = {}) {
  const token = localStorage.getItem('token');

  const respuesta = await fetch(API_URL + ruta, {
    ...opciones,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}),
    },
  }); 

  if (respuesta.status === 204) {
    return null;
  }

  const datos = await respuesta.json().catch(() => null);

  if (respuesta.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
    throw new Error('Sesión caducada');
  }

  if (!respuesta.ok) {
    let mensaje = datos?.message || 'Error ' + respuesta.status;

    if (datos?.details) {
      mensaje = mensaje + ': ' + datos.details.join(', ');
    }

    throw new Error(mensaje);
  }

  return datos;
}