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
    <main className="login-page">
      <section className="login-intro">
        {/* <a className="brand brand-light" href="/" aria-label="RoomFlow">
          <span className="brand-mark">R</span>
          <span>roomflow</span>
        </a> */}
        <div className="intro-copy">
          <p className="eyebrow">SISTEM PENJADWALAN MENGAJAR</p>
          <h1>Semua jadwal, lebih teratur.</h1>
          <p>Masuk untuk melihat jadwal belajar dan mengajar kamu.</p>
        </div>
        <div className="intro-decoration" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="intro-footnote">Satu ruang untuk kegiatan belajar yang lebih baik.</p>
      </section>

      <section className="login-form-wrap">
        <form className="login-form" onSubmit={handleSubmit}>
          <span className="login-symbol" aria-hidden="true">↗</span>
          <p className="eyebrow">SELAMAT DATANG KEMBALI</p>
          <h2>Masuk ke akun</h2>
          <p className="form-description">
            Gunakan akun siswa, guru, atau admin yang sudah terdaftar.
          </p>

          <label htmlFor="identifier">Username atau email</label>
          <input
            autoComplete="username"
            id="identifier"
            onChange={(event) => setIdentifier(event.target.value)}
            placeholder="Masukkan username atau email"
            required
            value={identifier}
          />

          <label htmlFor="password">Password</label>
          <input
            autoComplete="current-password"
            id="password"
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Masukkan password"
            required
            type="password"
            value={password}
          />

          {error && <div className="form-error" role="alert">{error}</div>}
          <button className="button button-primary login-submit" disabled={submitting} type="submit">
            {submitting ? "Memeriksa akun..." : "Masuk"}
            {!submitting && <span aria-hidden="true">→</span>}
          </button>
          <p className="login-hint">Akun dikelola oleh administrator sekolah.</p>
        </form>
      </section>
    </main>
  );
}

export default Login;
