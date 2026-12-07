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

const getGuru = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await GuruModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Guru tidak ditemukan",
      });
    }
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

const updateGuru = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { id_akun } = req.body;

    // cek apakah id tersebut ada
    const exists = await GuruModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Guru tidak ditemukan",
      });
    }

    await GuruModel.update(id, id_akun);
    res.status(200).json({
      status: "success",
      message: "Guru berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteGuru = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await GuruModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Guru tidak ditemukan",
      });
    }

    await GuruModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Guru berhasil dihapus",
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
  getGuru,
  createGuru,
  updateGuru,
  deleteGuru,
};
