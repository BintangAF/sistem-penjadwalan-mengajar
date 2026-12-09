const JadwalPelajaranModel = require("../models/jadwalPelajaranModel");

const hariValid = new Set(["senin", "selasa", "rabu", "kamis", "jumat", "sabtu", "minggu"]);
const resourceFields = [
  ["id_ruangan", "ruangan"],
  ["id_guru", "guru"],
  ["id_kelas", "kelas"],
];

function timeToSeconds(value) {
  if (typeof value !== "string") return null;
  const match = /^([01]\d|2[0-3]):([0-5]\d)(?::([0-5]\d))?$/.exec(value);
  if (!match) return null;
  return Number(match[1]) * 3600 + Number(match[2]) * 60 + Number(match[3] || 0);
}

function validateSchedule(body) {
  if (!body || typeof body !== "object") {
    return { error: "Data jadwal tidak valid." };
  }

  const hari = typeof body.hari === "string" ? body.hari.trim().toLowerCase() : "";
  const waktuMulai = timeToSeconds(body.waktu_mulai);
  const waktuSelesai = timeToSeconds(body.waktu_selesai);
  const resourceIds = Object.fromEntries(
    resourceFields.map(([field]) => [field, Number(body[field])]),
  );
  const idMapel = Number(body.id_mapel);

  if (
    !hariValid.has(hari) ||
    resourceFields.some(([field]) => !Number.isInteger(resourceIds[field]) || resourceIds[field] <= 0) ||
    !Number.isInteger(idMapel) ||
    idMapel <= 0 ||
    waktuMulai === null ||
    waktuSelesai === null
  ) {
    return {
      error: "Hari, waktu, ruangan, guru, kelas, dan mata pelajaran harus diisi dengan benar.",
    };
  }

  if (waktuMulai >= waktuSelesai) {
    return { error: "Waktu selesai harus setelah waktu mulai." };
  }

  return {
    schedule: {
      ...resourceIds,
      id_mapel: idMapel,
      hari,
      waktu_mulai: body.waktu_mulai,
      waktu_selesai: body.waktu_selesai,
    },
  };
}

async function getConflictMessage(schedule, excludeId = null) {
  const conflicts = await JadwalPelajaranModel.findConflicts(schedule, excludeId);
  if (conflicts.length === 0) return null;

  const conflictingResources = resourceFields
    .filter(([field]) =>
      conflicts.some((conflict) => String(conflict[field]) === String(schedule[field])),
    )
    .map(([, label]) => label);

  return `Jadwal bertabrakan pada hari dan waktu yang dipilih dengan jadwal lain untuk ${conflictingResources.join(", ")}.`;
}

const getJadwalAkun = async (req, res) => {
  const { role, idAkun } = req.params;

  if (!["siswa", "guru"].includes(role) || !/^\d+$/.test(idAkun)) {
    return res.status(400).json({
      status: "error",
      message: "Akun atau peran tidak valid",
    });
  }

  try {
    const jadwal = await JadwalPelajaranModel.getForAccount(idAkun, role);
    res.status(200).json({
      status: "success",
      data: jadwal,
    });
  } catch (error) {
    console.error("Gagal mengambil jadwal akun:", error);
    res.status(500).json({
      status: "error",
      message: "Jadwal tidak dapat dimuat saat ini",
    });
  }
};

const getAllJadwal = async (req, res) => {
  try {
    const jadwal = await JadwalPelajaranModel.getAll();
    res.status(200).json({
      status: "success",
      data: jadwal,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const getJadwal = async (req, res) => {
  try {
    const { id } = req.params;
    const akun = await JadwalPelajaranModel.getById(id);

    if (akun) {
      res.status(200).json({
        status: "success",
        data: akun,
      });
    } else {
      res.status(404).json({
        status: "failed",
        message: "Jadwal tidak ditemukan",
      });
    }
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const createJadwal = async (req, res) => {
  try {
    const validation = validateSchedule(req.body);
    if (validation.error) {
      return res.status(400).json({ status: "error", message: validation.error });
    }

    const { schedule } = validation;
    const conflictMessage = await getConflictMessage(schedule);
    if (conflictMessage) {
      return res.status(409).json({ status: "error", message: conflictMessage });
    }

    const result = await JadwalPelajaranModel.create(
      schedule.id_ruangan,
      schedule.id_guru,
      schedule.id_mapel,
      schedule.id_kelas,
      schedule.hari,
      schedule.waktu_mulai,
      schedule.waktu_selesai,
    );
    res.status(201).json({
      status: "success",
      message: "Jadwal berhasil ditambahkan",
      insertId: result.insertId,
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const updateJadwal = async (req, res) => {
  try {
    const { id } = req.params; // mengambil ID dari url

    // cek apakah id tersebut ada
    const exists = await JadwalPelajaranModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Jadwal tidak ditemukan",
      });
    }

    const validation = validateSchedule(req.body);
    if (validation.error) {
      return res.status(400).json({ status: "error", message: validation.error });
    }

    const { schedule } = validation;
    const conflictMessage = await getConflictMessage(schedule, id);
    if (conflictMessage) {
      return res.status(409).json({ status: "error", message: conflictMessage });
    }

    await JadwalPelajaranModel.update(
      id,
      schedule.id_ruangan,
      schedule.id_guru,
      schedule.id_mapel,
      schedule.id_kelas,
      schedule.hari,
      schedule.waktu_mulai,
      schedule.waktu_selesai,
    );
    res.status(200).json({
      status: "success",
      message: "Jadwal berhasil diupdate",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

const deleteJadwal = async (req, res) => {
  try {
    const { id } = req.params;

    const exists = await JadwalPelajaranModel.getById(id);
    if (!exists) {
      return res.status(404).json({
        status: "error",
        message: "Jadwal tidak ditemukan",
      });
    }

    await JadwalPelajaranModel.delete(id);
    res.status(200).json({
      status: "success",
      message: "Jadwal berhasil dihapus",
    });
  } catch (error) {
    res.status(500).json({
      status: "error",
      message: error.message,
    });
  }
};

module.exports = {
  getJadwalAkun,
  getAllJadwal,
  getJadwal,
  createJadwal,
  updateJadwal,
  deleteJadwal,
};
