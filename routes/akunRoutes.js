const express = require("express");
const router = express.Router();
const akunController = require("../controllers/akunController");

router.get("/", akunController.getAllAkun);
router.post("/", akunController.createAkun);

module.exports = router;
