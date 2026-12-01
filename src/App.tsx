import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Inicio from './pages/Inicio';
import Perfil from './pages/Perfil';
import NotFound from './pages/NotFound';
import Jugadores from './pages/Jugadores';
import JugadorFormulario from './pages/JugadorFormulario';
import Equipos from './pages/Equipos';
import EquipoFormulario from './pages/EquipoFormulario';
import Usuarios from './pages/Usuarios';
import UsuarioFormulario from './pages/UsuarioFormulario';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/" element={<Inicio />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/jugadores" element={<Jugadores />} />
          <Route path="/jugadores/nuevo" element={<JugadorFormulario />} />
          <Route path="/jugadores/editar/:id" element={<JugadorFormulario />} />
          <Route path="/equipos" element={<Equipos />} />
          <Route path="/equipos/nuevo" element={<EquipoFormulario />} />
          <Route path="/equipos/editar/:id" element={<EquipoFormulario />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/usuarios/nuevo" element={<UsuarioFormulario />} />
          <Route path="/usuarios/editar/:id" element={<UsuarioFormulario />} />
        </Route>
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
export default App;