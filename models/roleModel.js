const db = require("../config/db");

const RoleModel = {
  getAll: async () => {
    const [results] = await db.query("SELECT * FROM role");
    return results;
  },

  create: async (nama_role) => {
    const [result] = await db.query(
      "INSERT INTO role (nama_role) VALUES (?)",
      nama_role,
    );
    return result;
  },
};

module.exports = RoleModel;
