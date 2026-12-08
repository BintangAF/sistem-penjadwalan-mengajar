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

const getLab = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await LabJurusanModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Lab tidak ditemukan",
      });
    }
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

const updateLab = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { id_ruangan, id_jurusan, nama_lab } = req.body;

    // cek apakah id tersebut ada
    const exists = await LabJurusanModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Lab tidak ditemukan",
      });
    }

    await LabJurusanModel.update(id, id_ruangan, id_jurusan, nama_lab);
    res.status(200).json({
      status: "success",
      message: "Lab berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteLab = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await LabJurusanModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Lab tidak ditemukan",
      });
    }

    await LabJurusanModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Lab berhasil dihapus",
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
  getLab,
  createLab,
  updateLab,
  deleteLab,
};
