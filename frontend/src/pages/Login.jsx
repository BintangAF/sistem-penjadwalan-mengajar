import { useState } from "react";
import { api } from "../lib/api";

function Login({ onLogin }) {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const { data } = await api.post("/akun/login", { identifier, password });
      onLogin(data.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Tidak dapat terhubung ke server. Pastikan backend sedang berjalan.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="container-fluid min-vh-100 px-0 bg-white">
      <div className="row g-0 min-vh-100">
        <section className="col-lg-6 d-none d-lg-flex flex-column justify-content-between bg-success p-5 text-white">
          <div className="fs-5 fw-bold">Sistem Penjadwalan Mengajar</div>
          <div className="my-auto py-5">
            <p className="small fw-semibold text-uppercase text-white-50">Sistem penjadwalan mengajar</p>
            <h1 className="display-4 fw-bold">Semua jadwal, lebih teratur.</h1>
            <p className="lead">Masuk untuk melihat jadwal belajar dan mengajar kamu.</p>
          </div>
          <p className="mb-0 small text-white-50">Satu ruang untuk kegiatan belajar yang lebih baik.</p>
        </section>

        <section className="col-12 col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5">
          <div className="row w-100 justify-content-center">
            <form className="col-12 col-sm-10 col-md-8 col-lg-10 col-xl-8" onSubmit={handleSubmit}>
              <p className="mb-2 small fw-semibold text-uppercase text-success">Selamat datang kembali</p>
              <h2 className="h1 fw-bold">Masuk ke akun</h2>
              <p className="mb-4 text-muted">
                Gunakan akun siswa, guru, atau admin yang sudah terdaftar.
              </p>

              <div className="mb-3">
                <label className="form-label" htmlFor="identifier">Username atau email</label>
                <input
                  autoComplete="username"
                  className="form-control"
                  id="identifier"
                  onChange={(event) => setIdentifier(event.target.value)}
                  placeholder="Masukkan username atau email"
                  required
                  value={identifier}
                />
              </div>

              <div className="mb-3">
                <label className="form-label" htmlFor="password">Password</label>
                <input
                  autoComplete="current-password"
                  className="form-control"
                  id="password"
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Masukkan password"
                  required
                  type="password"
                  value={password}
                />
              </div>

              {error && <div className="alert alert-danger" role="alert">{error}</div>}
              <button className="btn btn-success w-100" disabled={submitting} type="submit">
                {submitting ? "Memeriksa akun..." : "Masuk"}
                {!submitting && <span className="ms-2" aria-hidden="true">&rarr;</span>}
              </button>
              <p className="mt-3 small text-center text-muted">Akun dikelola oleh administrator sekolah.</p>
            </form>
          </div>
        </section>
      </div>
    </main>
  );
}

export default Login;
