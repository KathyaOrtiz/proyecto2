import React, { useState, useEffect } from "react";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import "../styles/Repuestos.css";
import { showError, showSuccess, showConfirm } from "../utils/alertConfig";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import SearchBar from "../components/SearchBar";
import { validarCampos } from "../hooks/useValidaciones";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:4000/api/repuestos";

function Repuestos() {
  const [selectedTab, setSelectedTab] = useState("registrar");
  const [repuestos, setRepuestos] = useState([]);
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    id_repuesto: "",
    nombre: "",
    descripcion: "",
    cantidad: "",
    precio_unitario: "",
  });

  // Cargar lista al abrir
  useEffect(() => {
    cargarRepuestos();
  }, []);

  const cargarRepuestos = async () => {
    try {
      const res = await fetch(API);
      const data = await res.json();
      setRepuestos(data);
    } catch (err) {
      console.error("Error cargando repuestos:", err);
    }
  };

  const buscarRepuesto = async () => {
    if (!search) return;

    try {
      const res = await fetch(`${API}/nombre/${search}`);
      if (!res.ok) throw new Error("No encontrado");
      const data = await res.json();

      if (Array.isArray(data)) {
        const ordenados = data.sort((a, b) => a.id_repuesto - b.id_repuesto);
        setRepuestos(ordenados);
        setSelectedTab("lista");
      } else {
        setFormData({
          id_repuesto: data.id_repuesto,
          nombre: data.nombre,
          descripcion: data.descripcion,
          cantidad: data.cantidad,
          precio_unitario: data.precio_unitario,
        });
        setSelectedTab("registrar");
      }
    } catch (e) {
      toast.error("❌ Repuesto no encontrado", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    }
  };

  // Handlers de inputs
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const reglasRepuesto = {
    nombre: { requerido: true, min: 2 },
    descripcion: { requerido: true, min: 5 },
    cantidad: { requerido: true, numero: true, minNumero: 0 },
    precio_unitario: { requerido: true, numero: true, minNumero: 1 },
  };

  // Registrar
  const registrar = async () => {
    const { nombre, descripcion, cantidad, precio_unitario } = formData;

    const error = validarCampos(formData, reglasRepuesto);
    if (error) {
      return toast.error(error, { position: "bottom-right", autoClose: 3000, theme: "dark" });
    }

    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          descripcion,
          cantidad: Number(cantidad),
          precio_unitario: Number(precio_unitario),
        }),
      });
      if (!res.ok) throw new Error("error");

      toast.success("✅ Repuesto registrado correctamente", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });

      await cargarRepuestos();
      resetForm();
      setSelectedTab("lista");
    } catch (e) {
      console.error(e);
      toast.error("❌ Error al registrar", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    }
  };

  // Actualizar
  const actualizar = async () => {
    const { id_repuesto, nombre, descripcion, cantidad, precio_unitario } = formData;
    if (!id_repuesto) {
      return toast.error("⚠️ Primero selecciona o busca un repuesto.", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    }

    const error = validarCampos(formData, reglasRepuesto);
    if (error) {
      return toast.error(error, {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    }

    try {
      const res = await fetch(`${API}/${id_repuesto}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          descripcion,
          cantidad: Number(cantidad),
          precio_unitario: Number(precio_unitario),
        }),
      });
      if (!res.ok) throw new Error("error");

      toast.success("✏️ Repuesto actualizado", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });

      await cargarRepuestos();
      resetForm();
      setSelectedTab("lista");
    } catch (e) {
      console.error(e);
      toast.error("❌ Error al actualizar", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    }
  };

  // Eliminar
  const eliminar = async () => {
    const { id_repuesto } = formData;
    if (!id_repuesto) {
      return toast.info("⚠️ Primero busca o selecciona un repuesto.", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    }

    const result = await showConfirm("¿Eliminar repuesto?", "Esta acción no se puede deshacer");
    if (!result.isConfirmed) return;

    try {
      const res = await fetch(`${API}/${id_repuesto}`, { method: "DELETE" });
      if (!res.ok) throw new Error("error");

      toast.success("🗑️ Repuesto eliminado", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });

      await cargarRepuestos();
      resetForm();
      setSelectedTab("lista");
    } catch (e) {
      console.error(e);
      toast.error("❌ Error al eliminar", {
        position: "bottom-right",
        autoClose: 3000,
        theme: "dark",
      });
    }
  };

  // Reset
  const resetForm = () =>
    setFormData({
      id_repuesto: "",
      nombre: "",
      descripcion: "",
      cantidad: "",
      precio_unitario: "",
    });

  const repuestosFiltrados = repuestos.filter(
    (r) =>
      r.nombre.toLowerCase().includes(search.toLowerCase()) ||
      r.descripcion.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="repuestos-container">
      {/* Header */}
      <div className="repuestos-header">
        {/* 🔹 CAMBIO AQUÍ */}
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

        <SearchBar
          placeholder="Buscar repuesto por ID o nombre..."
          value={search}
          onChange={setSearch}
          onSearch={buscarRepuesto}
        />
      </div>

      <h1 className="repuestos-title">Repuestos</h1>

      <div className="repuestos-content">
        {/* VTabs */}
        <div className="vtabs">
          <button
            className={selectedTab === "registrar" ? "active" : ""}
            onClick={() => setSelectedTab("registrar")}
          >
            Registrar / Editar
          </button>
          <button
            className={selectedTab === "lista" ? "active" : ""}
            onClick={() => setSelectedTab("lista")}
          >
            Lista de repuestos
          </button>
        </div>

        {/* Card */}
        <div className="formulario glass-card">
          {selectedTab === "registrar" && (
            <form onSubmit={(e) => e.preventDefault()}>
              {formData.id_repuesto && (
                <p style={{ alignSelf: "flex-start", opacity: 0.8 }}>
                  ID: <b>{formData.id_repuesto}</b>
                </p>
              )}

              <div className="form-row">
                <input
                  type="text"
                  name="nombre"
                  placeholder="Nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="descripcion"
                  placeholder="Descripción"
                  value={formData.descripcion}
                  onChange={handleChange}
                />
              </div>

              <div className="form-row">
                <input
                  type="number"
                  name="cantidad"
                  placeholder="Cantidad"
                  value={formData.cantidad}
                  onChange={handleChange}
                />
                <input
                  type="number"
                  step="0.01"
                  name="precio_unitario"
                  placeholder="Precio Unitario"
                  value={formData.precio_unitario}
                  onChange={handleChange}
                />
              </div>

              <div className="form-buttons">
                <button type="button" onClick={registrar}>
                  Registrar
                </button>
                <button type="button" onClick={actualizar}>
                  Actualizar
                </button>
                <button type="button" onClick={eliminar}>
                  Eliminar
                </button>
              </div>
            </form>
          )}

          {selectedTab === "lista" && (
            <div className="lista-repuestos">
              <table>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Descripción</th>
                    <th>Cantidad</th>
                    <th>Precio Unitario</th>
                  </tr>
                </thead>
                <tbody>
                  {repuestosFiltrados.length > 0 ? (
                    repuestosFiltrados.map((r) => (
                      <tr
                        key={r.id_repuesto}
                        onClick={() => {
                          setFormData({
                            id_repuesto: r.id_repuesto,
                            nombre: r.nombre,
                            descripcion: r.descripcion,
                            cantidad: r.cantidad,
                            precio_unitario: r.precio_unitario,
                          });
                          setSelectedTab("registrar");
                        }}
                        style={{ cursor: "pointer" }}
                        title="Click para editar"
                      >
                        <td>{r.id_repuesto}</td>
                        <td>{r.nombre}</td>
                        <td>{r.descripcion}</td>
                        <td>{r.cantidad}</td>
                        <td>Q{r.precio_unitario}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5">No hay repuestos que coincidan con la búsqueda.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Repuestos;
