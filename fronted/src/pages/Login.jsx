import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/Login.css";
import logo from "../assets/logo.png";

function Login() {
  const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:4000/api/login", {
        usuario,
        contrasena,
      });

      console.log("Respuesta del backend:", res.data);

      if (res.data && res.data.token) {
        // Guardar token
        localStorage.setItem("token", res.data.token);

        // Guardar datos de usuario con id_usuario
        localStorage.setItem(
          "usuario",
          JSON.stringify({
            id_usuario: res.data.user.id_usuario,     // 👈 ahora sí existe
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
      alert("Credenciales inválidas");
    }
  };

  return (
    <div className="login-container">
      <nav className="navbar">
        <img src={logo} alt="Logo Moto Repuestos Alexa" className="navbar-logo" />
      </nav>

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
            />
          </div>

          <div className="input-group">
            <span className="icon">🔒</span>
            <input
              type="password"
              placeholder="Contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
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
