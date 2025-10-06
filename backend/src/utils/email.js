const nodemailer = require("nodemailer");
const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

async function enviarCorreoServicio(servicio) {
  try {
    // Buscar cliente dueño de la moto
    const cliente = await prisma.cliente.findFirst({
      where: { motos: { some: { id_moto: servicio.id_moto } } },
    });

    if (!cliente) {
      console.error("⚠️ No se encontró cliente para la moto", servicio.id_moto);
      return;
    }

    // Link hacia el frontend (ajusta tu dominio al publicar)
    const enlace = `http://localhost:5173/seguimiento/${servicio.enlace_seguimiento}`;

    // 🌟 Plantilla HTML personalizada
    const mailOptions = {
      from: `"Moto Repuestos Alexa" <${process.env.EMAIL_USER}>`,
      to: cliente.correo,
      subject: `Estado de tu servicio - Moto Repuestos Alexa`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #f4f4f4; padding: 30px;">
          <div style="max-width: 600px; margin: auto; background-color: #1b1f23; color: #e4e6eb; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.3);">
            
            <div style="background-color: #00bfa6; padding: 15px 20px; text-align: center;">
              <h2 style="color: #fff; margin: 0;">Moto Repuestos Alexa</h2>
            </div>
            
            <div style="padding: 25px;">
              <p style="font-size: 16px;">Hola <strong>${cliente.nombre}</strong>,</p>
              <p>Tu servicio ha sido registrado con el estado: 
                <strong style="color: #00bfa6;">${servicio.estado}</strong>.
              </p>
              <p><strong>Descripción del servicio:</strong><br>${servicio.descripcion}</p>
              
              <div style="text-align: center; margin: 30px 0;">
                <a href="${enlace}" target="_blank"
                  style="background-color: #00bfa6; color: white; text-decoration: none;
                         padding: 12px 25px; border-radius: 8px; font-weight: bold;">
                  🔧 Ver estado de mi servicio
                </a>
              </div>
              
              <p>Gracias por confiar en <strong>Moto Repuestos Alexa</strong>.</p>
            </div>
            
            <div style="background-color: #111315; color: #aaa; text-align: center; padding: 15px; font-size: 12px;">
              © 2025 Moto Repuestos Alexa | Agua Blanca, Jutiapa<br/>
              <a href="mailto:motorepuestosalexa@gmail.com" style="color: #00bfa6;">motorepuestosalexa@gmail.com</a>
            </div>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log("✅ Correo enviado a:", cliente.correo);
  } catch (error) {
    console.error("❌ Error enviando correo:", error);
  }
}

module.exports = { enviarCorreoServicio };
