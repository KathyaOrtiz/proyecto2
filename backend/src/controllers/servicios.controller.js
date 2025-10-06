const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();
const crypto = require("crypto");
const nodemailer = require("nodemailer");

// Configuración de correo
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Crear servicio
const createServicio = async (req, res) => {
  try {
    const {
      descripcion,
      tipo_servicio,
      fecha_ingreso,
      fecha_salida,
      estado,
      id_moto,
      id_usuario,
    } = req.body;

    // Generar token único
    const token = crypto.randomBytes(20).toString("hex");

    // Asegurar fechas en formato correcto
    const fechaIngresoISO = fecha_ingreso
      ? new Date(fecha_ingreso)
      : new Date();
    const fechaSalidaISO = fecha_salida ? new Date(fecha_salida) : null;

    const nuevoServicio = await prisma.Servicio.create({
      data: {
        descripcion,
        tipo_servicio,
        fecha_ingreso: fechaIngresoISO,
        fecha_salida: fechaSalidaISO,
        estado,
        id_moto: Number(id_moto),
        id_usuario: Number(id_usuario), // 👈 ahora siempre obligatorio
        enlace_seguimiento: token,
      },
      include: {
        moto: {
          include: {
            cliente: true,
          },
        },
        usuario: true,
      },
    });

    // Enviar correo si el cliente tiene email
    if (nuevoServicio.moto?.cliente?.correo) {
      await transporter.sendMail({
  from: `"Moto Repuestos Alexa" <${process.env.EMAIL_USER}>`,
  to: nuevoServicio.moto.cliente.correo,
  subject: "Estado de tu servicio - Moto Repuestos Alexa",
  html: `
  <div style="font-family: Arial, sans-serif; background-color: #0d0d0d; color: #f2f2f2; margin: 0; padding: 0;">
    <!-- Encabezado rojo (mismo tono que el botón) -->
    <div style="background-color: #ff4d4d; padding: 20px 0; text-align: center; width: 100%;">
      <h1 style="margin: 0; color: #ffffff; font-size: 26px;">Moto Repuestos Alexa</h1>
    </div>

    <!-- Cuerpo del correo -->
    <div style="max-width: 800px; margin: 40px auto; background-color: #1b1f23; border-radius: 10px; box-shadow: 0 6px 16px rgba(0,0,0,0.4); padding: 35px;">
      
      <p style="font-size: 16px; color: #ffffff;">
        Hola <strong style="color: #ff4d4d;">${nuevoServicio.moto.cliente.nombre}</strong>,
      </p>

      <p style="font-size: 15px; color: #f2f2f2; line-height: 1.6;">
        Tu servicio ha sido registrado con el estado:
        <strong style="color: #ff4d4d;">${nuevoServicio.estado}</strong>.
      </p>

      <p style="font-size: 15px; color: #f2f2f2;">
        <strong>Descripción del servicio:</strong><br>
        ${nuevoServicio.descripcion}
      </p>

      <div style="text-align: center; margin: 40px 0;">
        <a href="http://localhost:5173/seguimiento/${nuevoServicio.enlace_seguimiento}" target="_blank"
          style="background-color: #ff4d4d; color: white; text-decoration: none;
                 padding: 14px 35px; border-radius: 10px; font-weight: bold; font-size: 15px; display: inline-block;">
          🔧 Ver estado de mi servicio
        </a>
      </div>

      <p style="font-size: 14px; color: #ffffff; text-align: center;">
        Gracias por confiar en <strong style="color: #ff4d4d;">Moto Repuestos Alexa</strong>.<br>
        ¡Seguimos trabajando para cuidar tu moto! 🏍️
      </p>
    </div>

    <!-- Pie de página -->
    <div style="background-color: #111315; color: #ccc; text-align: center; padding: 20px; font-size: 12px;">
      © 2025 Moto Repuestos Alexa | Agua Blanca, Jutiapa<br/>
      <a href="mailto:motorepuestosalexa@gmail.com" style="color: #ff4d4d; text-decoration: none;">motorepuestosalexa@gmail.com</a>
    </div>
  </div>
`,



});

      console.log(`✅ Correo enviado a: ${nuevoServicio.moto.cliente.correo}`);
    }

    res.status(201).json(nuevoServicio);
  } catch (error) {
    console.error("Error creando servicio:", error);
    res.status(500).json({ error: "Error al crear el servicio" });
  }
};

