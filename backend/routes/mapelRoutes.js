const express = require("express");
const router = express.Router();
const mapelController = require("../controllers/mapelController");

router.get("/", mapelController.getAllMapel);
router.get("/:id", mapelController.getMapel);
router.post("/", mapelController.createMapel);
router.put("/:id", mapelController.updateMapel);
router.delete("/:id", mapelController.deleteMapel);

module.exports = router;
