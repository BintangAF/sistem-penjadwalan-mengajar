const db = require("../config/db");

const SiswaModel = {
  getAll: async () => {
    const [results] = await db.query(
      `SELECT 
        siswa.*, akun.username, akun.email,
        CONCAT_WS(' ', kelas_jurusan.tingkat_kelas, jurusan.singkatan, kelas_jurusan.nomor) AS kelas,
        kelas_jurusan.id_jurusan        
      FROM siswa
      LEFT JOIN akun ON akun.id = siswa.id_akun
      LEFT JOIN kelas_jurusan ON kelas_jurusan.id = siswa.id_kelas
      LEFT JOIN jurusan ON jurusan.id = kelas_jurusan.id_jurusan
      ORDER BY siswa.id DESC`,
    );
    return results;  
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM siswa WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (id_akun, id_kelas) => {
    const [result] = await db.query(
      "INSERT INTO siswa (id_akun, id_kelas) VALUES (?, ?)",
      [id_akun, id_kelas],
    );
    return result;
  },

  update: async (id, id_akun, id_kelas) => {
    const [result] = await db.query(
      "UPDATE siswa SET id_akun = ?, id_kelas = ? WHERE id = ?",
      [id_akun, id_kelas, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM siswa WHERE id = ?", id);
    return result;
  },
};

module.exports = SiswaModel;
