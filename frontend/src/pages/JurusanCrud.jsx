import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const emptyForm = { nama_jurusan: "", singkatan: "", tahun_dibuka: "" };

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function JurusanCrud({ user, onLogout }) {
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
      const [jurusanResponse] = await Promise.all([
        api.get("/jurusan"),
      ]);
      setJurusan(jurusanResponse.data.data);      
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Data jurusan tidak dapat dimuat."));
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

  function beginEdit(jurusan) {
    setEditingId(jurusan.id);
    setForm({
      nama_jurusan: jurusan.nama_jurusan || "",
      singkatan: jurusan.singkatan || "",
      tahun_dibuka: jurusan.tahun_dibuka || "",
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
      nama_jurusan: form.nama_jurusan.trim(),
      singkatan: form.singkatan.trim(),
      tahun_dibuka: form.tahun_dibuka.trim(),
    };

    try {
      if (editingId === null) {
        await api.post("/jurusan", payload);
        setNotice("jurusan berhasil ditambahkan.");
      } else {
        await api.put(`/jurusan/${editingId}`, payload);
        setNotice("Perubahan jurusan berhasil disimpan.");
      }
      resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "jurusan tidak dapat disimpan."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(jurusan) {    
    if (!window.confirm(`Hapus jurusan "${jurusan.nama_jurusan}"?`)) return;

    setDeletingId(jurusan.id);
    setError("");
    setNotice("");
    try {
      await api.delete(`/jurusan/${jurusan.id}`);
      setNotice(`Jurusan "${jurusan.nama_jurusan}" berhasil dihapus.`);
      if (String(editingId) === String(jurusan.id)) resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Jurusan tidak dapat dihapus."));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="d-flex min-vh-100 flex-column bg-light">
      <header className="border-bottom bg-white">
        <div className="container d-flex align-items-center justify-content-between py-3">
          <Link className="navbar-brand fw-semibold text-success" to="/admin" aria-label="Dashboard admin">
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
            <button className="btn btn-outline-secondary btn-sm" onClick={onLogout} type="button">
              Keluar
            </button>
          </div>
        </div>
      </header>

      <section className="container flex-grow-1 py-4">
        <Link className="btn btn-link mb-3 px-0 text-decoration-none" to="/admin">
          &larr; Kembali ke dashboard
        </Link>
        <div className="mb-4">
          <p className="mb-2 small fw-semibold text-uppercase text-success">Contoh CRUD</p>
          <h1 className="h2 fw-bold">Kelola jurusan</h1>
          <p className="mb-0 text-muted">Tambah, ubah, dan hapus jurusan.</p>
        </div>

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <div className="row align-items-start g-3">
          <section className="col-12 col-lg-7" aria-labelledby="jurusan-title">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <div>
                    <p className="mb-2 small fw-semibold text-uppercase text-muted">Daftar jurusan</p>
                    <h2 className="h4 mb-0 fw-bold" id="jurusan-title">Jurusan terdaftar</h2>
                  </div>
                  <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
                    {jurusan.length} jurusan
                  </span>
                </div>

                {loading ? (
                  <div className="alert alert-secondary mb-0" role="status">Memuat data jurusan...</div>
                ) : jurusan.length === 0 ? (
                  <div className="alert alert-light border mb-0 py-5 text-center">
                    <h3 className="h5">Belum ada jurusan</h3>
                    <p className="mb-0 text-muted">Tambahkan jurusan melalui formulir di samping.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">Nama Jurusan</th>                          
                          <th scope="col">Tahun Dibuka</th>
                          <th className="text-end" scope="col">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jurusan.map((jurusan) => (
                          <tr key={jurusan.id}>
                            <td>
                              <strong className="d-block">{jurusan.nama_jurusan}</strong>
                              <span className="small text-muted">{jurusan.singkatan}</span>
                            </td>
                            <td>
                              <span className="badge bg-success-subtle text-success">
                                {jurusan.tahun_dibuka || "—"}
                              </span>
                            </td>
                            <td className="text-end text-nowrap">
                              <button
                                className="btn btn-outline-primary btn-sm me-1"
                                onClick={() => beginEdit(jurusan)}
                                type="button"
                              >
                                Ubah
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"
                                disabled={String(jurusan.id) === String(user.id) || deletingId === jurusan.id}
                                onClick={() => handleDelete(jurusan)}
                                title={String(jurusan.id) === String(user.id) ? "Jurusan yang sedang digunakan tidak dapat dihapus" : undefined}
                                type="button"
                              >
                                {deletingId === jurusan.id ? "Menghapus..." : "Hapus"}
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

          <div className="col-12 col-lg-5">
            <form className="card border-0 shadow-sm" onSubmit={handleSubmit}>
              <div className="card-body">
                <p className="mb-2 small fw-semibold text-uppercase text-muted">
                  {editingId === null ? "Jurusan baru" : "Edit data"}
                </p>
                <h2 className="h4 mb-4 fw-bold">
                  {editingId === null ? "Tambah jurusan" : "Ubah jurusan"}
                </h2>

                <div className="mb-3">
                  <label className="form-label" htmlFor="nama_jurusan">Nama Jurusan</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="nama_jurusan"
                    onChange={(event) => setForm({ ...form, nama_jurusan: event.target.value })}
                    required
                    value={form.nama_jurusan}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="singkatan">singkatan</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="jurusan-singkatan"
                    onChange={(event) => setForm({ ...form, singkatan: event.target.value })}
                    required
                    type="singkatan"
                    value={form.singkatan}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="tahun_dibuka">Tahun dibuka</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="tahun_dibuka"
                    onChange={(event) => setForm({ ...form, tahun_dibuka: event.target.value })}
                    required
                    type="number"
                    value={form.tahun_dibuka}
                  />
                </div>                

                <div className="d-flex justify-content-end gap-2">
                  {editingId !== null && (
                    <button className="btn btn-outline-secondary" onClick={resetForm} type="button">
                      Batal
                    </button>
                  )}
                  <button className="btn btn-success" type="submit">
                    {saving ? "Menyimpan..." : editingId === null ? "Tambah jurusan" : "Simpan perubahan"}
                  </button>
                </div>
                {/* {roles.length === 0 && !loading && (
                  <p className="mt-3 mb-0 small text-warning-emphasis">
                    Tambahkan data peran terlebih dahulu agar akun bisa dibuat.
                  </p>
                )} */}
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

export default JurusanCrud;
