const express = require("express");
const router = express.Router();
const kelasJurusansController = require("../controllers/kelasJurusanController");

router.get("/", kelasJurusansController.getAllKelas);
router.post("/", kelasJurusansController.createKelas);

module.exports = router;
