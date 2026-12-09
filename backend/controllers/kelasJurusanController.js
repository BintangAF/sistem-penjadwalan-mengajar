const KelasJurusanModel = require("../models/kelasJurusanModel");

const getAllKelas = async (req, res) => {
  try {
    const kelas = await KelasJurusanModel.getAll();
    res.status(200).json({
      status: "success",
      data: kelas,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getKelas = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await KelasJurusanModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Kelas tidak ditemukan",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createKelas = async (req, res) => {
  try {
    const { tingkat_kelas, nomor, id_jurusan } = req.body;
    const result = await KelasJurusanModel.create(
      tingkat_kelas,
      nomor,
      id_jurusan,
    );
    res.status(201).json({
      status: "success",
      message: "Kelas berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateKelas = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { tingkat_kelas, nomor, id_jurusan } = req.body;

    // cek apakah id tersebut ada
    const exists = await KelasJurusanModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Kelas tidak ditemukan",
      });
    }

    await KelasJurusanModel.update(id, tingkat_kelas, nomor, id_jurusan);
    res.status(200).json({
      status: "success",
      message: "Kelas berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteKelas = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await KelasJurusanModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Kelas tidak ditemukan",
      });
    }

    await KelasJurusanModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Kelas berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getAllKelas,
  getKelas,
  createKelas,
  updateKelas,
  deleteKelas,
};
