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
              mapel.nama_mapel, ruangan.nama_ruangan, lab_jurusan.nama_lab,
              guru_akun.username AS nama_guru,
              CONCAT(kelas.tingkat_kelas, ' ', kelas.nomor,
                     IF(jurusan.singkatan IS NULL, '', CONCAT(' ', jurusan.singkatan))) AS nama_kelas
       FROM ${owner.table} AS profil
       INNER JOIN jadwal_pelajaran ON ${owner.scheduleJoin}
       LEFT JOIN mapel ON mapel.id = jadwal_pelajaran.id_mapel
       LEFT JOIN ruangan ON ruangan.id = jadwal_pelajaran.id_ruangan
       LEFT JOIN lab_jurusan ON lab_jurusan.id_ruangan = ruangan.id
       LEFT JOIN guru ON guru.id = jadwal_pelajaran.id_guru
       LEFT JOIN akun AS guru_akun ON guru_akun.id = guru.id_akun
       LEFT JOIN kelas_jurusan AS kelas ON kelas.id = jadwal_pelajaran.id_kelas
       LEFT JOIN jurusan ON jurusan.id = kelas.id_jurusan
       WHERE profil.id_akun = ?
       ORDER BY FIELD(jadwal_pelajaran.hari, 'Senin', 'Selasa', 'Rabu',
                      'Kamis', 'Jumat'),
                jadwal_pelajaran.waktu_mulai`,
      [idAkun],
    );
    return rows;
  },

  getAll: async () => {
    const [results] = await db.query(
      `SELECT jp.*,
      r.nama_ruangan, 
      lab.nama_lab,      
      ac.username AS nama_guru,
      CONCAT_WS(' ', k.tingkat_kelas, j.singkatan, k.nomor) AS kelas,
      m.nama_mapel
      FROM jadwal_pelajaran jp
      LEFT JOIN ruangan r ON jp.id_ruangan = r.id
      LEFT JOIN lab_jurusan lab ON r.id = lab.id_ruangan
      LEFT JOIN guru g ON jp.id_guru = g.id
      LEFT JOIN akun ac ON g.id_akun = ac.id
      LEFT JOIN kelas_jurusan k ON jp.id_kelas = k.id
      LEFT JOIN jurusan j ON k.id_jurusan = j.id
      LEFT JOIN mapel m ON jp.id_mapel = m.id
      ORDER BY jp.updated_at DESC`,
    );
    return results;
  },

  getById: async (id) => {
    const [rows] = await db.query(
      "SELECT * FROM jadwal_pelajaran WHERE id = ?",
      id,
    );
    return rows[0]; // Mengembalikan objek user atau undefined jika tidak ada
  },

  findConflicts: async (schedule, excludeId = null) => {
    const excludeCurrentSchedule = excludeId === null ? "" : "AND id <> ?";
    const params = [
      schedule.hari,
      schedule.waktu_selesai,
      schedule.waktu_mulai,
      schedule.id_ruangan,
      schedule.id_guru,
      schedule.id_kelas,
    ];

    if (excludeId !== null) params.push(excludeId);

    const [rows] = await db.query(
      `SELECT id, id_ruangan, id_guru, id_kelas
       FROM jadwal_pelajaran
       WHERE LOWER(TRIM(hari)) = LOWER(TRIM(?))
         AND waktu_mulai < ?
         AND waktu_selesai > ?
         AND (
           id_ruangan = ?
           OR id_guru = ?
           OR id_kelas = ?
         )
         ${excludeCurrentSchedule}`,
      params,
    );
    return rows;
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
      "INSERT INTO jadwal_pelajaran (id_ruangan, id_guru, id_mapel, id_kelas, hari, waktu_mulai, waktu_selesai, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, NOW())",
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
      "UPDATE jadwal_pelajaran SET id_ruangan=?, id_guru=?, id_mapel=?, id_kelas=?, hari=?, waktu_mulai=?, waktu_selesai=?, updated_at=NOW() WHERE id = ?",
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
