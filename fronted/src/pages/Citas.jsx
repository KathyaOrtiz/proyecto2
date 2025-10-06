import React, { useState, useEffect } from "react";
import axios from "axios";
import { FaArrowLeft } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import SearchBar from "../components/SearchBar";
import "../styles/Citas.css";

function Citas() {
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("registrar");

  const [cita, setCita] = useState({
    id_cita: "",
    fecha_cita: "",
    hora_cita: "",
    motivo: "",
    id_moto: "",
    id_cliente: "",
  });

  const [clientes, setClientes] = useState([]);
  const [motos, setMotos] = useState([]);
  const [motosFiltradas, setMotosFiltradas] = useState([]);
  const [citas, setCitas] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [resClientes, resMotos, resCitas] = await Promise.all([
        axios.get("http://localhost:4000/api/clientes"),
        axios.get("http://localhost:4000/api/motos"),
        axios.get("http://localhost:4000/api/citas"),
      ]);
      setClientes(resClientes.data);
      setMotos(resMotos.data);
      setCitas(resCitas.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCita({ ...cita, [name]: value });

    if (name === "id_cliente") {
      const filtradas = motos.filter(
        (m) => m.cliente && m.cliente.id_cliente === Number(value)
      );
      setMotosFiltradas(filtradas);
      setCita((prev) => ({ ...prev, id_moto: "" }));
    }
  };

  const registrarCita = async () => {
    if (!cita.id_cliente || !cita.id_moto || !cita.fecha_cita || !cita.hora_cita || !cita.motivo) {
      return toast.warning("⚠️ Todos los campos son obligatorios", { theme: "dark" });
    }

    const body = {
      ...cita,
      fecha_cita: new Date(cita.fecha_cita),
      hora_cita: new Date(`${cita.fecha_cita}T${cita.hora_cita}`),
    };

    try {
      await axios.post("http://localhost:4000/api/citas", body);
      toast.success("✅ Cita registrada correctamente", { theme: "dark" });
      resetForm();
      cargarDatos();
    } catch (error) {
      console.error(error);
      toast.error("❌ Error al registrar la cita", { theme: "dark" });
    }
  };

  const actualizarCita = async () => {
    if (!cita.id_cita) {
      toast.warning("⚠️ Selecciona una cita primero", { theme: "dark" });
      return;
    }

    const body = {
      ...cita,
      fecha_cita: new Date(cita.fecha_cita),
      hora_cita: new Date(`${cita.fecha_cita}T${cita.hora_cita}`),
    };

    try {
      await axios.put(`http://localhost:4000/api/citas/${cita.id_cita}`, body);
      toast.success("✏️ Cita actualizada correctamente", { theme: "dark" });
      resetForm();
      cargarDatos();
    } catch (error) {
      console.error(error);
      toast.error("❌ Error al actualizar la cita", { theme: "dark" });
    }
  };

  // 🔹 Eliminar cita con SweetAlert2
  const eliminarCita = async (id) => {
    Swal.fire({
      title: "¿Eliminar esta cita?",
      text: "Esta acción no se puede deshacer",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#e63946",
      cancelButtonColor: "#444",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar",
      background: "#1b1b1b",
      color: "#fff",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`http://localhost:4000/api/citas/${id}`);
          Swal.fire({
            title: "Eliminada",
            text: "La cita ha sido eliminada correctamente",
            icon: "success",
            timer: 1600,
            showConfirmButton: false,
            background: "#1b1b1b",
            color: "#fff",
          });
          resetForm();
          cargarDatos();
        } catch (error) {
          console.error(error);
          Swal.fire({
            title: "Error",
            text: "No se pudo eliminar la cita",
            icon: "error",
            background: "#1b1b1b",
            color: "#fff",
          });
        }
      }
    });
  };

  const seleccionarCita = (c) => {
    const clienteId = c.cliente?.id_cliente || "";
    const filtradas = motos.filter(
      (m) => m.cliente && m.cliente.id_cliente === Number(clienteId)
    );
    setMotosFiltradas(filtradas);
    setCita({
      ...c,
      fecha_cita: c.fecha_cita?.split("T")[0] || "",
      hora_cita: c.hora_cita
        ? new Date(c.hora_cita).toISOString().substring(11, 16)
        : "",
      id_moto: c.moto?.id_moto ? Number(c.moto.id_moto) : "",
      id_cliente: clienteId,
    });
    setSelectedTab("registrar");
  };

  const resetForm = () => {
    setCita({
      id_cita: "",
      fecha_cita: "",
      hora_cita: "",
      motivo: "",
      id_moto: "",
      id_cliente: "",
    });
    setMotosFiltradas([]);
  };

  const citasFiltradas = citas.filter((c) =>
    c.motivo?.toLowerCase().includes(busqueda.toLowerCase())
  );

  return (
    <div className="citas-container">
      {/* 🔹 BOTÓN REGRESAR (cambio aplicado) */}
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
        <h1 className="titulo-citas">Citas</h1>
        <SearchBar
          placeholder="Buscar cita..."
          value={busqueda}
          onChange={setBusqueda}
          onSearch={() => {}}
        />
      </div>

      {/* CONTENIDO */}
      <div className="citas-content">
        {/* VTABS */}
        <div className="vtabs">
          <button
            className={selectedTab === "registrar" ? "active" : ""}
            onClick={() => setSelectedTab("registrar")}
          >
            Registrar cita
          </button>
          <button
            className={selectedTab === "lista" ? "active" : ""}
            onClick={() => setSelectedTab("lista")}
          >
            Lista citas
          </button>
        </div>

        {/* FORMULARIO / TABLA */}
        <div className="formulario glass-card">
          {selectedTab === "registrar" && (
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-row">
                <select
                  name="id_cliente"
                  value={cita.id_cliente || ""}
                  onChange={handleChange}
                >
                  <option value="">Seleccione un cliente</option>
                  {clientes.map((c) => (
                    <option key={c.id_cliente} value={c.id_cliente}>
                      {c.nombre}
                    </option>
                  ))}
                </select>

                <select
                  name="id_moto"
                  value={cita.id_moto || ""}
                  onChange={(e) =>
                    setCita({ ...cita, id_moto: Number(e.target.value) })
                  }
                  disabled={!cita.id_cliente}
                >
                  <option value="">
                    {cita.id_cliente
                      ? "Seleccione una motocicleta"
                      : "Primero seleccione un cliente"}
                  </option>
                  {motosFiltradas.map((m) => (
                    <option key={m.id_moto} value={m.id_moto}>
                      {m.marca} {m.modelo}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <div className="field">
                  <label>Fecha</label>
                  <input
                    type="date"
                    name="fecha_cita"
                    value={cita.fecha_cita}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="field">
                  <label>Hora</label>
                  <input
                    type="time"
                    name="hora_cita"
                    value={cita.hora_cita}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <input
                type="text"
                name="motivo"
                placeholder="Motivo"
                value={cita.motivo}
                onChange={handleChange}
              />

              <div className="form-buttons">
                <button type="button" onClick={registrarCita}>
                  Registrar
                </button>
                <button type="button" onClick={actualizarCita}>
                  Actualizar
                </button>
                <button type="button" onClick={() => eliminarCita(cita.id_cita)}>
                  Eliminar
                </button>
              </div>
            </form>
          )}

          {selectedTab === "lista" && (
            <div className="tabla-container">
              <table className="tabla-citas">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Motocicleta</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Motivo</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {citasFiltradas.length > 0 ? (
                    citasFiltradas.map((c) => (
                      <tr key={c.id_cita}>
                        <td>{c.cliente?.nombre || "—"}</td>
                        <td>{c.moto?.modelo || "—"}</td>
                        <td>{c.fecha_cita?.split("T")[0]}</td>
                        <td>
                          {c.hora_cita
                            ? new Date(c.hora_cita)
                                .toISOString()
                                .substring(11, 16)
                            : ""}
                        </td>
                        <td>{c.motivo}</td>
                        <td>
                          <button
                            className="btn-edit"
                            onClick={() => seleccionarCita(c)}
                          >
                            ✏️
                          </button>
                          <button
                            className="btn-delete"
                            onClick={() => eliminarCita(c.id_cita)}
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6">No hay citas registradas</td>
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

export default Citas;
