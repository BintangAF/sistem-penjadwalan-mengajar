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

module.exports = {
  getAllMapel,
  createMapel,
};
