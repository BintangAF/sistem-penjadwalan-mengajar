const db = require("../config/db");

const SiswaModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM siswa");
    return results;
  },

  create: async (id_akun, id_kelas) => {
    const [result] = await db.query(
      "INSERT INTO siswa (id_akun, id_kelas) VALUES (?, ?)",
      [id_akun, id_kelas],
    );
    return result;
  },
};

module.exports = SiswaModel;
