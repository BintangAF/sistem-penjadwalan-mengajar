const SiswaModel = require("../models/siswaModel");

const getAllSiswa = async (req, res) => {
  try {
    const siswa = await SiswaModel.getAll();
    res.status(200).json({
      status: "success",
      data: siswa,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createSiswa = async (req, res) => {
  try {
    const { id_akun, id_kelas } = req.body;
    const result = await SiswaModel.create(id_akun, id_kelas);
    res.status(201).json({
      status: "success",
      message: "Siswa berhasil ditambahkan",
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
  getAllSiswa,
  createSiswa,
};
