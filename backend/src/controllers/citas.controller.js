const prisma = require("../config/prisma");

// Obtener todas las citas
const getCitas = async (req, res) => {
  try {
    const citas = await prisma.cita.findMany({
      include: { cliente: true, moto: true },
    });
    res.json(citas);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener citas" });
  }
};

// Obtener cita por ID
const getCitaById = async (req, res) => {
  try {
    const { id } = req.params;
    const cita = await prisma.cita.findUnique({
      where: { id_cita: Number(id) },
      include: { cliente: true, moto: true },
    });

    if (!cita) {
      return res.status(404).json({ error: "Cita no encontrada" });
    }

    res.json(cita);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener cita" });
  }
};

// Crear cita
const createCita = async (req, res) => {
  try {
    const { fecha_cita, hora_cita, motivo, id_cliente, id_moto } = req.body;

    if (!fecha_cita || !hora_cita || !motivo || !id_cliente || !id_moto) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    const nuevaCita = await prisma.cita.create({
      data: {
        fecha_cita: new Date(fecha_cita),
        hora_cita: new Date(hora_cita),
        motivo,
        cliente: { connect: { id_cliente: Number(id_cliente) } },
        moto: { connect: { id_moto: Number(id_moto) } },
      },
    });

    res.status(201).json(nuevaCita);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear cita" });
  }
};

// Actualizar cita
const updateCita = async (req, res) => {
  try {
    const { id } = req.params;
    const { fecha_cita, hora_cita, motivo, id_cliente, id_moto } = req.body;

    const citaActualizada = await prisma.cita.update({
      where: { id_cita: Number(id) },
      data: {
        fecha_cita: new Date(fecha_cita),
        hora_cita: new Date(hora_cita),
        motivo,
        cliente: { connect: { id_cliente: Number(id_cliente) } },
        moto: { connect: { id_moto: Number(id_moto) } },
      },
    });

    res.json(citaActualizada);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar cita" });
  }
};

// Eliminar cita
const deleteCita = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.cita.delete({
      where: { id_cita: Number(id) },
    });

    res.json({ message: "Cita eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar cita" });
  }
};

module.exports = {
  getCitas,
  getCitaById,
  createCita,
  updateCita,
  deleteCita,
};
