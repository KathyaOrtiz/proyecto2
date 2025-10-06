const express = require("express");
const router = express.Router();
const {
  getRepuestos,
  getRepuestosMasUsados,
  getRepuestosPorStock,
  getRepuestoById,
  getRepuestoByNombre,
  createRepuesto,
  updateRepuesto,
  deleteRepuesto,
} = require("../controllers/repuestos.controller");

// CRUD Repuestos
router.get("/", getRepuestos);
router.get("/mas-usados", getRepuestosMasUsados);
router.get("/stock", getRepuestosPorStock);
router.get("/:id", getRepuestoById);
router.get("/nombre/:nombre", getRepuestoByNombre);
router.post("/", createRepuesto);
router.put("/:id", updateRepuesto);
router.delete("/:id", deleteRepuesto);


module.exports = router;
