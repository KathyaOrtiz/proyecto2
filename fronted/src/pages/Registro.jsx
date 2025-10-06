import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/Registro.css';
import { toast, ToastContainer } from "react-toastify";
import { useNavigate } from "react-router-dom";

function Registro() {
  const [selectedTab, setSelectedTab] = useState("cliente");
  const navigate = useNavigate();

  // Estado para clientes
  const [cliente, setCliente] = useState({
    nombre: "",
    telefono: "",
    direccion: "",
    correo: ""
  });

  // Estado para motos
  const [moto, setMoto] = useState({
    marca: "",
    modelo: "",
    anio: "",
    placa: "",
    id_cliente: ""
  });

  // Lista de clientes (para el select)
  const [clientesDisponibles, setClientesDisponibles] = useState([]);

  // Cargar clientes al iniciar
  useEffect(() => {
    axios.get("http://localhost:4000/api/clientes")
      .then((res) => setClientesDisponibles(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Handlers
  const handleClienteChange = (e) => {
    setCliente({ ...cliente, [e.target.name]: e.target.value });
  };

  const handleMotoChange = (e) => {
    setMoto({ ...moto, [e.target.name]: e.target.value });
  };

  // Registrar cliente
  const handleClienteSubmit = async (e) => {
    e.preventDefault();
    try {
      const toastId = toast.success("✅ Cliente registrado con éxito", { theme: "dark" });
      await axios.post("http://localhost:4000/api/clientes", cliente);
      setCliente({ nombre: "", telefono: "", direccion: "", correo: "" });
    } catch (error) {
      console.error(error);
      toast.error("❌ Error al registrar cliente", { theme: "dark" });
    }
  };

  // Registrar moto
  const handleMotoSubmit = async (e) => {
    e.preventDefault();
    try {
      const toastId = toast.success("✅ Moto registrada con éxito", { theme: "dark" });
      await axios.post("http://localhost:4000/api/motos", moto);
      setMoto({ marca: "", modelo: "", anio: "", placa: "", id_cliente: "" });
    } catch (error) {
      console.error(error);
      toast.error("❌ Error al registrar moto", { theme: "dark" });
    }
  };

  return (
    <div className="registro-container">
      <div className="registro-header">
        <button className="btn-back" onClick={() => navigate("/admin")}>← Regresar</button>
      </div>

      <h1>Registro de Clientes/Motos</h1>

      <div className="registro-content">
        {/* VTabs */}
        <div className="vtabs">
          <button 
            className={selectedTab === "cliente" ? "active" : ""} 
            onClick={() => setSelectedTab("cliente")}
          >
            Registrar Cliente
          </button>
          <button 
            className={selectedTab === "moto" ? "active" : ""} 
            onClick={() => setSelectedTab("moto")}
          >
            Registrar Motocicleta
          </button>
        </div>

        {/* Formulario */}
        <div className="formulario glass-card">
          {selectedTab === "cliente" && (
            <form onSubmit={handleClienteSubmit}>
              <input type="text" name="nombre" placeholder="Nombre" value={cliente.nombre} onChange={handleClienteChange} />
              <input type="text" name="telefono" placeholder="Teléfono" value={cliente.telefono} onChange={handleClienteChange} />
              <input type="text" name="direccion" placeholder="Dirección" value={cliente.direccion} onChange={handleClienteChange} />
              <input type="email" name="correo" placeholder="Correo electrónico" value={cliente.correo} onChange={handleClienteChange} />
              <div className="form-buttons">
                <button type="submit">Registrar</button>
              </div>
            </form>
          )}

          {selectedTab === "moto" && (
            <form onSubmit={handleMotoSubmit}>
              <input type="text" name="marca" placeholder="Marca" value={moto.marca} onChange={handleMotoChange} />
              <input type="text" name="modelo" placeholder="Modelo" value={moto.modelo} onChange={handleMotoChange} />
              <input type="text" name="anio" placeholder="Año" value={moto.anio} onChange={handleMotoChange} />
              <input type="text" name="placa" placeholder="Placa" value={moto.placa} onChange={handleMotoChange} />

              {/* Select con clientes */}
              <select name="id_cliente" value={moto.id_cliente} onChange={handleMotoChange}>
                <option value="">Seleccione un cliente</option>
                {clientesDisponibles.map((c) => (
                  <option key={c.id_cliente} value={c.id_cliente}>
                    {c.nombre} ({c.telefono})
                  </option>
                ))}
              </select>

              <div className="form-buttons">
                <button type="submit">Registrar</button>
              </div>
            </form>
          )}
        </div>
      </div>
      <ToastContainer />
    </div>
  );
}

export default Registro;
