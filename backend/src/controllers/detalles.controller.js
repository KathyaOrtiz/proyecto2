const prisma = require("../config/prisma");

// Obtener todos los detalles de servicios
const getDetalles = async (req, res) => {
  try {
    const detalles = await prisma.detalleServicio.findMany({
      include: {
        servicio: {
          include: {
            moto: {
              include: {
                cliente: true
              }
            }
          }
        },
        repuesto: true
      }
    });
    res.json(detalles);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener detalles" });
  }
};



// Obtener detalle por ID
const getDetalleById = async (req, res) => {
  try {
    const { id } = req.params;
    const detalle = await prisma.detalleServicio.findUnique({
      where: { id_detalle: Number(id) },
      include: { servicio: true, repuesto: true },
    });

    if (!detalle) {
      return res.status(404).json({ error: "Detalle no encontrado" });
    }

    res.json(detalle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener detalle" });
  }
};

// Crear detalle (usar repuesto en un servicio)
const createDetalle = async (req, res) => {
  try {
    const { id_servicio, id_repuesto, cantidad } = req.body;

    if (!id_servicio || !id_repuesto || !cantidad) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    // Verificar que el repuesto exista y tenga suficiente stock
    const repuesto = await prisma.repuesto.findUnique({
      where: { id_repuesto: Number(id_repuesto) },
    });

    if (!repuesto) {
      return res.status(404).json({ error: "Repuesto no encontrado" });
    }

    if (repuesto.stock < cantidad) {
      return res.status(400).json({ error: "Stock insuficiente" });
    }

    // Crear detalle
    const nuevoDetalle = await prisma.detalleServicio.create({
      data: {
        cantidad: Number(cantidad),
        servicio: { connect: { id_servicio: Number(id_servicio) } },
        repuesto: { connect: { id_repuesto: Number(id_repuesto) } },
      },
    });

    // Descontar stock del repuesto
    await prisma.repuesto.update({
      where: { id_repuesto: Number(id_repuesto) },
      data: { stock: repuesto.stock - cantidad },
    });

    res.status(201).json(nuevoDetalle);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear detalle" });
  }
};

// Actualizar detalle
const updateDetalle = async (req, res) => {
  try {
    const { id } = req.params;
    const { cantidad } = req.body;

    const detalleActualizado = await prisma.detalleServicio.update({
      where: { id_detalle: Number(id) },
      data: { cantidad: Number(cantidad) },
    });

    res.json(detalleActualizado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar detalle" });
  }
};

// Eliminar detalle
const deleteDetalle = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.detalleServicio.delete({
      where: { id_detalle: Number(id) },
    });

    res.json({ message: "Detalle eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar detalle" });
  }
};

module.exports = {
  getDetalles,
  getDetalleById,
  createDetalle,
  updateDetalle,
  deleteDetalle,
};
