const express = require("express");
const router = express.Router();
const labJurusanController = require("../controllers/labJurusanController");

router.get("/", labJurusanController.getAllLab);
router.get("/:id", labJurusanController.getLab);
router.post("/", labJurusanController.createLab);
router.put("/:id", labJurusanController.updateLab);
router.delete("/:id", labJurusanController.deleteLab);

module.exports = router;
