const express = require("express");
const router = express.Router();
const labJurusanController = require("../controllers/labJurusanController");

router.get("/", labJurusanController.getAllLab);
router.post("/", labJurusanController.createLab);

module.exports = router;
