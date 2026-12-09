const db = require("../config/db");

const LabJurusanModel = {
  getAll: async () => {
    const [results] = await db.query(
      `SELECT lab_jurusan.*, 
      ruangan.nama_ruangan, 
      jurusan.nama_jurusan, jurusan.singkatan
      FROM lab_jurusan 
      LEFT JOIN ruangan ON lab_jurusan.id_ruangan = ruangan.id 
      LEFT JOIN jurusan ON lab_jurusan.id_jurusan = jurusan.id`
      );
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM lab_jurusan WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (id_ruangan, id_jurusan, nama_lab) => {
    const [result] = await db.query(
      "INSERT INTO lab_jurusan (id_ruangan, id_jurusan, nama_lab) VALUES (?, ?, ?)",
      [id_ruangan, id_jurusan, nama_lab],
    );
    return result;
  },

  update: async (id, id_ruangan, id_jurusan, nama_lab) => {
    const [result] = await db.query(
      "UPDATE lab_jurusan SET id_ruangan = ?, id_jurusan = ?, nama_lab = ? WHERE id = ?",
      [id_ruangan, id_jurusan, nama_lab, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM lab_jurusan WHERE id = ?", id);
    return result;
  },
};

module.exports = LabJurusanModel;
