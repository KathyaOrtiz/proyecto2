const prisma = require("../config/prisma");

// Obtener todos los repuestos
const getRepuestos = async (req, res) => {
  try {
    const repuestos = await prisma.repuesto.findMany();

    const resultado = repuestos.map(r => ({
      ...r,
      cantidad: r.stock   // 👈 conversión obligatoria
    }));

    res.json(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener repuestos" });
  }
};

// Obtener repuesto por ID
const getRepuestoById = async (req, res) => {
  try {
    const { id } = req.params;
    const repuesto = await prisma.repuesto.findUnique({
      where: { id_repuesto: Number(id) },
    });

    if (!repuesto) {
      return res.status(404).json({ error: "Repuesto no encontrado" });
    }

    res.json(repuesto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener repuesto" });
  }
};
// Buscar repuesto por nombre
const getRepuestoByNombre = async (req, res) => {
  try {
    const { nombre } = req.params;

    const repuestos = await prisma.repuesto.findMany({
      where: {
        nombre: {
          contains: nombre,
          mode: "insensitive",  // busca aunque escribas mayúsculas/minúsculas
        },
      },
    });

    if (!repuestos || repuestos.length === 0) {
      return res.status(404).json({ error: "No se encontraron repuestos con ese nombre" });
    }

    // 👇 aquí no mandamos solo el nombre,
    // sino todo el repuesto, mapeando stock → cantidad
    const resultado = repuestos.map(r => ({
      ...r,
      cantidad: r.stock,   // este es el campo que usa tu frontend
    }));

    res.json(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al buscar repuesto" });
  }
};


/// Crear repuesto
const createRepuesto = async (req, res) => {
  try {
    const { nombre, descripcion, cantidad, precio_unitario } = req.body;

    if (!nombre || !descripcion || cantidad == null || precio_unitario == null) {
      return res.status(400).json({ error: "Todos los campos son obligatorios" });
    }

    const nuevoRepuesto = await prisma.repuesto.create({
      data: {
        nombre,
        descripcion,
        stock: Number(cantidad), // 👈 mapeamos cantidad → stock
        precio_unitario: precio_unitario.toString(),
      },
    });

    res.status(201).json(nuevoRepuesto);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al crear repuesto" });
  }
};

// Actualizar repuesto
const updateRepuesto = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, cantidad, precio_unitario } = req.body;

    const repuestoActualizado = await prisma.repuesto.update({
      where: { id_repuesto: Number(id) },
      data: {
        nombre,
        descripcion,
        stock: Number(cantidad), // 👈 mapeamos cantidad → stock
        precio_unitario: precio_unitario.toString(),
      },
    });

    res.json(repuestoActualizado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar repuesto" });
  }
};


// Eliminar repuesto
const deleteRepuesto = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.repuesto.delete({
      where: { id_repuesto: Number(id) },
    });

    res.json({ message: "Repuesto eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar repuesto" });
  }
};
// Obtener los repuestos más usados
const getRepuestosMasUsados = async (req, res) => {
  try {
    const repuestosUsados = await prisma.detalleServicio.groupBy({
      by: ["id_repuesto"],
      _sum: { cantidad: true },
      orderBy: { _sum: { cantidad: "desc" } },
      take: 5, // los 5 más usados, puedes ajustar
    });

    // Traer nombres de los repuestos
    const resultado = await Promise.all(
      repuestosUsados.map(async (item) => {
        const repuesto = await prisma.repuesto.findUnique({
          where: { id_repuesto: item.id_repuesto },
        });
        return {
          id_repuesto: item.id_repuesto,
          nombre: repuesto.nombre,
          total_usado: item._sum.cantidad,
        };
      })
    );

    res.json(resultado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener repuestos más usados" });
  }
};
// Obtener repuestos según nivel de stock
const getRepuestosPorStock = async (req, res) => {
  try {
    const repuestos = await prisma.repuesto.findMany();

    const clasificados = repuestos.map((r) => {
      let estado = "verde"; // suficiente stock
      if (r.stock === 0) {
        estado = "rojo"; // agotado
      } else if (r.stock <= 3) {
        estado = "naranja"; // muy bajo
      } else if (r.stock <= 10) {
        estado = "amarillo"; // bajo
      }
      return {
        id_repuesto: r.id_repuesto,
        nombre: r.nombre,
        stock: r.stock,
        estado, // verde, amarillo, naranja o rojo
      };
    });

    res.json(clasificados);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al clasificar repuestos por stock" });
  }
};


module.exports = {
  getRepuestos,
  getRepuestoById,
  getRepuestoByNombre,
  createRepuesto,
  updateRepuesto,
  deleteRepuesto,
  getRepuestosMasUsados,
  getRepuestosPorStock,
};
