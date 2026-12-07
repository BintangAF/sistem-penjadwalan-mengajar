const MapelModel = require("../models/mapelModel");

const getAllMapel = async (req, res) => {
  try {
    const mapel = await MapelModel.getAll();
    res.status(200).json({
      status: "success",
      data: mapel,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getMapel = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await MapelModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Mapel tidak ditemukan",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createMapel = async (req, res) => {
  try {
    const { nama_mapel } = req.body;
    const result = await MapelModel.create(nama_mapel);
    res.status(201).json({
      status: "success",
      message: "Mapel berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateMapel = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { nama_mapel } = req.body;

    // cek apakah id tersebut ada
    const exists = await MapelModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Mapel tidak ditemukan",
      });
    }

    await MapelModel.update(id, nama_mapel);
    res.status(200).json({
      status: "success",
      message: "Mapel berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteMapel = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await MapelModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Mapel tidak ditemukan",
      });
    }

    await MapelModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Mapel berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getAllMapel,
  getMapel,
  createMapel,
  updateMapel,
  deleteMapel,
};
