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
  totalEarnings: number;
  isActive: boolean;
}

export interface RespuestaEquipos {
  count: number;
  results: Equipo[];
}

export interface RespuestaEquipo {
  data: Equipo;
}