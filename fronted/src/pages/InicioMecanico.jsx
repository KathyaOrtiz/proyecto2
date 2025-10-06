import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/InicioMecanico.css";
import logo from "../assets/logo.png";
import { Bar } from "react-chartjs-2";
import api from "../api/axiosConfig"; // ✅ conexión centralizada con Render
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

function InicioMecanico() {
  const [servicios, setServicios] = useState([]);
  const [pagina, setPagina] = useState(0);
  const registrosPorPagina = 6;
  const navigate = useNavigate();

  // 🔹 Cargar servicios desde el backend en Render
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/servicios");
        const ordenados = res.data.sort(
          (a, b) => new Date(b.fecha_ingreso) - new Date(a.fecha_ingreso)
        );
        setServicios(ordenados);
      } catch (error) {
        console.error("Error cargando servicios:", error);
      }
    };
    fetchData();
  }, []);

  // 🔹 Estadísticas
  const pendientes = servicios.filter((s) => s.estado === "Pendiente").length;
  const enProceso = servicios.filter((s) => s.estado === "En proceso").length;
  const finalizados = servicios.filter((s) => s.estado === "Finalizado").length;

  // 🔹 Agrupar servicios por día
  const serviciosPorDia = {};
  servicios.forEach((s) => {
    if (s.fecha_ingreso) {
      const fecha = new Date(s.fecha_ingreso)
        .toISOString()
        .split("T")[0]
        .split("-")
        .reverse()
        .join("/"); // formato dd/mm/yyyy
      serviciosPorDia[fecha] = (serviciosPorDia[fecha] || 0) + 1;
    }
  });

  const fechas = Object.keys(serviciosPorDia).sort(
    (a, b) =>
      new Date(a.split("/").reverse().join("-")) -
      new Date(b.split("/").reverse().join("-"))
  );

  const chartData = {
    labels: fechas,
    datasets: [
      {
        label: "Servicios por día",
        data: fechas.map((f) => serviciosPorDia[f]),
        backgroundColor: "#00d4b1",
        borderRadius: 6,
      },
    ],
  };

  // 🔹 Paginación
  const start = pagina * registrosPorPagina;
  const end = start + registrosPorPagina;
  const paginados = servicios.slice(start, end);

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  const recargarInicio = (e) => {
    e.preventDefault();
    navigate(0);
  };

  return (
    <div className="mecanico-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <img
          src={logo}
          alt="Logo Moto Repuestos Alexa"
          className="navbar-logo"
        />
        <div className="navbar-center">
          <Link to="/mecanico" onClick={recargarInicio}>
            Inicio
          </Link>
          <Link to="/servicios">Servicios</Link>
          <Link to="/repuestos">Repuestos</Link>
          <Link to="/citas">Citas</Link>
          <Link to="/historial">Historial</Link>
        </div>
        <button className="btn-logout" onClick={cerrarSesion}>
          Cerrar sesión
        </button>
      </nav>

      {/* DASHBOARD */}
      <div className="dashboard">
        {/* TARJETAS */}
        <div className="service-cards">
          <div className="service-card pending">
            <h3>Pendientes</h3>
            <p>{pendientes} servicios</p>
          </div>
          <div className="service-card in-progress">
            <h3>En proceso</h3>
            <p>{enProceso} servicios</p>
          </div>
          <div className="service-card finished">
            <h3>Finalizados</h3>
            <p>{finalizados} servicios</p>
          </div>
        </div>

        {/* TABLA + GRÁFICA */}
        <div className="data-section">
          <div className="glass-card table-container">
            <h2>Servicios recientes</h2>
            <div className="scroll-table">
              <table className="table-glass">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Motocicleta</th>
                    <th>Servicio</th>
                    <th>Estado</th>
                    <th>Fecha ingreso</th>
                  </tr>
                </thead>
                <tbody>
                  {paginados.length > 0 ? (
                    paginados.map((s, i) => (
                      <tr key={i}>
                        <td>{s.moto?.cliente?.nombre || "Sin cliente"}</td>
                        <td>{s.moto?.modelo || "Sin moto"}</td>
                        <td>{s.tipo_servicio || "N/A"}</td>
                        <td>{s.estado}</td>
                        <td>
                          {s.fecha_ingreso
                            ? new Date(s.fecha_ingreso)
                                .toISOString()
                                .split("T")[0]
                                .split("-")
                                .reverse()
                                .join("/")
                            : "Sin fecha"}
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5">No hay servicios registrados</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* PAGINACIÓN */}
            <div className="pagination">
              <button
                onClick={() => setPagina((p) => Math.max(p - 1, 0))}
                disabled={pagina === 0}
              >
                ◀ Anterior
              </button>
              <span>
                Página {pagina + 1} de{" "}
                {Math.ceil(servicios.length / registrosPorPagina)}
              </span>
              <button
                onClick={() =>
                  setPagina((p) => (end < servicios.length ? p + 1 : p))
                }
                disabled={end >= servicios.length}
              >
                Siguiente ▶
              </button>
            </div>
          </div>

          {/* GRÁFICA */}
          <div className="glass-card chart-container">
            <h2>Servicios por día</h2>
            <Bar data={chartData} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default InicioMecanico;
