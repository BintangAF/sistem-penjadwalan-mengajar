const db = require("../config/db");

const LabJurusanModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM lab_jurusan");
    return results;
  },

  create: async (id_ruangan, id_jurusan, nama_lab) => {
    const [result] = await db.query(
      "INSERT INTO lab_jurusan (id_ruangan, id_jurusan, nama_lab) VALUES (?, ?, ?)",
      [id_ruangan, id_jurusan, nama_lab],
    );
    return result;
  },
};

module.exports = LabJurusanModel;
