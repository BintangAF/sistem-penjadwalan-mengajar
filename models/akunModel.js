const db = require("../config/db");

const AkunModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM akun");
    return results;
  },

  create: async (username, email, password, id_role) => {
    const [result] = await db.query(
      "INSERT INTO akun (username, email, password, id_role) VALUES (?, ?, ?, ?)",
      [username, email, password, id_role],
    );
    return result;
  },
};

module.exports = AkunModel;
