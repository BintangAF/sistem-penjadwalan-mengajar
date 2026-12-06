const express = require("express");
const router = express.Router();
const jadwalPelajaranController = require("../controllers/jadwalPelajaranController");

router.get("/", jadwalPelajaranController.getAllJadwal);
router.post("/", jadwalPelajaranController.createJadwal);
router.put("/:id", jadwalPelajaranController.updateJadwal);
router.delete("/:id", jadwalPelajaranController.deleteJadwal);

module.exports = router;
