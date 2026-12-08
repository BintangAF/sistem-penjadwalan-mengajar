const JadwalPelajaranModel = require("../models/jadwalPelajaranModel");

const getJadwalAkun = async (req, res) => {
  const { role, idAkun } = req.params;

  if (!["siswa", "guru"].includes(role) || !/^\d+$/.test(idAkun)) {
    return res.status(400).json({
      status: "error",
      message: "Akun atau peran tidak valid",
    });
  }

  try {
    const jadwal = await JadwalPelajaranModel.getForAccount(idAkun, role);
    res.status(200).json({
      status: "success",
      data: jadwal,
    });
  } catch (error) {
    console.error("Gagal mengambil jadwal akun:", error);
    res.status(500).json({
      status: "error",
      message: "Jadwal tidak dapat dimuat saat ini",
    });
  }
};

const getAllJadwal = async (req, res) => {
  try {
    const jadwal = await JadwalPelajaranModel.getAll();
    res.status(200).json({
      status: "success",
      data: jadwal,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getJadwal = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await JadwalPelajaranModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Jadwal tidak ditemukan",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createJadwal = async (req, res) => {
  try {
    const {
      id_ruangan,
      id_guru,
      id_mapel,
      id_kelas,
      hari,
      waktu_mulai,
      waktu_selesai,
    } = req.body;
    const result = await JadwalPelajaranModel.create(
      id_ruangan,
      id_guru,
      id_mapel,
      id_kelas,
      hari,
      waktu_mulai,
      waktu_selesai,
    );
    res.status(201).json({
      status: "success",
      message: "Jadwal berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateJadwal = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url
    const {
      id_ruangan,
      id_guru,
      id_mapel,
      id_kelas,
      hari,
      waktu_mulai,
      waktu_selesai,
    } = req.body;

    // cek apakah id tersebut ada
    const exists = await JadwalPelajaranModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Jadwal tidak ditemukan",
      });
    }

    await JadwalPelajaranModel.update(
      id,
      id_ruangan,
      id_guru,
      id_mapel,
      id_kelas,
      hari,
      waktu_mulai,
      waktu_selesai,
    );
    res.status(200).json({
      status: "success",
      message: "Jadwal berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteJadwal = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await JadwalPelajaranModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Jadwal tidak ditemukan",
      });
    }

    await JadwalPelajaranModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Jadwal berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getJadwalAkun,
  getAllJadwal,
  getJadwal,
  createJadwal,
  updateJadwal,
  deleteJadwal,
};
