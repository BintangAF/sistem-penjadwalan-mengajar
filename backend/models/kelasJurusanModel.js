const db = require("../config/db");

const KelasJurusanModel = {
  getAll: async () => {
    const [results] = await db.query(
      `SELECT
        kelas_jurusan.*,
        CONCAT_WS(' ', kelas_jurusan.tingkat_kelas, jurusan.singkatan, kelas_jurusan.nomor) AS kelas,
        jurusan.singkatan,
        jurusan.nama_jurusan,
        COUNT(siswa.id) AS jumlah_siswa
      FROM kelas_jurusan
      LEFT JOIN jurusan ON kelas_jurusan.id_jurusan = jurusan.id
      LEFT JOIN siswa ON siswa.id_kelas = kelas_jurusan.id
      GROUP BY kelas_jurusan.id, jurusan.id
      ORDER BY kelas_jurusan.updated_at DESC`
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
