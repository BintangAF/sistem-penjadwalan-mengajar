const express = require("express");
const router = express.Router();
const guruController = require("../controllers/guruController");

router.get("/", guruController.getAllGuru);
router.get("/:id", guruController.getGuru);
router.post("/", guruController.createGuru);
router.put("/:id", guruController.updateGuru);
router.delete("/:id", guruController.deleteGuru);

module.exports = router;
