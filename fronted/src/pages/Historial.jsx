import React, { useEffect, useMemo, useState } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../styles/Historial.css";
import { toast } from "react-toastify";
import SearchBar from "../components/SearchBar";
import api from "../api/axiosConfig"; // ✅ conexión centralizada

function Historial() {
  const navigate = useNavigate();

  const [servicios, setServicios] = useState([]);
  const [repuestos, setRepuestos] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  const [paginaActual, setPaginaActual] = useState(1);
  const registrosPorPagina = 5;

  const [idServicio, setIdServicio] = useState("");
  const [repuestoTexto, setRepuestoTexto] = useState("");
  const [idRepuesto, setIdRepuesto] = useState("");
  const [cantidad, setCantidad] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [servRes, repRes] = await Promise.all([
        api.get("/servicios/con-detalles"),
        api.get("/repuestos"),
      ]);
      const ordenados = [...servRes.data].sort(
        (a, b) =>
          new Date(b.fecha_ingreso || 0) - new Date(a.fecha_ingreso || 0)
      );
      setServicios(ordenados);
      setRepuestos(repRes.data);
      setPaginaActual(1);
    } catch (err) {
      console.error("Error cargando historial:", err);
      toast.error("❌ Error al cargar historial", { theme: "dark" });
    }
  };

  const normaliza = (s) => (s || "").toString().trim().toLowerCase();
  const extraeNombre = (t) => t.replace(/\(.*?\)\s*$/g, "").trim();

  useEffect(() => {
    if (!repuestoTexto) {
      setIdRepuesto("");
      return;
    }
    const nombrePlano = normaliza(extraeNombre(repuestoTexto));
    const match = repuestos.find((r) => normaliza(r.nombre) === nombrePlano);
    setIdRepuesto(match ? match.id_repuesto : "");
  }, [repuestoTexto, repuestos]);

  const serviciosFiltrados = useMemo(() => {
    const q = normaliza(busqueda);
    if (!q) return servicios;
    return servicios.filter((s) => {
      const cliente = normaliza(s.moto?.cliente?.nombre);
      const modelo = normaliza(s.moto?.modelo);
      const desc = normaliza(s.descripcion);
      const estado = normaliza(s.estado);
      return (
        cliente.includes(q) ||
        modelo.includes(q) ||
        desc.includes(q) ||
        estado.includes(q)
      );
    });
  }, [busqueda, servicios]);

  const totalPaginas =
    Math.ceil(serviciosFiltrados.length / registrosPorPagina) || 1;
  const indiceInicial = (paginaActual - 1) * registrosPorPagina;
  const indiceFinal = indiceInicial + registrosPorPagina;
  const serviciosPagina = serviciosFiltrados.slice(indiceInicial, indiceFinal);

  useEffect(() => {
    if (paginaActual > totalPaginas) setPaginaActual(1);
  }, [totalPaginas, paginaActual]);

  const registrarDetalle = async () => {
    if (!idServicio)
      return toast.warning("⚠️ Selecciona un servicio.", { theme: "dark" });
    if (!repuestoTexto || !idRepuesto)
      return toast.warning("⚠️ Elige un repuesto de la lista.", {
        theme: "dark",
      });
    const cant = Number(cantidad);
    if (!cant || cant <= 0)
      return toast.warning("⚠️ Ingresa una cantidad válida.", {
        theme: "dark",
      });

    try {
      await api.post("/detalles", {
        id_servicio: Number(idServicio),
        id_repuesto: Number(idRepuesto),
        cantidad: cant,
      });
      toast.success("✅ Repuesto agregado", { theme: "dark" });
      setIdServicio("");
      setRepuestoTexto("");
      setIdRepuesto("");
      setCantidad("");
      await cargarDatos();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.error || "❌ Error al agregar repuesto", {
        theme: "dark",
      });
    }
  };

  return (
    <div className="historial-container">
      {/* 🔹 BOTÓN REGRESAR */}
      <button
        className="btn-back"
        onClick={() => {
          const usuario = JSON.parse(localStorage.getItem("usuario"));
          if (usuario?.rol === "admin") {
            navigate("/admin");
          } else if (usuario?.rol === "mecanico") {
            navigate("/mecanico");
          } else {
            navigate("/login");
          }
        }}
      >
        <FaArrowLeft /> Regresar
      </button>

      {/* TÍTULO Y BARRA DE BÚSQUEDA */}
      <div className="titulo-busqueda">
        <h1 className="titulo-historial">Historial de Servicios</h1>
        <SearchBar
          placeholder="Buscar historial..."
          value={busqueda}
          onChange={(v) => {
            setBusqueda(v);
            setPaginaActual(1);
          }}
          onSearch={() => {}}
        />
      </div>

      <div className="historial-content">
        {/* TABLA */}
        <div className="tabla-container">
          <table className="tabla-citas">
            <thead>
              <tr>
                <th>ID</th>
                <th>Cliente</th>
                <th>Motocicleta</th>
                <th>Servicio</th>
                <th>Repuestos</th>
                <th>Estado</th>
                <th>Fecha ingreso</th>
              </tr>
            </thead>
            <tbody>
              {serviciosPagina.length > 0 ? (
                serviciosPagina.map((s) => (
                  <tr key={s.id_servicio}>
                    <td>{s.id_servicio}</td>
                    <td>{s.moto?.cliente?.nombre || "Sin cliente"}</td>
                    <td>{s.moto?.modelo || "Sin moto"}</td>
                    <td>{s.descripcion}</td>
                    <td>
                      {s.detalles && s.detalles.length > 0 ? (
                        <ul style={{ paddingLeft: "18px", margin: 0 }}>
                          {s.detalles.map((d) => (
                            <li key={d.id_detalle}>
                              {d.repuesto?.nombre} (x{d.cantidad})
                            </li>
                          ))}
                        </ul>
                      ) : (
                        "Sin repuestos"
                      )}
                    </td>
                    <td>{s.estado}</td>
                    <td>
                      {s.fecha_ingreso
                        ? new Date(s.fecha_ingreso).toLocaleDateString()
                        : "Sin fecha"}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7">No hay historial registrado</td>
                </tr>
              )}
            </tbody>
          </table>

          {/* PAGINACIÓN */}
          <div className="paginacion">
            <button
              disabled={paginaActual === 1}
              onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
            >
              ◀ Anterior
            </button>
            <span>
              Página {paginaActual} de {totalPaginas}
            </span>
            <button
              disabled={paginaActual === totalPaginas}
              onClick={() => setPaginaActual((p) => Math.min(totalPaginas, p + 1))}
            >
              Siguiente ▶
            </button>
          </div>
        </div>

        {/* FORMULARIO */}
        <div className="historial-form">
          <h2>Agregar repuesto a un servicio</h2>

          <select
            value={idServicio}
            onChange={(e) => setIdServicio(e.target.value)}
          >
            <option value="">Selecciona un servicio</option>
            {servicios.map((s) => (
              <option key={s.id_servicio} value={s.id_servicio}>
                #{s.id_servicio} — {s.descripcion}
              </option>
            ))}
          </select>

          <input
            list="repuestos-list"
            placeholder="Escribe y elige un repuesto"
            value={repuestoTexto}
            onChange={(e) => setRepuestoTexto(e.target.value)}
          />
          <datalist id="repuestos-list">
            {repuestos.map((r) => (
              <option
                key={r.id_repuesto}
                value={`${r.nombre} (Stock: ${r.stock})`}
              />
            ))}
          </datalist>

          <input
            type="number"
            placeholder="Cantidad"
            min="1"
            value={cantidad}
            onChange={(e) => setCantidad(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") registrarDetalle();
            }}
          />

          <button onClick={registrarDetalle}>Agregar</button>
        </div>
      </div>
    </div>
  );
}

export default Historial;
