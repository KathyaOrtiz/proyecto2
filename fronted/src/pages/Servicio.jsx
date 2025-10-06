import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/Servicio.css";
import SearchBar from "../components/SearchBar";
import { toast, ToastContainer } from "react-toastify";
import { validarCampos } from "../hooks/useValidaciones";
import { showConfirm } from "../utils/alertConfig";
import { useNavigate } from "react-router-dom";

function Servicio() {
  const [servicio, setServicio] = useState({
    descripcion: "",
    tipo_servicio: "",
    fecha_ingreso: "",
    fecha_salida: "",
    estado: "",
    enlace_seguimiento: "",
    id_moto: "",
    id_usuario: ""
  });

  const navigate = useNavigate();
  const [motos, setMotos] = useState([]);
  const [usuarios, setUsuarios] = useState([]);
  const [dueno, setDueno] = useState("");
  const [search, setSearch] = useState("");
  const [sugerencias, setSugerencias] = useState([]);
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    axios.get("http://localhost:4000/api/motos")
      .then(res => setMotos(res.data))
      .catch(err => console.error(err));

    axios.get("http://localhost:4000/api/usuarios")
      .then(res => setUsuarios(res.data))
      .catch(err => console.error(err));

    const sesion = JSON.parse(localStorage.getItem("usuario"));
    if (sesion?.id_usuario) {
      setServicio(prev => ({ ...prev, id_usuario: sesion.id_usuario }));
    }
  }, []);

  const handleChange = (e) => {
    setServicio({ ...servicio, [e.target.name]: e.target.value });
  };

  const reglasServicio = {
    descripcion: { requerido: true, min: 5 },
    tipo_servicio: { requerido: true },
    fecha_ingreso: { requerido: true, fechaNoFutura: true },
    fecha_salida: { fechaMayorIgual: "fecha_ingreso" },
    estado: { requerido: true },
    id_moto: { requerido: true }
  };

  const handleSubmit = async () => {
    const sesion = JSON.parse(localStorage.getItem("usuario"));
    if (sesion?.id_usuario) {
      servicio.id_usuario = sesion.id_usuario;
    } else {
      return toast.error("⚠️ No hay sesión activa. Inicia sesión nuevamente.", { theme: "dark" });
    }

    const error = validarCampos(servicio, reglasServicio);
    if (error) return toast.warning(error, { theme: "dark" });

    try {
      await axios.post("http://localhost:4000/api/servicios", servicio);
      toast.success("✅ Servicio registrado correctamente", { theme: "dark" });
      resetForm();
      setEditMode(false);
    } catch (error) {
      console.error(error);
      toast.error("❌ Error al registrar el servicio", { theme: "dark" });
    }
  };

  const buscarServicio = async () => {
    if (!search) return toast.info("⚠️ Ingresa un criterio de búsqueda", { theme: "dark" });

    try {
      const res = await axios.get(`http://localhost:4000/api/servicios/${search}`);
      setServicio({
        ...res.data,
        fecha_ingreso: res.data.fecha_ingreso?.split("T")[0] || "",
        fecha_salida: res.data.fecha_salida ? res.data.fecha_salida.split("T")[0] : "",
        id_moto: res.data.moto?.id_moto ? Number(res.data.moto.id_moto) : "",
        id_usuario: res.data.usuario?.id_usuario ? Number(res.data.usuario.id_usuario) : ""
      });
      if (res.data.moto?.cliente) setDueno(res.data.moto.cliente.nombre);
      setEditMode(true);
      toast.success("✅ Servicio encontrado", { theme: "dark" });
    } catch (error) {
      console.error(error);
      toast.error("❌ Servicio no encontrado", { theme: "dark" });
    }
  };

  const buscarSugerencias = async (texto) => {
    setSearch(texto);
    if (texto.length < 2) return setSugerencias([]);

    try {
      const res = await axios.get("http://localhost:4000/api/servicios");
      const filtrados = res.data.filter((s) =>
        s.descripcion.toLowerCase().includes(texto.toLowerCase())
      );
      setSugerencias(filtrados.slice(0, 5));
    } catch {
      setSugerencias([]);
    }
  };

  const seleccionarSugerencia = (serv) => {
    setServicio({
      ...serv,
      fecha_ingreso: serv.fecha_ingreso?.split("T")[0] || "",
      fecha_salida: serv.fecha_salida ? serv.fecha_salida.split("T")[0] : "",
      id_moto: serv.moto?.id_moto ? Number(serv.moto.id_moto) : "",
      id_usuario: serv.usuario?.id_usuario ? Number(serv.usuario.id_usuario) : ""
    });
    if (serv.moto?.cliente) setDueno(serv.moto.cliente.nombre);
    setEditMode(true);
    setSugerencias([]);
    setSearch(serv.descripcion);
  };

  const actualizarServicio = async () => {
    if (!servicio.id_servicio) {
      return toast.warning("⚠️ Primero selecciona un servicio.", { theme: "dark" });
    }

    const error = validarCampos(servicio, reglasServicio);
    if (error) return toast.warning(error, { theme: "dark" });

    const toastId = toast.success("✏️ Servicio actualizado correctamente", { theme: "dark" });

    try {
      await axios.put(`http://localhost:4000/api/servicios/${servicio.id_servicio}`, servicio);
      resetForm();
      setEditMode(false);
    } catch (error) {
      console.error(error);
      toast.update(toastId, {
        render: "❌ Error al actualizar el servicio",
        type: "error",
        isLoading: false,
        autoClose: 3000,
        theme: "dark",
      });
    }
  };

  const eliminarServicio = async () => {
    if (!servicio.id_servicio) {
      return toast.info("⚠️ Primero selecciona un servicio.", { theme: "dark" });
    }

    const result = await showConfirm("¿Eliminar servicio?", "Esta acción no se puede deshacer");
    if (!result.isConfirmed) return;

    const toastId = toast.success("🗑️ Servicio eliminado", { theme: "dark" });
    try {
      await axios.delete(`http://localhost:4000/api/servicios/${servicio.id_servicio}`);
      resetForm();
      setEditMode(false);
    } catch (error) {
      console.error(error);
      toast.update(toastId, {
        render: "❌ Error al eliminar el servicio",
        type: "error",
        isLoading: false,
        autoClose: 3000,
        theme: "dark",
      });
    }
  };

  const resetForm = () => {
    setServicio({
      descripcion: "",
      tipo_servicio: "",
      fecha_ingreso: "",
      fecha_salida: "",
      estado: "",
      enlace_seguimiento: "",
      id_moto: "",
      id_usuario: ""
    });
    setDueno("");
    setEditMode(false);
    setSearch("");
    setSugerencias([]);
  };

  return (
    <div className="servicio-container">
      <div className="servicio-header">
        {/* 🔹 CAMBIO APLICADO AQUÍ */}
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
          ← Regresar
        </button>

        <div className="search-wrapper">
          <SearchBar
            placeholder="Buscar servicio por descripción..."
            value={search}
            onChange={buscarSugerencias}
            onSearch={buscarServicio}
          />
          {sugerencias.length > 0 && (
            <ul className="sugerencias-list">
              {sugerencias.map((s) => (
                <li key={s.id_servicio} onClick={() => seleccionarSugerencia(s)}>
                  {s.descripcion} ({s.estado})
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <h1>{editMode ? "Editar Servicio" : "Registrar Servicio"}</h1>

      <div className="servicio-content">
        <div className="form-servicio glass-card">
          <form onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              name="descripcion"
              placeholder="Descripción"
              value={servicio.descripcion}
              onChange={handleChange}
            />

            <select name="tipo_servicio" value={servicio.tipo_servicio} onChange={handleChange}>
              <option value="">Tipo de Servicio</option>
              <option value="Mantenimiento">Mantenimiento</option>
              <option value="Reparación">Reparación</option>
              <option value="Lavado">Lavado</option>
              <option value="Sistema eléctrico">Sistema Eléctrico</option>
            </select>

            <input type="date" name="fecha_ingreso" value={servicio.fecha_ingreso} onChange={handleChange} />
            <input type="date" name="fecha_salida" value={servicio.fecha_salida} onChange={handleChange} />

            <select name="estado" value={servicio.estado} onChange={handleChange}>
              <option value="">Estado</option>
              <option value="Pendiente">Pendiente</option>
              <option value="En proceso">En proceso</option>
              <option value="Finalizado">Finalizado</option>
            </select>

            <select
              name="id_moto"
              value={servicio.id_moto || ""}
              onChange={(e) => setServicio({ ...servicio, id_moto: Number(e.target.value) })}
            >
              <option value="">Seleccione una moto</option>
              {motos.map((m) => (
                <option key={m.id_moto} value={m.id_moto}>
                  {m.marca} {m.modelo} – {m.cliente ? m.cliente.nombre : "Sin dueño"}
                </option>
              ))}
            </select>

            <div className="form-buttons">
              {!editMode ? (
                <button type="button" onClick={handleSubmit}>Registrar</button>
              ) : (
                <>
                  <button type="button" onClick={actualizarServicio}>Actualizar</button>
                  <button type="button" onClick={eliminarServicio}>Eliminar</button>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Servicio;
