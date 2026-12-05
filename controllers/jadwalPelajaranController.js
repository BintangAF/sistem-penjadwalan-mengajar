const JadwalPelajaranModel = require("../models/jadwalPelajaranModel");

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

module.exports = {
  getAllJadwal,
  createJadwal,
};
