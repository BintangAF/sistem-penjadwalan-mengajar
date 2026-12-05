const GuruModel = require("../models/guruModel");

const getAllGuru = async (req, res) => {
  try {
    const guru = await GuruModel.getAll();
    res.status(200).json({
      status: "success",
      data: guru,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createGuru = async (req, res) => {
  try {
    const { id_akun } = req.body;
    const result = await GuruModel.create(id_akun);
    res.status(201).json({
      status: "success",
      message: "Guru berhasil ditambahkan",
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
  getAllGuru,
  createGuru,
};
