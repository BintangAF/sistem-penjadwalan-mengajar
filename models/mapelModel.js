const db = require("../config/db");

const MapelModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM mapel");
    return results;
  },

  create: async (nama_mapel) => {
    const [result] = await db.query(
      "INSERT INTO mapel (nama_mapel) VALUES (?)",
      nama_mapel,
    );
    return result;
  },
};

module.exports = MapelModel;
