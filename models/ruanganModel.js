const db = require("../config/db");

const RuanganModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM ruangan");
    return results;
  },

  create: async (nama_ruangan, lantai) => {
    const [result] = await db.query(
      "INSERT INTO ruangan (nama_ruangan, lantai) VALUES (?, ?)",
      [nama_ruangan, lantai],
    );
    return result;
  },
};

module.exports = RuanganModel;
