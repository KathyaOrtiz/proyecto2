import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import InicioAdmin from "./pages/InicioAdmin";
import Registro from "./pages/Registro";
import Servicio from "./pages/Servicio";
import Citas from "./pages/Citas";
import Repuestos from "./pages/Repuestos";
import Historial from "./pages/Historial";
import InicioMecanico from "./pages/InicioMecanico";
import Seguimiento from "./pages/seguimiento";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <Router>
      <Routes>
        {/* Rutas públicas */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/seguimiento/:token" element={<Seguimiento />} />

        {/* Solo ADMIN */}
        <Route
          path="/admin"
          element={
            <PrivateRoute rol="admin">
              <InicioAdmin />
            </PrivateRoute>
          }
        />
        <Route
          path="/clientes"
          element={
            <PrivateRoute rol="admin">
              <Registro />
            </PrivateRoute>
          }
        />

        {/* ADMIN y MECÁNICO */}
        <Route
          path="/servicios"
          element={
            <PrivateRoute rol={["admin", "mecanico"]}>
              <Servicio />
            </PrivateRoute>
          }
        />
        <Route
          path="/citas"
          element={
            <PrivateRoute rol={["admin", "mecanico"]}>
              <Citas />
            </PrivateRoute>
          }
        />
        <Route
          path="/repuestos"
          element={
            <PrivateRoute rol={["admin", "mecanico"]}>
              <Repuestos />
            </PrivateRoute>
          }
        />
        <Route
          path="/historial"
          element={
            <PrivateRoute rol={["admin", "mecanico"]}>
              <Historial />
            </PrivateRoute>
          }
        />

        {/* Inicio para MECÁNICO */}
        <Route
          path="/mecanico"
          element={
            <PrivateRoute rol="mecanico">
              <InicioMecanico />
            </PrivateRoute>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
