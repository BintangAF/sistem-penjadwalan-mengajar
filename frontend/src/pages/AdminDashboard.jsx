import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { api } from "../lib/api";

const resources = [
  { key: "siswa", label: "Siswa", endpoint: "/siswa", icon: "S" },
  { key: "guru", label: "Guru", endpoint: "/guru", icon: "G" },
  { key: "jadwal", label: "Jadwal aktif", endpoint: "/jadwal", icon: "J" },
  { key: "admin", label: "Admin", endpoint: "/admin", icon: "A" },
  { key: "mapel", label: "Mata pelajaran", endpoint: "/mapel", icon: "M" },
  { key: "ruangan", label: "Ruangan", endpoint: "/ruangan", icon: "R" },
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
    <main className="d-flex min-vh-100 flex-column bg-light">
      <header className="border-bottom bg-white">
        <nav className="navbar navbar-expand-lg">
          <div className="container">
            {/* <Link className="navbar-brand fw-semibold text-success" to="/admin">
              Sistem Penjadwalan Mengajar
            </Link> */}
            <button
              aria-controls="admin-navbar"
              aria-expanded="false"
              aria-label="Buka navigasi"
              className="navbar-toggler"
              data-bs-target="#admin-navbar"
              data-bs-toggle="collapse"
              type="button"
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="admin-navbar">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} end to="/admin">
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} end to="/admin/admin">
                    Admin
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/akun">
                    Akun
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/guru">
                    Guru
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/kelas">
                    Kelas
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/jadwal">
                    Jadwal
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/lab">
                    Lab
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/mapel">
                    Mata pelajaran
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/jurusan">
                    Jurusan
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/ruangan">
                    Ruangan
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/role">
                    Role
                  </NavLink>
                </li>
                <li className="nav-item">
                  <NavLink className={({ isActive }) => `nav-link${isActive ? " active fw-semibold" : ""}`} to="/admin/siswa">
                    Siswa
                  </NavLink>
                </li>
              </ul>
              <div className="d-flex align-items-center gap-3 py-2 py-lg-0">
                <span className="d-flex align-items-center justify-content-center rounded-circle bg-success-subtle p-2 fw-bold text-success">
                  {user.username?.charAt(0).toUpperCase()}
                </span>
                <div className="d-none d-sm-flex flex-column">
                  <strong>{user.username}</strong>
                  <span className="small text-muted">Administrator</span>
                </div>
                <button className="btn btn-outline-secondary btn-sm" onClick={onLogout} type="button">
                  Keluar
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <section className="container flex-grow-1 py-5">
        <div className="mb-5">
          <p className="mb-2 small fw-semibold text-uppercase text-success">Panel administrator</p>
          <h1 className="display-5 fw-bold">Dashboard</h1>
          <p className="text-muted">Selamat datang, {user.username}. Pantau ringkasan data sekolah di sini.</p>
        </div>

        <section aria-labelledby="stats-title">
          <div className="mb-3">
            <div>
              <p className="mb-2 small fw-semibold text-uppercase text-muted">Ringkasan</p>
              <h2 className="h3 mb-0 fw-bold" id="stats-title">Data sekolah</h2>
            </div>
          </div>
          {error && <div className="alert alert-danger" role="alert">{error}</div>}
          <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-3">
            {resources.map((resource) => (
              <div className="col" key={resource.key}>
                <article className="card h-100 border-0 shadow-sm">
                  <div className="card-body d-flex flex-column">
                    <span className="badge align-self-start rounded-circle bg-success-subtle p-3 text-success mb-3">
                      {resource.icon}
                    </span>
                    <span className="text-muted">{resource.label}</span>
                    <strong className="display-6 fw-bold">{loading ? "—" : counts[resource.key] ?? 0}</strong>
                    <span className="small text-muted">Data terdaftar</span>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </section>
        <div className="alert alert-info d-flex align-items-start gap-3 mt-4 mb-0" role="note">
          <span className="badge rounded-pill text-bg-info" aria-hidden="true">i</span>
          <p className="mb-0">
            Data ringkasan diambil langsung dari sistem penjadwalan. Gunakan navigasi
            di bagian atas untuk mengelola akun, mata pelajaran, dan ruangan.
          </p>
        </div>
      </section>
      <footer className="border-top bg-white py-3 text-center small text-muted">
        Sistem Penjadwalan Mengajar
      </footer>
    </main>
  );
}

export default AdminDashboard;
