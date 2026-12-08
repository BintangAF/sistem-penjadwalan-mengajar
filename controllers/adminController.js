const AdminModel = require("../models/adminModel");

const getAllAdmin = async (req, res) => {
  try {
    const admin = await AdminModel.getAll();
    res.status(200).json({
      status: "success",
      data: admin,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    const admin = await AdminModel.getById(id);

    if (admin) {
      res.status(200).json({
        status: "success",
        data: admin,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Admin tidak ditemukan",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createAdmin = async (req, res) => {
  try {
    const { id_akun } = req.body;
    const result = await AdminModel.create(id_akun);
    res.status(201).json({
      status: "success",
      message: "Admin berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateAdmin = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { id_akun } = req.body;

    // cek apakah id tersebut ada
    const exists = await AdminModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Admin tidak ditemukan",
      });
    }

    await AdminModel.update(id, id_akun);
    res.status(200).json({
      status: "success",
      message: "Admin berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteAdmin = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await AdminModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Admin tidak ditemukan",
      });
    }

    await AdminModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Admin berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getAllAdmin,
  getAdmin,
  createAdmin,
  updateAdmin,
  deleteAdmin,
};
