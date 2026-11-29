import { useGet } from '../hooks/useGet';
import type { RespuestaJugadores } from '../types';
import { Titulo, Tabla } from '../styles/Jugadores.styles';
import { Link } from 'react-router-dom';

function Jugadores() {
    const { datos, cargando, error } = useGet<RespuestaJugadores>('/players');

    if (cargando) {
        return <p>Cargando jugadores...</p>;
    }

    if (error !== '') {
        return <p>{error}</p>;
    }

    return (
        <div>
            <Titulo>Jugadores</Titulo>
            <p>
                Mostrando {datos?.results.length} de {datos?.count} jugadores
            </p>
            <Link to="/jugadores/nuevo">Nuevo jugador</Link>
            <Tabla cellPadding={8}>
                <thead>
                    <tr>
                        <th>Nickname</th>
                        <th>Nombre</th>
                        <th>Edad</th>
                        <th>Posición</th>
                        <th>Héroe</th>
                        <th>Equipo</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {datos?.results.map((jugador) => (
                        <tr key={jugador._id}>
                            <td>{jugador.nickname}</td>
                            <td>{jugador.name}</td>
                            <td>{jugador.age}</td>
                            <td>{jugador.position}</td>
                            <td>{jugador.hero}</td>
                            <td>{jugador.team?.name}</td>
                            <td>
                                <Link to={'/jugadores/editar/' + jugador._id}>Editar</Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </Tabla>
        </div>
    );
}

export default Jugadores;