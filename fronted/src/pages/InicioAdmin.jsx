import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/InicioAdmin.css";
import logo from "../assets/logo.png";
import { Bar } from "react-chartjs-2";
import { FaBoxOpen, FaExclamationTriangle, FaBan } from "react-icons/fa";
import api from "../api/axiosConfig"; // ✅ conexión centralizada con backend Render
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

/** Hook de rotación seguro y fluido
 *  length: tamaño de la lista
 *  delay: intervalo de cambio (ms)
 *  Devuelve: { index, animKey }
 */
function useSlider(length, delay) {
  const [index, setIndex] = useState(0);
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    if (length === 0) return;
    const id = setInterval(() => {
      setIndex((prev) => (length > 0 ? (prev + 1) % length : 0));
      setAnimKey((k) => k + 1); // fuerza el re-render de la animación
    }, delay);
    return () => clearInterval(id);
  }, [length, delay]);

  return { index, animKey };
}

function InicioAdmin() {
  const [repuestosStock, setRepuestosStock] = useState([]);
  const [repuestosMasUsados, setRepuestosMasUsados] = useState([]);
  const navigate = useNavigate();

  // 🔹 Cargar datos del backend Render
  useEffect(() => {
    const fetchData = async () => {
      try {
        const stockRes = await api.get("/repuestos/stock");
        setRepuestosStock(stockRes.data || []);

        const usadosRes = await api.get("/repuestos/mas-usados");
        setRepuestosMasUsados(usadosRes.data || []);
      } catch (error) {
        console.error("Error al cargar datos del dashboard:", error);
      }
    };
    fetchData();
  }, []);

  // 🔹 Agrupar repuestos (y memoizar para estabilidad)
  const { enStock, bajo, agotados } = useMemo(() => {
    const enStock = repuestosStock.filter((r) => Number(r.stock) > 3);
    const bajo = repuestosStock.filter(
      (r) => Number(r.stock) > 0 && Number(r.stock) <= 3
    );
    const agotados = repuestosStock.filter((r) => Number(r.stock) === 0);
    return { enStock, bajo, agotados };
  }, [repuestosStock]);

  // 🔹 Rotación independiente para cada card
  const rotStock = useSlider(enStock.length || 1, 4000);
  const rotBajo = useSlider(bajo.length || 1, 5000);
  const rotAgot = useSlider(agotados.length || 1, 6000);

  // 🔹 Datos activos de cada card
  const itemStock = enStock[rotStock.index];
  const itemBajo = bajo[rotBajo.index];
  const itemAgot = agotados[rotAgot.index];

  // 🔹 Configuración de gráfica
  const chartData = {
    labels: repuestosMasUsados.map((r) => r.nombre),
    datasets: [
      {
        label: "Veces usado",
        data: repuestosMasUsados.map((r) => r.total_usado),
        backgroundColor: ["#d9b54a", "#e67e22", "#c44545"],
        borderRadius: 6,
      },
    ],
  };

  const cerrarSesion = () => {
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  const recargarInicio = (e) => {
    e.preventDefault();
    navigate(0);
  };

  return (
    <div className="admin-container">
      {/* NAVBAR */}
      <nav className="navbar">
        <img
          src={logo}
          alt="Logo Moto Repuestos Alexa"
          className="navbar-logo"
        />
        <div className="navbar-center">
          <Link to="/admin" onClick={recargarInicio}>
            Inicio
          </Link>
          <Link to="/clientes">Clientes/Motos</Link>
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
        {/* 🔸 TARJETAS CON ANIMACIÓN */}
        <div className="stock-cards">
          {/* En stock */}
          <div key={`stock-${rotStock.animKey}`} className="stock-card yellow slide">
            <FaBoxOpen className="icon" />
            {enStock.length > 0 ? (
              <>
                <h3>{itemStock?.nombre}</h3>
                <p>{itemStock?.stock} en stock</p>
              </>
            ) : (
              <p>Sin datos</p>
            )}
          </div>

          {/* Bajo stock */}
          <div key={`bajo-${rotBajo.animKey}`} className="stock-card orange slide">
            <FaExclamationTriangle className="icon" />
            {bajo.length > 0 ? (
              <>
                <h3>{itemBajo?.nombre}</h3>
                <p>{itemBajo?.stock} en stock</p>
              </>
            ) : (
              <p>Sin datos</p>
            )}
          </div>

          {/* Agotados */}
          <div key={`agot-${rotAgot.animKey}`} className="stock-card red slide">
            <FaBan className="icon" />
            {agotados.length > 0 ? (
              <>
                <h3>{itemAgot?.nombre}</h3>
                <p>Agotado</p>
              </>
            ) : (
              <p>Sin datos</p>
            )}
          </div>
        </div>

        {/* 🔸 TABLA + GRÁFICA */}
        <div className="data-section">
          <div className="glass-card table-container">
            <h2>Repuestos con bajo stock</h2>
            <div className="scroll-table">
              <table className="table-glass">
                <thead>
                  <tr>
                    <th>Repuesto</th>
                    <th>Cantidad</th>
                  </tr>
                </thead>
                <tbody>
                  {bajo.length > 0 ? (
                    bajo.map((r, i) => (
                      <tr key={i}>
                        <td>{r.nombre}</td>
                        <td>{r.stock}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2">No hay repuestos con bajo stock</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          <div className="glass-card chart-container">
            <h2>Repuestos más usados</h2>
            {repuestosMasUsados.length > 0 ? (
              <Bar data={chartData} />
            ) : (
              <p style={{ textAlign: "center", marginTop: "40px" }}>
                No hay datos suficientes para generar la gráfica.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InicioAdmin;
