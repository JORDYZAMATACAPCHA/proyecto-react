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
  position: string;
  mmr: number;
  team?: { name: string } | string | null;
}

export interface RespuestaJugadores {
  count: number;
  results: Jugador[];
}