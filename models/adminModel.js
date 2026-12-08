const db = require("../config/db");

const AdminModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM admin");
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM admin WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (id_akun) => {
    const [result] = await db.query("INSERT INTO admin (id_akun) VALUES (?)", [
      id_akun,
    ]);
    return result;
  },

  update: async (id, id_akun) => {
    const [result] = await db.query(
      "UPDATE admin SET id_akun = ? WHERE id = ?",
      [id_akun, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM admin WHERE id = ?", id);
    return result;
  },
};

module.exports = AdminModel;
