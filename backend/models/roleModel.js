const db = require("../config/db");

const RoleModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM role");
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM role WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (nama_role) => {
    const [result] = await db.query(
      "INSERT INTO role (nama_role) VALUES (?)",
      nama_role,
    );
    return result;
  },

  update: async (id, nama_role) => {
    const [result] = await db.query(
      "UPDATE role SET nama_role = ? WHERE id = ?",
      [nama_role, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM role WHERE id = ?", id);
    return result;
  },
};

module.exports = RoleModel;
