const express = require("express");
const router = express.Router();
const {
  getMotos,
  getMotoById,
  createMoto,
  updateMoto,
  deleteMoto,
} = require("../controllers/motos.controller");

// CRUD Motos
router.get("/", getMotos);
router.get("/:id", getMotoById);
router.post("/", createMoto);
router.put("/:id", updateMoto);
router.delete("/:id", deleteMoto);

module.exports = router;
