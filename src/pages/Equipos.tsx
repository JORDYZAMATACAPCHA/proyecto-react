import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useGet } from '../hooks/useGet';
import type { RespuestaEquipos, Equipo } from '../types';
import { Titulo, Tabla, BotonEliminar, MensajeError } from '../styles/Equipos.styles';
import { api } from '../services/api';

function Equipos() {
    const { datos, cargando, error, recargar } = useGet<RespuestaEquipos>('/teams');
    const [errorBorrar, setErrorBorrar] = useState('');

    async function eliminar(equipo: Equipo) {
        const seguro = window.confirm(
            '¿Seguro que quieres eliminar el equipo ' + equipo.name + '?'
        );

        if (!seguro) {
            return;
        }

        setErrorBorrar('');

        try {
            await api('/teams/' + equipo._id, { method: 'DELETE' });
            recargar();
        } catch (err) {
            if (err instanceof Error) {
                setErrorBorrar(err.message);
            }
        }
    }

    if (cargando) {
        return <p>Cargando equipos...</p>;
    }

    if (error !== '') {
        return <p>{error}</p>;
    }

    return (
        <div>
            <Titulo>Equipos</Titulo>
            <p>
                Mostrando {datos?.results.length} de {datos?.count} equipos
            </p>
            <Link to="/equipos/nuevo">Nuevo equipo</Link>
            {errorBorrar !== '' && <MensajeError>{errorBorrar}</MensajeError>}

            <Tabla cellPadding={8}>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>País</th>
                        <th>Región</th>
                        <th>Año de fundación</th>
                        <th>Acciones</th>
                    </tr>
                </thead>
                <tbody>
                    {datos?.results.map((equipo) => (
                        <tr key={equipo._id}>
                            <td>{equipo.name}</td>
                            <td>{equipo.country}</td>
                            <td>{equipo.region}</td>
                            <td>{equipo.foundedYear}</td>
                            <td>
                                <Link to={'/equipos/editar/' + equipo._id}>Editar</Link>{' '}
                                <BotonEliminar onClick={() => eliminar(equipo)}>
                                    Eliminar
                                </BotonEliminar>
                            </td>  
                        </tr>
                    ))}
                </tbody>
            </Tabla>
        </div>
    );
}

export default Equipos;