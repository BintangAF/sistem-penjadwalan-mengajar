import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const emptyForm = { id_akun: ""};

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function AdminCrud({ user, onLogout }) {
  const [admin, setAdmin] = useState([]);
  const [akun, setAkun] = useState([]);  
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
      const [adminResponse, akunResponse] = await Promise.all([
        api.get("/admin"),
        api.get("/akun"),        
      ]);
      setAdmin(adminResponse.data.data);
      setAkun(akunResponse.data.data);      
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Data admin tidak dapat dimuat."));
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

  function beginEdit(admin) {
    setEditingId(admin.id);
    setForm({      
      id_akun: String(admin.id_akun) || "",      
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
      id_akun: Number(form.id_akun),      
    };

    try {
      if (editingId === null) {
        await api.post("/admin", payload);
        setNotice("Admin berhasil ditambahkan.");
      } else {
        await api.put(`/admin/${editingId}`, payload);
        setNotice("Perubahan admin berhasil disimpan.");
      }
      resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Admin tidak dapat disimpan."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(admin) {  
    if (!window.confirm(`Hapus admin "${admin.username}"?`)) return;

    setDeletingId(admin.id);
    setError("");
    setNotice("");
    try {
      await api.delete(`/admin/${admin.id}`);
      setNotice(`Admin "${admin.username}" berhasil dihapus.`);
      if (String(editingId) === String(admin.id)) resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Admin tidak dapat dihapus."));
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
          <h1 className="h2 fw-bold">Kelola admin</h1>
          <p className="mb-0 text-muted">Tambah, ubah, dan hapus admin.</p>
        </div>

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <div className="row align-items-start g-3">
          <section className="col-12 col-lg-7" aria-labelledby="admin-title">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <div>
                    <p className="mb-2 small fw-semibold text-uppercase text-muted">Daftar admin</p>
                    <h2 className="h4 mb-0 fw-bold" id="admin-title">Admin terdaftar</h2>
                  </div>
                  <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
                    {admin.length} Admin
                  </span>
                </div>

                {loading ? (
                  <div className="alert alert-secondary mb-0" role="status">Memuat data admin...</div>
                ) : admin.length === 0 ? (
                  <div className="alert alert-light border mb-0 py-5 text-center">
                    <h3 className="h5">Belum ada admin</h3>
                    <p className="mb-0 text-muted">Tambahkan admin melalui formulir di samping.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">Username</th>
                          <th scope="col">Email</th>                                                    
                          <th className="text-end" scope="col">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {admin.map((admin) => (
                          <tr key={admin.id}>
                            <td>
                              <p className="d-block">{admin.username}</p>                            
                            </td>
                            <td>
                              <p className="d-block">{admin.email}</p>
                            </td>                            
                            <td className="text-end text-nowrap">
                              <button
                                className="btn btn-outline-primary btn-sm me-1"
                                onClick={() => beginEdit(admin)}
                                type="button"
                              >
                                Ubah
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"                                
                                onClick={() => handleDelete(admin)}
                                disabled={String(admin.id) === String(user.id) || deletingId === admin.id}
                                title={String(admin.id) === String(user.id) ? "admin yang sedang digunakan tidak dapat dihapus" : undefined}
                                type="button"
                              >
                                {deletingId === admin.id ? "Menghapus..." : "Hapus"}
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
                  {editingId === null ? "admin baru" : "Edit data"}
                </p>
                <h2 className="h4 mb-4 fw-bold">
                  {editingId === null ? "Tambah admin" : "Ubah admin"}
                </h2>

                <div className="mb-3">
                  <label className="form-label" htmlFor="akun">Akun</label>
                  <select
                    className="form-select"
                    id="akun"
                    onChange={(event) => setForm({ ...form, id_akun: event.target.value })}
                    required
                    value={form.id_akun}
                  >
                    <option value="">Pilih akun</option>
                    {akun.map((akun) => (
                      <option key={akun.id} value={akun.id}>{akun.username}, {akun.email}</option>
                    ))}
                  </select>
                </div>                

                {/* <div className="mb-3">
                  <label className="form-label" htmlFor="admin-email">Email</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="admin-email"
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    required
                    type="email"
                    value={form.email}
                  />
                </div> */}                

                <div className="d-flex justify-content-end gap-2">
                  {editingId !== null && (
                    <button className="btn btn-outline-secondary" onClick={resetForm} type="button">
                      Batal
                    </button>
                  )}
                  <button className="btn btn-success" type="submit">
                    {saving ? "Menyimpan..." : editingId === null ? "Tambah admin" : "Simpan perubahan"}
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

export default AdminCrud;