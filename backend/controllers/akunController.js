const AkunModel = require("../models/akunModel");

const login = async (req, res) => {
  const { identifier, password } = req.body;

  if (
    typeof identifier !== "string" ||
    !identifier.trim() ||
    typeof password !== "string" ||
    !password
  ) {
    return res.status(400).json({
      status: "error",
      message: "Username/email dan password wajib diisi",
    });
  }

  try {
    const akun = await AkunModel.findForLogin(identifier.trim());
    if (!akun || akun.password !== password) {
      return res.status(401).json({
        status: "error",
        message: "Username/email atau password salah",
      });
    }

    const role = String(akun.nama_role).trim().toLowerCase();
    const profil = {
      siswa: akun.id_siswa,
      guru: akun.id_guru,
      admin: akun.id_admin,
    }[role];

    if (!profil) {
      return res.status(403).json({
        status: "error",
        message: "Profil akun belum tersedia",
      });
    }

    res.status(200).json({
      status: "success",
      data: {
        id: akun.id,
        username: akun.username,
        email: akun.email,
        role,
        profileId: profil,
        classId: role === "siswa" ? akun.id_kelas : null,
      },
    });
  } catch (error) {
    console.error("Login gagal:", error);
    res.status(500).json({
      status: "error",
      message: "Login tidak dapat diproses saat ini",
    });
  }
};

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
  login,
  getAllAkun,
  getAkun,
  createAkun,
  updateAkun,
  deleteAkun,
};
