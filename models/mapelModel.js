const db = require("../config/db");

const MapelModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM mapel");
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM mapel WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (nama_mapel) => {
    const [result] = await db.query(
      "INSERT INTO mapel (nama_mapel) VALUES (?)",
      nama_mapel,
    );
    return result;
  },

  update: async (id, nama_mapel) => {
    const [result] = await db.query(
      "UPDATE mapel SET nama_mapel = ? WHERE id = ?",
      [nama_mapel, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM mapel WHERE id = ?", id);
    return result;
  },
};

module.exports = MapelModel;
