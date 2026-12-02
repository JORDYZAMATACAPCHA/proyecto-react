export interface PerfilUsuario {
  nombre: string;
  username: string;
  email: string;
  role: string;
}

export interface RespuestaPerfil {
  data: PerfilUsuario;
}

export interface Jugador {
  _id: string;
  nickname: string;
  name: string;
  age: number;
  position: string;
  hero: string;
  team: { _id: string; name: string } | null;
}

export interface RespuestaJugadores {
  count: number;
  results: Jugador[];
}

export interface RespuestaJugador {
  data: Jugador;
}

export interface Equipo {
  _id: string;
  name: string;
  region: string;
  country: string;
  foundedYear: number;
}

export interface RespuestaEquipos {
  count: number;
  results: Equipo[];
}

export interface RespuestaEquipo {
  data: Equipo;
}

export interface Usuario {
  _id: string;
  nombre: string;
  username: string;
  email: string;
  role: string;
}

export interface RespuestaUsuarios {
  count: number;
  results: Usuario[];
}

export interface RespuestaUsuario {
  data: Usuario;
}

export interface RespuestaTotal {
  count: number;
}