import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../styles/Seguimiento.css";
import api from "../api/axiosConfig"; // ✅ conexión centralizada a Render

function Seguimiento() {
  const { token } = useParams();
  const [servicio, setServicio] = useState(null);

  useEffect(() => {
    const fetchServicio = async () => {
      try {
        const response = await api.get(`/servicios/seguimiento/${token}`);
        setServicio(response.data);
      } catch (error) {
        console.error("Error obteniendo servicio:", error);
        setServicio(null);
      }
    };
    fetchServicio();
    window.scrollTo(0, 0);
  }, [token]);

  const getProgress = (estado) => {
    switch (estado) {
      case "Pendiente":
        return 30;
      case "En proceso":
        return 60;
      case "Finalizado":
        return 100;
      default:
        return 0;
    }
  };

  const getMensajeEstado = (estado) => {
    switch (estado) {
      case "Pendiente":
        return "Tu servicio está pendiente de inicio. Pronto comenzaremos 🏍️";
      case "En proceso":
        return "Tu moto está en mantenimiento ⚙️";
      case "Finalizado":
        return "Tu servicio fue completado con éxito ✅";
      default:
        return "";
    }
  };

  if (!servicio) {
    return <h2 className="seguimiento-error">Servicio no encontrado</h2>;
  }

  return (
    <div className="seguimiento-container">
      <div className="seguimiento-card">
        {/* Ícono animado según estado */}
        <div className="estado-icono">
          {servicio.estado === "Pendiente" && (
            <span className="icono-blink">⏳</span>
          )}
          {servicio.estado === "En proceso" && (
            <span className="icono-spin">⚙️</span>
          )}
          {servicio.estado === "Finalizado" && (
            <span className="icono-glow">✅</span>
          )}
        </div>

        <h1>Seguimiento de Servicio</h1>
        <p className="mensaje-estado">{getMensajeEstado(servicio.estado)}</p>

        <div className="info-servicio">
          <p>
            <strong>Descripción:</strong> {servicio.descripcion}
          </p>
          <p>
            <strong>Estado actual:</strong> {servicio.estado}
          </p>
          <p>
            <strong>Fecha ingreso:</strong>{" "}
            {new Date(servicio.fecha_ingreso).toLocaleDateString()}
          </p>
          <p>
            <strong>Fecha salida:</strong>{" "}
            {servicio.fecha_salida
              ? new Date(servicio.fecha_salida).toLocaleDateString()
              : "No definida"}
          </p>
          <p>
            <strong>Moto:</strong> {servicio.moto?.marca}{" "}
            {servicio.moto?.modelo}
          </p>
        </div>

        {/* Barra de progreso */}
        <div className="progress-bar">
          <div
            className={`progress ${servicio.estado
              .toLowerCase()
              .replace(" ", "-")}`}
            style={{ width: `${getProgress(servicio.estado)}%` }}
          >
            {servicio.estado}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Seguimiento;
