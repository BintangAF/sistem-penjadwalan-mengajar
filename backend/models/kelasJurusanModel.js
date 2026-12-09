const db = require("../config/db");

const KelasJurusanModel = {
  getAll: async () => {
    const [results] = await db.query(
      `SELECT 
        kelas_jurusan.*,
        CONCAT_WS(" ", tingkat_kelas, jurusan.singkatan, nomor) AS kelas, 
        jurusan.singkatan, jurusan.nama_jurusan 
        FROM kelas_jurusan 
        LEFT JOIN jurusan ON kelas_jurusan.id_jurusan = jurusan.id`
    );
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM kelas_jurusan WHERE id = ?",
      id,
    );
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (tingkat_kelas, nomor, id_jurusan) => {
    const [result] = await db.query(
      "INSERT INTO kelas_jurusan (tingkat_kelas, nomor, id_jurusan) VALUES (?, ?, ?)",
      [tingkat_kelas, nomor, id_jurusan],
    );
    return result;
  },

  update: async (id, tingkat_kelas, nomor, id_jurusan) => {
    const [result] = await db.query(
      "UPDATE kelas_jurusan SET tingkat_kelas = ?, nomor = ?, id_jurusan = ? WHERE id = ?",
      [tingkat_kelas, nomor, id_jurusan, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query(
      "DELETE FROM kelas_jurusan WHERE id = ?",
      id,
    );
    return result;
  },
};

module.exports = KelasJurusanModel;
