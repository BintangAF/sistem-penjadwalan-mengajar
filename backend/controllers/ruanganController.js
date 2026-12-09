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

const getRuangan = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await RuanganModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Ruangan tidak ditemukan",
      });
    }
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

const updateRuangan = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { nama_ruangan, lantai } = req.body;

    // cek apakah id tersebut ada
    const exists = await RuanganModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Ruangan tidak ditemukan",
      });
    }

    await RuanganModel.update(id, nama_ruangan, lantai);
    res.status(200).json({
      status: "success",
      message: "Ruangan berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteRuangan = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await RuanganModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Ruangan tidak ditemukan",
      });
    }

    await RuanganModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Ruangan berhasil dihapus",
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
  getRuangan,
  createRuangan,
  updateRuangan,
  deleteRuangan,
};
