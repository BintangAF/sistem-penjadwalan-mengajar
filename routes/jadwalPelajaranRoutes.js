const express = require("express");
const router = express.Router();
const jadwalPelajaranController = require("../controllers/jadwalPelajaranController");

router.get("/", jadwalPelajaranController.getAllJadwal);
router.post("/", jadwalPelajaranController.createJadwal);

module.exports = router;
