const JurusanModel = require("../models/jurusanModel");

const getAllJurusan = async (req, res) => {
  try {
    const jurusan = await JurusanModel.getAll();
    res.status(200).json({
      status: "success",
      data: jurusan,
    });
  } catch (error) {
    res.status(500).JurusanModel({
      status: "error",
      message: error.message,
    });
  }
};

const getJurusan = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await JurusanModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Jurusan tidak ditemukan",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createJurusan = async (req, res) => {
  try {
    const { nama_jurusan, singkatan, tahun_dibuka } = req.body;
    const result = await JurusanModel.create(
      nama_jurusan,
      singkatan,
      tahun_dibuka,
    );
    res.status(201).json({
      status: "success",
      message: "Jurusan berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateJurusan = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { nama_jurusan, singkatan, tahun_dibuka } = req.body;

    // cek apakah id tersebut ada
    const exists = await JurusanModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Jurusan tidak ditemukan",
      });
    }

    await JurusanModel.update(id, nama_jurusan, singkatan, tahun_dibuka);
    res.status(200).json({
      status: "success",
      message: "Jurusan berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteJurusan = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await JurusanModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Jurusan tidak ditemukan",
      });
    }

    await JurusanModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Jurusan berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getAllJurusan,
  getJurusan,
  createJurusan,
  updateJurusan,
  deleteJurusan,
};
