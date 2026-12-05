const express = require("express");
const router = express.Router();
const mapelController = require("../controllers/mapelController");

router.get("/", mapelController.getAllMapel);
router.post("/", mapelController.createMapel);

module.exports = router;
