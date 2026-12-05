const db = require("../config/db");

const JurusanModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM jurusan");
    return results;
  },

  create: async (nama_jurusan, singkatan, tahun_dibuka) => {
    const [result] = await db.query(
      "INSERT INTO jurusan (nama_jurusan, singkatan, tahun_dibuka) VALUES (?, ?, ?)",
      [nama_jurusan, singkatan, tahun_dibuka],
    );
    return result;
  },
};

module.exports = JurusanModel;
