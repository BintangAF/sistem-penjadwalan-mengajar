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

module.exports = {
  getAllRoles,
  createRole,
};
