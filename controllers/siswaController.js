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

const getSiswa = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await SiswaModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Siswa tidak ditemukan",
      });
    }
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

const updateSiswa = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { id_akun, id_kelas } = req.body;

    // cek apakah id tersebut ada
    const exists = await SiswaModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Siswa tidak ditemukan",
      });
    }

    await SiswaModel.update(id, id_akun, id_kelas);
    res.status(200).json({
      status: "success",
      message: "Siswa berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteSiswa = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await SiswaModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Siswa tidak ditemukan",
      });
    }

    await SiswaModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Siswa berhasil dihapus",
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
  getSiswa,
  createSiswa,
  updateSiswa,
  deleteSiswa,
};
