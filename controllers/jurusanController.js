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

module.exports = {
  getAllJurusan,
  createJurusan,
};
