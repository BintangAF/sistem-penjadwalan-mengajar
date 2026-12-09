const db = require("../config/db");

const AkunModel = {
  findForLogin: async (identifier) => {
    const [rows] = await db.query(
      `SELECT akun.id, akun.username, akun.email, akun.password,
              role.nama_role, siswa.id AS id_siswa, siswa.id_kelas,
              guru.id AS id_guru, admin.id AS id_admin
       FROM akun
       INNER JOIN role ON role.id = akun.id_role
       LEFT JOIN siswa ON siswa.id_akun = akun.id
       LEFT JOIN guru ON guru.id_akun = akun.id
       LEFT JOIN admin ON admin.id_akun = akun.id
       WHERE akun.username = ? OR akun.email = ?
       LIMIT 1`,
      [identifier, identifier],
    );
    return rows[0];
  },

  // checkUserRole: async (id, role) => {
  //   const [rows] = await db.query(
  //     ``
  //   )
  // }

  getAll: async () => {
    const [results] = await db.query(
      `SELECT akun.id, akun.username, akun.email, akun.id_role, role.nama_role
       FROM akun
       LEFT JOIN role ON role.id = akun.id_role
       ORDER BY akun.id DESC`,
    );
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query(
      "SELECT id, username, email, id_role FROM akun WHERE id = ?",
      id,
    );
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
    if (password) {
      const [result] = await db.query(
        "UPDATE akun SET username = ?, email = ?, password = ?, id_role = ? WHERE id = ?",
        [username, email, password, id_role, id],
      );
      return result;
    }

    const [result] = await db.query(
      "UPDATE akun SET username = ?, email = ?, id_role = ? WHERE id = ?",
      [username, email, id_role, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM akun WHERE id = ?", id);
    return result;
  },
};

module.exports = AkunModel;
