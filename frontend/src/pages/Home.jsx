import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const days = ["Semua", "Senin", "Selasa", "Rabu", "Kamis", "Jumat"];

function formatTime(time) {
  return typeof time === "string" ? time.slice(0, 5) : "-";
}

function Home({ user, onLogout }) {
  const [schedule, setSchedule] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [studentClass, setStudentClass] = useState(null);
  const [classError, setClassError] = useState("");
  const [classLoading, setClassLoading] = useState(
    user.role === "siswa" && Boolean(user.classId),
  );
  const [selectedDay, setSelectedDay] = useState("Semua");

  useEffect(() => {
    let active = true;

    api
      .get(`/jadwal/${user.role}/${user.id}`)
      .then(({ data }) => {
        if (active) setSchedule(data.data);
      })
      .catch(() => {
        if (active) setError("Jadwal belum dapat dimuat. Coba muat ulang halaman.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user.id, user.role]);

  useEffect(() => {
    if (user.role !== "siswa" || !user.classId) {
      setStudentClass(null);
      setClassError("");
      setClassLoading(false);
      return;
    }

    let active = true;
    setStudentClass(null);
    setClassError("");
    setClassLoading(true);

    api
      .get("/kelas")
      .then(({ data }) => {
        const foundClass = data.data.find(
          (item) => String(item.id) === String(user.classId),
        );
        if (active) {
          if (foundClass) {
            setStudentClass(foundClass);
          } else {
            setClassError("Data kelas siswa tidak ditemukan.");
          }
        }
      })
      .catch(() => {
        if (active) setClassError("Informasi kelas tidak dapat dimuat.");
      })
      .finally(() => {
        if (active) setClassLoading(false);
      });

    return () => {
      active = false;
    };
  }, [user.classId, user.role]);

  const roleLabel = user.role === "guru" ? "Guru" : "Siswa";
  const studentClassName = studentClass
    ? [studentClass.tingkat_kelas, studentClass.singkatan, studentClass.nomor]
      .filter((part) => part !== null && part !== undefined && String(part).trim() !== "")
      .join(" ")
    : null;
  const visibleSchedule = selectedDay === "Semua"
    ? schedule
    : schedule.filter(
      (item) => typeof item.hari === "string" &&
        item.hari.trim().toLowerCase() === selectedDay.toLowerCase(),
    );

  return (
    <main className="d-flex min-vh-100 flex-column bg-light">
      <header className="border-bottom bg-white">
        <div className="container d-flex align-items-center justify-content-between py-3">
          <Link className="navbar-brand fw-semibold text-success" to="/" aria-label="Beranda">
            Sistem Penjadwalan Mengajar
          </Link>
          <div className="d-flex align-items-center gap-3">
            <span className="d-flex align-items-center justify-content-center rounded-circle bg-success-subtle p-2 fw-bold text-success">
              {user.username?.charAt(0).toUpperCase()}
            </span>
            <div className="d-none d-sm-flex flex-column">
              <strong>{user.username}</strong>
              <span className="small text-muted">{roleLabel}</span>
            </div>
            <button className="btn btn-outline-secondary btn-sm" onClick={onLogout} type="button">
              Keluar
            </button>
          </div>
        </div>
      </header>

      <section className="container flex-grow-1 py-5">
        {/* {user.role === "siswa" && (
          <div className="card border-0 shadow-sm mb-4">
            <div className="card-body d-flex align-items-center gap-3">
              <span className="badge rounded-pill text-bg-success">Kelas</span>
              <div>
                <h2 className="h6 mb-1 text-muted">Kelas siswa</h2>
                <p className="h4 mb-0">
                  {classLoading
                    ? "Memuat kelas..."
                    : studentClassName || (user.classId ? "Tidak tersedia" : "Belum ditentukan")}
                </p>
                {classError && <p className="small text-danger mb-0">{classError}</p>}
              </div>
            </div>
          </div>
        )} */}

        <section aria-labelledby="schedule-title">
          <div className="d-flex flex-column flex-sm-row align-items-sm-end justify-content-between gap-3 mb-3">
            <div>
              <p className="mb-2 small fw-semibold text-uppercase text-muted">Agenda mingguan</p>
              <h1 className="h2 mb-0 fw-bold" id="schedule-title">
                Jadwal {roleLabel}
                {user.role == "siswa"
                  ? classLoading
                    ? "Memuat kelas..."
                    : " " + studentClassName || (user.classId ? "Tidak tersedia" : "Belum ditentukan")
                  : ""
                }
              </h1>
            </div>
            <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
              {visibleSchedule.length} jadwal
            </span>
          </div>

          <div className="mb-4">
            <p className="small text-muted mb-2">Pilih hari</p>
            <div className="d-flex flex-wrap gap-2" role="group" aria-label="Filter jadwal berdasarkan hari">
              {days.map((day) => (
                <button
                  aria-pressed={selectedDay === day}
                  className={`btn btn-sm ${selectedDay === day ? "btn-success" : "btn-outline-success"}`}
                  key={day}
                  onClick={() => setSelectedDay(day)}
                  type="button"
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {loading && <div className="alert alert-secondary" role="status">Memuat jadwal...</div>}
          {error && <div className="alert alert-danger" role="alert">{error}</div>}
          {!loading && !error && visibleSchedule.length === 0 && (
            <div className="alert alert-light border py-5 text-center">
              <h2 className="h5">
                {schedule.length === 0 ? "Belum ada jadwal" : `Tidak ada jadwal hari ${selectedDay}`}
              </h2>
              <p className="mb-0 text-muted">
                {schedule.length === 0
                  ? "Jadwal yang ditugaskan akan muncul di halaman ini."
                  : "Pilih hari lain atau Semua untuk melihat jadwal lainnya."}
              </p>
            </div>
          )}
          {!loading && !error && visibleSchedule.length > 0 && (
            <div className="d-grid gap-3">
              {visibleSchedule.map((item) => (
                <article className="card border-0 shadow-sm" key={item.id}>
                  <div className="card-body row align-items-center g-3">
                    <div className="col-12 col-md-3 col-lg-2">
                      <span className="d-block text-muted">{item.hari}</span>
                      <strong className="text-success">{formatTime(item.waktu_mulai)} - {formatTime(item.waktu_selesai)}</strong>
                    </div>
                    <div className="col-12 col-md-5 col-lg-6">
                      <h2 className="h5 mb-1">{item.nama_mapel || "Mata pelajaran"}</h2>
                      <p className="mb-0 text-muted">
                        {user.role === "siswa"
                          ? `Pengajar: ${item.nama_guru || "-"}`
                          : `Kelas: ${item.nama_kelas || "-"}`}
                      </p>
                    </div>
                    <div className="col-12 col-md-4 text-md-end text-muted">
                      <span className="d-block">
                        {formatTime(item.waktu_mulai)} – {formatTime(item.waktu_selesai)}
                      </span>
                      <span>{item.nama_ruangan || "Ruang belum ditentukan"} {item.nama_lab ? `(${item.nama_lab})` : ""}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
      <footer className="border-top bg-white py-3 text-center small text-muted">
        Sistem Penjadwalan Mengajar
      </footer>
    </main>
  );
}

export default Home;
