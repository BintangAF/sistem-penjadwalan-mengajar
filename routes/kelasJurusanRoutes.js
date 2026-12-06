const express = require("express");
const router = express.Router();
const kelasJurusansController = require("../controllers/kelasJurusanController");

router.get("/", kelasJurusansController.getAllKelas);
router.post("/", kelasJurusansController.createKelas);
router.put("/:id", kelasJurusansController.updateKelas);
router.delete("/:id", kelasJurusansController.deleteKelas);

module.exports = router;
