import React from "react";
import "../styles/Home.css";
import logo from "../assets/logo.png";
import portada from "../assets/taller.jpg";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <img
          src={logo}
          alt="Logo Moto Repuestos Alexa"
          className="navbar-logo"
        />
      </nav>

      {/* CONTENIDO PRINCIPAL */}
      <section className="home-content">
        {/* Columna izquierda */}
        <div className="left-content">
          <h1 className="home-title">MOTO REPUESTOS ALEXA</h1>
          <img
            src={portada}
            alt="Imagen del taller"
            className="home-image"
            loading="lazy"
          />
          <button
            className="home-button"
            onClick={() => navigate("/login")}
          >
            Iniciar sesión
          </button>
        </div>

        {/* Columna derecha: card con servicios y horarios */}
        <div className="right-content">
          <div className="glass-card">
            <h2>Servicios</h2>
            <ul>
              <li>🔧 Reparación de motos</li>
              <li>🛠️ Mantenimiento preventivo</li>
              <li>⚡ Sistema eléctrico</li>
              <li>🛍️ Venta de repuestos</li>
            </ul>
            <hr className="divider" />
            <h2>Horarios</h2>
            <p>Lunes - Viernes: 8:00 a 18:00</p>
            <p>Sábado: 8:00 a 13:00</p>
            <p>Domingo: Cerrado</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="contact-footer">
        <h2>Contacto</h2>
        <p>📍 Agua Blanca, Jutiapa</p>
        <p>📞 +502 4057-7007</p>
        <p>✉️ motorepuestosalexa@gmail.com</p>
      </footer>
    </div>
  );
}

export default Home;
