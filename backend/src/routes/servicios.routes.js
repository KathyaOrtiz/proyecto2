const express = require("express");
const router = express.Router();
const { getMotos } = require("../controllers/motos.controller");

const {
  createServicio,
  getServicios,
  getServicioById,
  updateServicio,
  deleteServicio,
  buscarServiciosPorNombre,
  getServicioByToken,
  getServiciosConDetalles,
} = require("../controllers/servicios.controller");

// ⚠️ ¡IMPORTANTE! Primero van rutas específicas
router.post("/", createServicio);
router.get("/motos/all", getMotos);
router.get("/seguimiento/:token", getServicioByToken);
router.get("/buscar/:nombre", buscarServiciosPorNombre);
router.get("/con-detalles", getServiciosConDetalles); // 👈 ojo, antes que "/:id"
router.get("/", getServicios);
router.get("/:id", getServicioById);
router.put("/:id", updateServicio);
router.delete("/:id", deleteServicio);

module.exports = router;
