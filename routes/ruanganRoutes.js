const express = require("express");
const router = express.Router();
const ruanganController = require("../controllers/ruanganController");

router.get("/", ruanganController.getAllRuangan);
router.post("/", ruanganController.createRuangan);

module.exports = router;
