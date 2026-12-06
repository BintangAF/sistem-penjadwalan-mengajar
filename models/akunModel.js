const db = require("../config/db");

const AkunModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM akun");
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM akun WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (username, email, password, id_role) => {
    const [result] = await db.query(
      "INSERT INTO akun (username, email, password, id_role) VALUES (?, ?, ?, ?)",
      [username, email, password, id_role],
    );
    return result;
  },

  update: async (id, username, email, password, id_role) => {
    const [result] = await db.query(
      "UPDATE akun SET username = ?, email = ?, password = ?, id_role = ? WHERE id = ?",
      [username, email, password, id_role, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM akun WHERE id = ?", id);
    return result;
  },
};

module.exports = AkunModel;
