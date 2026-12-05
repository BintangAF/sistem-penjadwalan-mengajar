const LabJurusanModel = require("../models/labJurusanModel");

const getAllLab = async (req, res) => {
  try {
    const lab = await LabJurusanModel.getAll();
    res.status(200).json({
      status: "success",
      data: lab,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createLab = async (req, res) => {
  try {
    const { id_ruangan, id_jurusan, nama_lab } = req.body;
    const result = await LabJurusanModel.create(
      id_ruangan,
      id_jurusan,
      nama_lab,
    );
    res.status(201).json({
      status: "success",
      message: "Lab berhasil ditambahkan",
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
  getAllLab,
  createLab,
};
