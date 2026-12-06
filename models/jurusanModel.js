const db = require("../config/db");

const JurusanModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM jurusan");
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query("SELECT * FROM jurusan WHERE id = ?", id);
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (nama_jurusan, singkatan, tahun_dibuka) => {
    const [result] = await db.query(
      "INSERT INTO jurusan (nama_jurusan, singkatan, tahun_dibuka) VALUES (?, ?, ?)",
      [nama_jurusan, singkatan, tahun_dibuka],
    );
    return result;
  },

  update: async (id, nama_jurusan, singkatan, tahun_dibuka) => {
    const [result] = await db.query(
      "UPDATE jurusan SET nama_jurusan = ?, singkatan = ?, tahun_dibuka = ? WHERE id = ?",
      [nama_jurusan, singkatan, tahun_dibuka, id],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query("DELETE FROM jurusan WHERE id = ?", id);
    return result;
  },
};

module.exports = JurusanModel;
