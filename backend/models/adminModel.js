const db = require("../config/db");

const AdminModel = {
  getAll: async () => {
    const [results] = await db.query(
      `SELECT admin.*, akun.username, akun.email FROM admin LEFT JOIN akun ON admin.id_akun = akun.id`
    );
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM admin WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (id_akun) => {
    const [result] = await db.query("INSERT INTO admin (id_akun, updated_at) VALUES (?, NOW())", [
      id_akun,
    ]);
    return result;
  },

  update: async (id, id_akun) => {
    const [result] = await db.query(
      "UPDATE admin SET id_akun = ?, updated_at=NOW() WHERE id = ?",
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
