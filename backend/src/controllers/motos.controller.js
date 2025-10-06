const prisma = require("../config/prisma");

// Obtener todas las motos
const getMotos = async (req, res) => {
  try {
    const motos = await prisma.motocicleta.findMany({
      include: { cliente: true }, // incluir datos del cliente dueño
    });
    res.json(motos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener motos" });
  }
};

// Obtener moto por ID
const getMotoById = async (req, res) => {
  try {
    const { id } = req.params;
    const moto = await prisma.motocicleta.findUnique({
      where: { id_moto: Number(id) },
      include: { cliente: true },
    });

    if (!moto) {
      return res.status(404).json({ error: "Moto no encontrada" });
    }

    res.json(moto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener moto" });
  }
};

// Crear moto
const createMoto = async (req, res) => {
  try {
    const { marca, modelo, anio, placa, id_cliente } = req.body;

    if (!marca || !modelo || !anio || !placa || !id_cliente) {
      return res
        .status(400)
        .json({ error: "Todos los campos son obligatorios" });
    }

    const nuevaMoto = await prisma.motocicleta.create({
      data: {
        marca,
        modelo,
        anio: Number(anio),
        placa,
        cliente: { connect: { id_cliente: Number(id_cliente) } }, // FK cliente
      },
    });

    res.status(201).json(nuevaMoto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear moto" });
  }
};

// Actualizar moto
const updateMoto = async (req, res) => {
  try {
    const { id } = req.params;
    const { marca, modelo, anio, placa, id_cliente } = req.body;

    const motoActualizada = await prisma.motocicleta.update({
      where: { id_moto: Number(id) },
      data: {
        marca,
        modelo,
        anio: Number(anio),
        placa,
        cliente: { connect: { id_cliente: Number(id_cliente) } },
      },
    });

    res.json(motoActualizada);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar moto" });
  }
};

// Eliminar moto
const deleteMoto = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.motocicleta.delete({
      where: { id_moto: Number(id) },
    });

    res.json({ message: "Moto eliminada correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar moto" });
  }
};

module.exports = {
  getMotos,
  getMotoById,
  createMoto,
  updateMoto,
  deleteMoto,
};
