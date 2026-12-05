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

module.exports = {
  getAllAkun,
  createAkun,
};
