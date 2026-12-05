const db = require("../config/db");

const JadwalPelajaranModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM jadwal_pelajaran");
    return results;
  },

  create: async (
    id_ruangan,
    id_guru,
    id_mapel,
    id_kelas,
    hari,
    waktu_mulai,
    waktu_selesai,
  ) => {
    const [result] = await db.query(
      "INSERT INTO jadwal_pelajaran (id_ruangan, id_guru, id_mapel, id_kelas, hari, waktu_mulai, waktu_selesai) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        id_ruangan,
        id_guru,
        id_mapel,
        id_kelas,
        hari,
        waktu_mulai,
        waktu_selesai,
      ],
    );
    return result;
  },
};

module.exports = JadwalPelajaranModel;
