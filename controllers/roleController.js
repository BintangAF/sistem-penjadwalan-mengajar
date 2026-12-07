const RoleModel = require("../models/roleModel");

const getAllRoles = async (req, res) => {
  try {
    const roles = await RoleModel.getAll();
    res.status(200).json({
      status: "success",
      data: roles,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getRole = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await RoleModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Role tidak ditemukan",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createRole = async (req, res) => {
  try {
    const { nama_role } = req.body;
    const result = await RoleModel.create(nama_role);
    res.status(201).json({
      status: "success",
      message: "Role berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateRole = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const { nama_role } = req.body;

    // cek apakah id tersebut ada
    const exists = await RoleModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Role tidak ditemukan",
      });
    }

    await RoleModel.update(id, nama_role);
    res.status(200).json({
      status: "success",
      message: "Role berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteRole = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await RoleModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Role tidak ditemukan",
      });
    }

    await RoleModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Role berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getAllRoles,
  getRole,
  createRole,
  updateRole,
  deleteRole,
};
