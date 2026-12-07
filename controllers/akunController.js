const AkunModel = require("../models/akunModel");

const getAllAkun = async (req, res) => {
  try {
    const akun = await AkunModel.getAll();
    res.status(200).json({
      status: "success",
      data: akun,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getAkun = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await AkunModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: 'Akun tidak ditemukan',
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createAkun = async (req, res) => {
  try {
    const { username, email, password, id_role } = req.body;
    const result = await AkunModel.create(username, email, password, id_role);
    res.status(201).json({
      status: "success",
      message: "Akun berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateAkun = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { username, email, password, id_role } = req.body;

    // cek apakah id tersebut ada
    const exists = await AkunModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Akun tidak ditemukan",
      });
    }

    await AkunModel.update(id, username, email, password, id_role);
    res.status(200).json({
      status: "success",
      message: "Akun berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteAkun = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await AkunModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Akun tidak ditemukan",
      });
    }

    await AkunModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Akun berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getAllAkun,
  getAkun,
  createAkun,
  updateAkun,
  deleteAkun,
};
