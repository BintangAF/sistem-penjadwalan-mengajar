const db = require("../config/db");

const JadwalPelajaranModel = {
  getForAccount: async (idAkun, role) => {
    const owner = {
      siswa: {
        table: "siswa",
        scheduleJoin: "jadwal_pelajaran.id_kelas = profil.id_kelas",
      },
      guru: {
        table: "guru",
        scheduleJoin: "jadwal_pelajaran.id_guru = profil.id",
      },
    }[role];

    if (!owner) {
      throw new Error("Peran tidak didukung untuk jadwal");
    }

    const [rows] = await db.query(
      `SELECT jadwal_pelajaran.id, jadwal_pelajaran.hari,
              jadwal_pelajaran.waktu_mulai, jadwal_pelajaran.waktu_selesai,
              mapel.nama_mapel, ruangan.nama_ruangan,
              guru_akun.username AS nama_guru,
              CONCAT(kelas.tingkat_kelas, ' ', kelas.nomor,
                     IF(jurusan.singkatan IS NULL, '', CONCAT(' ', jurusan.singkatan))) AS nama_kelas
       FROM ${owner.table} AS profil
       INNER JOIN jadwal_pelajaran ON ${owner.scheduleJoin}
       LEFT JOIN mapel ON mapel.id = jadwal_pelajaran.id_mapel
       LEFT JOIN ruangan ON ruangan.id = jadwal_pelajaran.id_ruangan
       LEFT JOIN guru ON guru.id = jadwal_pelajaran.id_guru
       LEFT JOIN akun AS guru_akun ON guru_akun.id = guru.id_akun
       LEFT JOIN kelas_jurusan AS kelas ON kelas.id = jadwal_pelajaran.id_kelas
       LEFT JOIN jurusan ON jurusan.id = kelas.id_jurusan
       WHERE profil.id_akun = ?
       ORDER BY FIELD(jadwal_pelajaran.hari, 'Senin', 'Selasa', 'Rabu',
                      'Kamis', 'Jumat', 'Sabtu', 'Minggu'),
                jadwal_pelajaran.waktu_mulai`,
      [idAkun],
    );
    return rows;
  },

  getAll: async () => {
    const [results] = await db.query("SELECT * FROM jadwal_pelajaran");
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM jadwal_pelajaran WHERE id = ?",
      id,
    );
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  create: async (
    id_ruangan,
    id_guru,
    id_mapel,
    id_kelas,
    hari,
    waktu_mulai,
    waktu_selesai,
  ) => {
    const [result] = await db.query(
      "INSERT INTO jadwal_pelajaran (id_ruangan, id_guru, id_mapel, id_kelas, hari, waktu_mulai, waktu_selesai) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [
        id_ruangan,
        id_guru,
        id_mapel,
        id_kelas,
        hari,
        waktu_mulai,
        waktu_selesai,
      ],
    );
    return result;
  },

  update: async (
    id,
    id_ruangan,
    id_guru,
    id_mapel,
    id_kelas,
    hari,
    waktu_mulai,
    waktu_selesai,
  ) => {
    const [result] = await db.query(
      "UPDATE jadwal_pelajaran SET id_ruangan=?, id_guru=?, id_mapel=?, id_kelas=?, hari=?, waktu_mulai=?, waktu_selesai=? WHERE id = ?",
      [
        id_ruangan,
        id_guru,
        id_mapel,
        id_kelas,
        hari,
        waktu_mulai,
        waktu_selesai,
        id,
      ],
    );
    return result;
  },

  delete: async (id) => {
    const [result] = await db.query(
      "DELETE FROM jadwal_pelajaran WHERE id = ?",
      id,
    );
    return result;
  },
};

module.exports = JadwalPelajaranModel;
