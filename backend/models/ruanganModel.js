const db = require("../config/db");

const RuanganModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM ruangan ORDER BY updated_at DESC");
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM ruangan WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (nama_ruangan, lantai) => {
    const [result] = await db.query(
      "INSERT INTO ruangan (nama_ruangan, lantai, updated_at) VALUES (?, ?, NOW())",
      [nama_ruangan, lantai],
    );
    return result;
  },

  update: async (id, nama_ruangan, lantai) => {
    const [result] = await db.query(
      "UPDATE ruangan SET nama_ruangan = ?, lantai = ?, updated_at = NOW() WHERE id = ?",
      [nama_ruangan, lantai, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM ruangan WHERE id = ?", id);
    return result;
  },
};

module.exports = RuanganModel;
