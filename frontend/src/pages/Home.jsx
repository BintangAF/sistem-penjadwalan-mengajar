import { useEffect, useState } from "react";
import { api } from "../lib/api";

function formatTime(time) {
  return typeof time === "string" ? time.slice(0, 5) : "-";
}

function Home({ user, onLogout }) {
  const [schedule, setSchedule] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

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

  const roleLabel = user.role === "guru" ? "Guru" : "Siswa";

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Beranda">
          {/* <span className="brand-mark">R</span> */}
          <span>Sistem Penjadwalan Mengajar</span>
        </a>
        <div className="topbar-account">
          <span className="avatar">{user.username?.charAt(0).toUpperCase()}</span>
          <div className="account-copy">
            <strong>{user.username}</strong>
            <span>{roleLabel}</span>
          </div>
          <button className="button button-quiet" onClick={onLogout} type="button">
            Keluar
          </button>
        </div>
      </header>

      <section className="page-content">
        {/* <div className="welcome-panel">
          <div>
            <p className="eyebrow">JADWAL PELAJARAN</p>
            <h1>Selamat datang, {user.username}!</h1>
            <p>Berikut jadwal kegiatan belajar mengajar kamu.</p>
          </div>
          <div className="welcome-icon" aria-hidden="true">⌁</div>
        </div> */}

        <section className="schedule-section" aria-labelledby="schedule-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">AGENDA MINGGUAN</p>
              <h2 id="schedule-title">Jadwal {roleLabel}</h2>
            </div>
            <span className="schedule-count">{schedule.length} jadwal</span>
          </div>

          {loading && <div className="notice">Memuat jadwal...</div>}
          {error && <div className="notice notice-error" role="alert">{error}</div>}
          {!loading && !error && schedule.length === 0 && (
            <div className="empty-state">
              <span className="empty-icon" aria-hidden="true">□</span>
              <h3>Belum ada jadwal</h3>
              <p>Jadwal yang ditugaskan akan muncul di halaman ini.</p>
            </div>
          )}
          {!loading && !error && schedule.length > 0 && (
            <div className="schedule-list">
              {schedule.map((item) => (
                <article className="schedule-card" key={item.id}>
                  <div className="schedule-day">
                    <span>{item.hari}</span>
                    <strong>{formatTime(item.waktu_mulai)}</strong>
                  </div>
                  <div className="schedule-details">
                    <h3>{item.nama_mapel || "Mata pelajaran"}</h3>
                    <p>
                      {user.role === "siswa"
                        ? `Pengajar: ${item.nama_guru || "-"}`
                        : `Kelas: ${item.nama_kelas || "-"}`}
                    </p>
                  </div>
                  <div className="schedule-meta">
                    <span>{formatTime(item.waktu_mulai)} – {formatTime(item.waktu_selesai)}</span>
                    <span>{item.nama_ruangan || "Ruang belum ditentukan"}</span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
      <footer className="page-footer">Sistem Penjadwalan Mengajar</footer>
    </main>
  );
}

export default Home;
