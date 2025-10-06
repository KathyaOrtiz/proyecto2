import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Login.css";
import logo from "../assets/logo.png";
import api from "../api/axiosConfig"; // ✅ conexión centralizada con Render

function Login() {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/login", {
        usuario,
        contrasena,
      });

      console.log("Respuesta del backend:", res.data);

      if (res.data && res.data.token) {
        // Guardar token
        localStorage.setItem("token", res.data.token);

        // Guardar datos de usuario
        localStorage.setItem(
          "usuario",
          JSON.stringify({
            id_usuario: res.data.user.id_usuario,
            nombre_usuario: res.data.user.usuario,
            rol: res.data.user.rol,
          })
        );

        // Redirigir según rol
        if (res.data.user.rol === "admin") {
          navigate("/admin");
        } else if (res.data.user.rol === "mecanico") {
          navigate("/mecanico");
        } else {
          alert("Rol desconocido");
        }
      } else {
        alert("No se recibió token del servidor");
      }
    } catch (error) {
      console.error("Error en login:", error);
      alert("❌ Credenciales inválidas o error de conexión con el servidor");
    }
  };

  return (
    <div className="login-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <img
          src={logo}
          alt="Logo Moto Repuestos Alexa"
          className="navbar-logo"
        />
      </nav>

      {/* FORMULARIO LOGIN */}
      <div className="login-card">
        <h2>Iniciar Sesión</h2>
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <span className="icon">👤</span>
            <input
              type="text"
              placeholder="Usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              required
            />
          </div>

          <div className="input-group">
            <span className="icon">🔒</span>
            <input
              type="password"
              placeholder="Contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="login-button">
            Ingresar
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
