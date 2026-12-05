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

module.exports = {
  getAllKelas,
  createKelas,
};
