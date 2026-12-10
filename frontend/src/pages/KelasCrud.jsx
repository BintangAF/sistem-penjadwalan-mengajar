import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const emptyForm = { tingkat_kelas: "", nomor: "", id_jurusan: "" };

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function KelasCrud({ user, onLogout }) {
  const [kelas, setKelas] = useState([]);
  const [jurusan, setJurusan] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const [kelasResponse, jurusanResponse] = await Promise.all([
        api.get("/kelas"),
        api.get("/jurusan"),
      ]);
      setKelas(kelasResponse.data.data);
      setJurusan(jurusanResponse.data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Data kelas tidak dapat dimuat."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function beginEdit(kelas) {
    setEditingId(kelas.id);
    setForm({
      id_jurusan: String(kelas.id_jurusan) || "",
    });
    setNotice("");
    setError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    const payload = {
      tingkat_kelas: form.tingkat_kelas,
      nomor: Number(form.nomor),
      id_jurusan: Number(form.id_jurusan),
    };

    try {
      if (editingId === null) {
        await api.post("/kelas", payload);
        setNotice("Kelas berhasil ditambahkan.");
      } else {
        await api.put(`/kelas/${editingId}`, payload);
        setNotice("Perubahan kelas berhasil disimpan.");
      }
      resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Kelas tidak dapat disimpan."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(kelas) {
    if (!window.confirm(`Hapus kelas "${kelas.kelas}"?`)) return;

    setDeletingId(kelas.id);
    setError("");
    setNotice("");
    try {
      await api.delete(`/kelas/${kelas.id}`);
      setNotice(`Kelas "${kelas.kelas}" berhasil dihapus.`);
      if (String(editingId) === String(kelas.id)) resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Kelas tidak dapat dihapus."));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="d-flex min-vh-100 flex-column bg-light">
      <header className="border-bottom bg-white">
        <div className="container d-flex align-items-center justify-content-between py-3">
          <Link
            className="navbar-brand fw-semibold text-success"
            to="/admin"
            aria-label="Dashboard admin"
          >
            Sistem Penjadwalan Mengajar
          </Link>
          <div className="d-flex align-items-center gap-3">
            <span className="d-flex align-items-center justify-content-center rounded-circle bg-success-subtle p-2 fw-bold text-success">
              {user.username?.charAt(0).toUpperCase()}
            </span>
            <div className="d-none d-sm-flex flex-column">
              <strong>{user.username}</strong>
              <span className="small text-muted">Administrator</span>
            </div>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={onLogout}
              type="button"
            >
              Keluar
            </button>
          </div>
        </div>
      </header>

      <section className="container flex-grow-1 py-4">
        <Link
          className="btn btn-link mb-3 px-0 text-decoration-none"
          to="/admin"
        >
          &larr; Kembali ke dashboard
        </Link>
        <div className="mb-4">
          <p className="mb-2 small fw-semibold text-uppercase text-success">
            Contoh CRUD
          </p>
          <h1 className="h2 fw-bold">Kelola kelas</h1>
          <p className="mb-0 text-muted">Tambah, ubah, dan hapus kelas.</p>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert">
            {error}
          </div>
        )}
        {notice && (
          <div className="alert alert-success" role="status">
            {notice}
          </div>
        )}

        <div className="row align-items-start g-3">
          <section className="col-12 col-lg-9" aria-labelledby="kelas-title">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <div>
                    <p className="mb-2 small fw-semibold text-uppercase text-muted">
                      Daftar kelas
                    </p>
                    <h2 className="h4 mb-0 fw-bold" id="kelas-title">
                      Kelas terdaftar
                    </h2>
                  </div>
                  <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
                    {kelas.length} Kelas
                  </span>
                </div>

                {loading ? (
                  <div className="alert alert-secondary mb-0" role="status">
                    Memuat data kelas...
                  </div>
                ) : kelas.length === 0 ? (
                  <div className="alert alert-light border mb-0 py-5 text-center">
                    <h3 className="h5">Belum ada kelas</h3>
                    <p className="mb-0 text-muted">
                      Tambahkan kelas melalui formulir di samping.
                    </p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">Tingkat</th>
                          <th scope="col">Jurusan</th>
                          <th scope="col">Nomor</th>
                          <th scope="col">Jumlah Siswa</th>
                          <th className="text-end" scope="col">
                            Aksi
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {kelas.map((kelas) => (
                          <tr key={kelas.id}>
                            <td>
                              <p className="d-block">{kelas.tingkat_kelas}</p>
                            </td>
                            <td>
                              <p className="d-block">{kelas.nama_jurusan}</p>
                              <span className="small text-muted">
                                {kelas.singkatan}
                              </span>
                            </td>
                            <td>
                              <p className="d-block">{kelas.nomor}</p>
                            </td>
                            <td>
                              <p className="d-block">{kelas.jumlah_siswa}</p>
                            </td>
                            <td className="text-end text-nowrap">
                              <button
                                className="btn btn-outline-primary btn-sm me-1"
                                onClick={() => beginEdit(kelas)}
                                type="button"
                              >
                                Ubah
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"
                                onClick={() => handleDelete(kelas)}
                                type="button"
                              >
                                {deletingId === kelas.id
                                  ? "Menghapus..."
                                  : "Hapus"}
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </section>

          <div className="col-12 col-lg-3">
            <form className="card border-0 shadow-sm" onSubmit={handleSubmit}>
              <div className="card-body">
                <p className="mb-2 small fw-semibold text-uppercase text-muted">
                  {editingId === null ? "kelas baru" : "Edit data"}
                </p>
                <h2 className="h4 mb-4 fw-bold">
                  {editingId === null ? "Tambah kelas" : "Ubah kelas"}
                </h2>

                <div className="mb-3">
                  <label className="form-label" htmlFor="tingkat">
                    Tingkat
                  </label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="tingkat"
                    onChange={(event) =>
                      setForm({ ...form, tingkat_kelas: event.target.value })
                    }
                    required
                    type="text"
                    maxLength={3}
                    placeholder="X, XI, XII"
                    value={form.tingkat_kelas}
                  />
                </div>

                {/* <div className="mb-3">
                  <label className="form-label" htmlFor="kelas-email">Email</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="kelas-email"
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    required
                    type="email"
                    value={form.email}
                  />
                </div> */}

                <div className="mb-3">
                  <label className="form-label" htmlFor="jurusan">
                    Jurusan
                  </label>
                  <select
                    className="form-select"
                    id="jurusan"
                    onChange={(event) =>
                      setForm({ ...form, id_jurusan: event.target.value })
                    }
                    required
                    value={form.id_jurusan}
                  >
                    <option value="">Pilih Jurusan</option>
                    {jurusan.map((jurusan) => (
                      <option key={jurusan.id} value={jurusan.id}>
                        {jurusan.nama_jurusan}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="nomor">
                    Nomor
                  </label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="nomor"
                    onChange={(event) =>
                      setForm({ ...form, nomor: event.target.value })
                    }
                    required
                    type="number"
                    max={5}
                    placeholder="1, 2, 3, 4, 5"
                    value={form.nomor}
                  />
                </div>

                <div className="d-flex justify-content-end gap-2">
                  {editingId !== null && (
                    <button
                      className="btn btn-outline-secondary"
                      onClick={resetForm}
                      type="button"
                    >
                      Batal
                    </button>
                  )}
                  <button className="btn btn-success" type="submit">
                    {saving
                      ? "Menyimpan..."
                      : editingId === null
                        ? "Tambah kelas"
                        : "Simpan perubahan"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </section>
      <footer className="border-top bg-white py-3 text-center small text-muted">
        Sistem Penjadwalan Mengajar
      </footer>
    </main>
  );
}

export default KelasCrud;
