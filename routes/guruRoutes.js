const express = require("express");
const router = express.Router();
const guruController = require("../controllers/guruController");

router.get("/", guruController.getAllGuru);
router.post("/", guruController.createGuru);

module.exports = router;
