const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Importar rutas
const clientesRoutes = require("./routes/clientes.routes");
const motosRoutes = require("./routes/motos.routes");
const serviciosRoutes = require("./routes/servicios.routes");
const usuariosRoutes = require("./routes/usuarios.routes");
const repuestosRoutes = require("./routes/repuestos.routes");
const detallesRoutes = require("./routes/detalles.routes");
const citasRoutes = require("./routes/citas.routes");
const authRoutes = require("./routes/auth.routes");






// Usar rutas
app.use("/api/clientes", clientesRoutes);
app.use("/api/motos", motosRoutes);
app.use("/api/servicios", serviciosRoutes);
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/repuestos", repuestosRoutes);
app.use("/api/detalles", detallesRoutes);
app.use("/api/citas", citasRoutes);
app.use("/api", authRoutes);



// Ruta raíz
app.get("/", (req, res) => {
  res.send("Servidor en funcionamiento 🚀");
});


// Puerto
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
