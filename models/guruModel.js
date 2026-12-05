const db = require("../config/db");

const GuruModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM guru");
    return results;
  },

  create: async (id_akun) => {
    const [result] = await db.query(
      "INSERT INTO guru (id_akun) VALUES (?)",
      id_akun,
    );
    return result;
  },
};

module.exports = GuruModel;
