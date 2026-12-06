const db = require("../config/db");

const JadwalPelajaranModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM jadwal_pelajaran");
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM jadwal_pelajaran WHERE id = ?",
      id,
    );
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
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

  update: async (
    id,
    id_ruangan,
    id_guru,
    id_mapel,
    id_kelas,
    hari,
    waktu_mulai,
    waktu_selesai,
  ) => {
    const [result] = await db.query(
      "UPDATE jadwal_pelajaran SET id_ruangan=?, id_guru=?, id_mapel=?, id_kelas=?, hari=?, waktu_mulai=?, waktu_selesai=? WHERE id = ?",
      [
        id_ruangan,
        id_guru,
        id_mapel,
        id_kelas,
        hari,
        waktu_mulai,
        waktu_selesai,
        id,
      ],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query(
      "DELETE FROM jadwal_pelajaran WHERE id = ?",
      id,
    );
    return result;
  },
};

module.exports = JadwalPelajaranModel;
