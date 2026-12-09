import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const resources = [
  { key: "siswa", label: "Siswa", endpoint: "/siswa", icon: "S" },
  { key: "guru", label: "Guru", endpoint: "/guru", icon: "G" },
  { key: "jadwal", label: "Jadwal aktif", endpoint: "/jadwal", icon: "J" },
  { key: "admin", label: "Admin", endpoint: "/admin", icon: "A" },
];

function AdminDashboard({ user, onLogout }) {
  const [counts, setCounts] = useState({});
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    Promise.all(resources.map(({ key, endpoint }) =>
      api.get(endpoint).then(({ data }) => [key, data.data.length]),
    ))
      .then((results) => {
        if (active) setCounts(Object.fromEntries(results));
      })
      .catch(() => {
        if (active) setError("Ringkasan belum dapat dimuat. Coba muat ulang halaman.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/admin" aria-label="Dashboard admin">
          {/* <span className="brand-mark">R</span>
          <span>Sistem Penjadwalan Mengajar</span> */}
        </a>
        <div className="topbar-account">
          <span className="avatar">{user.username?.charAt(0).toUpperCase()}</span>
          <div className="account-copy">
            <strong>{user.username}</strong>
            <span>Administrator</span>
          </div>
          <button className="button button-quiet" onClick={onLogout} type="button">
            Keluar
          </button>
        </div>
      </header>

      <section className="page-content">
        <div className="admin-welcome">
          <p className="eyebrow">PANEL ADMINISTRATOR</p>
          <h1>Dashboard</h1>
          <p>Selamat datang, {user.username}. Pantau ringkasan data sekolah di sini.</p>
        </div>

        <section className="stats-section" aria-labelledby="stats-title">
          <div className="section-heading">
            <div>
              <p className="eyebrow">RINGKASAN</p>
              <h2 id="stats-title">Data sekolah</h2>
            </div>
            <Link className="button button-primary admin-manage-link" to="/admin/akun">
              Kelola akun <span aria-hidden="true">→</span>
            </Link>
          </div>
          {error && <div className="notice notice-error" role="alert">{error}</div>}
          <div className="stats-grid">
            {resources.map((resource) => (
              <article className="stat-card" key={resource.key}>
                <span className="stat-icon">{resource.icon}</span>
                <span className="stat-label">{resource.label}</span>
                <strong>{loading ? "—" : counts[resource.key] ?? 0}</strong>
                <span className="stat-caption">Data terdaftar</span>
              </article>
            ))}
          </div>
        </section>
        <div className="admin-note">
          <span className="note-icon" aria-hidden="true">i</span>
          <p>
            Data ringkasan diambil langsung dari sistem penjadwalan. Gunakan
            menu Kelola akun sebagai contoh pengelolaan data dari dashboard.
          </p>
        </div>
      </section>
      <footer className="page-footer">Sistem Penjadwalan Mengajar</footer>
    </main>
  );
}

export default AdminDashboard;
