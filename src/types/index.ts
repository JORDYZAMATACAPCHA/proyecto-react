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
  team: { name: string } | null;
}

export interface RespuestaJugadores {
  count: number;
  results: Jugador[];
}