// Obtener todos los servicios
const getServicios = async (req, res) => {
  try {
    const servicios = await prisma.Servicio.findMany({
      include: {
        moto: {
          include: {
            cliente: true,
          },
        },
        usuario: true,
      },
    });
    res.json(servicios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener servicios" });
  }
};

// Obtener servicio por ID
const getServicioById = async (req, res) => {
  try {
    const { id } = req.params;
    const servicio = await prisma.Servicio.findUnique({
      where: { id_servicio: Number(id) },
      include: {
        moto: {
          include: {
            cliente: true,
          },
        },
        usuario: true,
      },
    });

    if (!servicio) {
      return res.status(404).json({ error: "Servicio no encontrado" });
    }

    res.json(servicio);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener servicio" });
  }
};

// Actualizar servicio
const updateServicio = async (req, res) => {
  try {
    const { id } = req.params;
    const {
      descripcion,
      tipo_servicio,
      fecha_ingreso,
      fecha_salida,
      estado,
      id_moto,
      id_usuario,
    } = req.body;

    const servicioActualizado = await prisma.Servicio.update({
      where: { id_servicio: Number(id) },
      data: {
        descripcion,
        tipo_servicio,
        fecha_ingreso: fecha_ingreso ? new Date(fecha_ingreso) : undefined,
        fecha_salida: fecha_salida ? new Date(fecha_salida) : undefined,
        estado,
        id_moto: id_moto ? Number(id_moto) : undefined,
        id_usuario: id_usuario ? Number(id_usuario) : undefined,
      },
    });

    res.json(servicioActualizado);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al actualizar servicio" });
  }
};

// Eliminar servicio
const deleteServicio = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.Servicio.delete({
      where: { id_servicio: Number(id) },
    });
    res.json({ message: "Servicio eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar servicio" });
  }
};
// Buscar servicios por nombre (descripción)
const buscarServiciosPorNombre = async (req, res) => {
  try {
    const { nombre } = req.params;
    const servicios = await prisma.Servicio.findMany({
      where: {
        descripcion: {
          contains: nombre,
          mode: "insensitive", // no importa mayúsculas/minúsculas
        },
      },
      include: {
        moto: { include: { cliente: true } },
        usuario: true,
      },
    });
    res.json(servicios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al buscar servicios por nombre" });
  }
};
// Obtener servicio por enlace de seguimiento (token único)
const getServicioByToken = async (req, res) => {
  try {
    const { token } = req.params;

    const servicio = await prisma.Servicio.findFirst({
      where: { enlace_seguimiento: token },
      include: {
        moto: {
          include: { cliente: true },
        },
        usuario: true,
      },
    });

    if (!servicio) {
      return res.status(404).json({ error: "No se encontró el servicio" });
    }

    res.json(servicio);
  } catch (error) {
    console.error("Error al buscar por token:", error);
    res.status(500).json({ error: "Error interno al obtener el servicio por token" });
  }
};
// Controlador correcto
const getServiciosConDetalles = async (req, res) => {
  try {
    const servicios = await prisma.servicio.findMany({
      include: {
        moto: {
          include: {
            cliente: true,
          },
        },
        detalles: {
          include: {
            repuesto: true,
          },
        },
      },
    });
    res.json(servicios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al obtener servicios con detalles" });
  }
};




module.exports = {
  createServicio,
  getServicios,
  getServicioById,
  getServicioByToken,
  updateServicio,
  deleteServicio,
  buscarServiciosPorNombre,
  getServiciosConDetalles,

};
