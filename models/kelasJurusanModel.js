const db = require("../config/db");

const KelasJurusanModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM kelas_jurusan");
    return results;
  },

  create: async (tingkat_kelas, nomor, id_jurusan) => {
    const [result] = await db.query(
      "INSERT INTO kelas_jurusan (tingkat_kelas, nomor, id_jurusan) VALUES (?, ?, ?)",
      [tingkat_kelas, nomor, id_jurusan],
    );
    return result;
  },
};

module.exports = KelasJurusanModel;
