const db = require("../config/db");

const GuruModel = {
  getAll: async () => {
    const [results] = await db.query(
      `SELECT guru.*,
      akun.username, akun.email 
      FROM guru
      JOIN akun ON guru.id_akun = akun.id`
    );
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM guru WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (id_akun) => {
    const [result] = await db.query(
      "INSERT INTO guru (id_akun) VALUES (?)",
      id_akun,
    );
    return result;
  },

  update: async (id, id_akun) => {
    const [result] = await db.query(
      "UPDATE guru SET id_akun = ? WHERE id = ?",
      [id_akun, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM guru WHERE id = ?", id);
    return result;
  },
};

module.exports = GuruModel;
