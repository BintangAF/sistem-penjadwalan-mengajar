const RuanganModel = require("../models/ruanganModel");

const getAllRuangan = async (req, res) => {
  try {
    const ruangan = await RuanganModel.getAll();
    res.status(200).json({
      status: "success",
      data: ruangan,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createRuangan = async (req, res) => {
  try {
    const { nama_ruangan, lantai } = req.body;
    const result = await RuanganModel.create(nama_ruangan, lantai);
    res.status(201).json({
      status: "success",
      message: "Ruangan berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getAllRuangan,
  createRuangan,
};
