import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const emptyForm = { nama_role: "" };

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function RoleCrud({ user, onLogout }) {
  const [role, setRole] = useState([]);  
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
      const [roleResponse] = await Promise.all([
        api.get("/role"),
      ]);
      setRole(roleResponse.data.data);      
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Data role tidak dapat dimuat."));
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

  function beginEdit(role) {
    setEditingId(role.id);
    setForm({
      nama_role: role.nama_role || "",      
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
      nama_role: form.nama_role.trim(),
    };

    try {
      if (editingId === null) {
        await api.post("/role", payload);
        setNotice("Role berhasil ditambahkan.");
      } else {
        await api.put(`/role/${editingId}`, payload);
        setNotice("Perubahan role berhasil disimpan.");
      }
      resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Role tidak dapat disimpan."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(role) {    
    if (!window.confirm(`Hapus role "${role.nama_role}"?`)) return;

    setDeletingId(role.id);
    setError("");
    setNotice("");
    try {
      await api.delete(`/role/${role.id}`);
      setNotice(`Role "${role.nama_role}" berhasil dihapus.`);
      if (String(editingId) === String(role.id)) resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Role tidak dapat dihapus."));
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
          <h1 className="h2 fw-bold">Kelola role</h1>
          <p className="mb-0 text-muted">Tambah, ubah, dan hapus role.</p>
        </div>

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <div className="row align-items-start g-3">
          <section className="col-12 col-lg-7" aria-labelledby="role-title">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <div>
                    <p className="mb-2 small fw-semibold text-uppercase text-muted">Daftar role</p>
                    <h2 className="h4 mb-0 fw-bold" id="role-title">Role terdaftar</h2>
                  </div>
                  <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
                    {role.length} role
                  </span>
                </div>

                {loading ? (
                  <div className="alert alert-secondary mb-0" role="status">Memuat data role...</div>
                ) : role.length === 0 ? (
                  <div className="alert alert-light border mb-0 py-5 text-center">
                    <h3 className="h5">Belum ada role</h3>
                    <p className="mb-0 text-muted">Tambahkan role melalui formulir di samping.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">Nama role</th>                                                    
                          <th className="text-end" scope="col">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {role.map((role) => (
                          <tr key={role.id}>
                            <td>
                              <strong className="d-block">{role.nama_role}</strong>                              
                            </td>                            
                            <td className="text-end text-nowrap">
                              <button
                                className="btn btn-outline-primary btn-sm me-1"
                                onClick={() => beginEdit(role)}
                                type="button"
                              >
                                Ubah
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"
                                disabled={String(role.id) === String(user.id) || deletingId === role.id}
                                onClick={() => handleDelete(role)}
                                title={String(role.id) === String(user.id) ? "Role yang sedang digunakan tidak dapat dihapus" : undefined}
                                type="button"
                              >
                                {deletingId === role.id ? "Menghapus..." : "Hapus"}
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
                  {editingId === null ? "Role baru" : "Edit data"}
                </p>
                <h2 className="h4 mb-4 fw-bold">
                  {editingId === null ? "Tambah Role" : "Ubah Role"}
                </h2>

                <div className="mb-3">
                  <label className="form-label" htmlFor="nama_role">Nama Role</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="nama_role"
                    onChange={(event) => setForm({ ...form, nama_role: event.target.value })}
                    required
                    value={form.nama_role}
                  />
                </div>
            
                <div className="d-flex justify-content-end gap-2">
                  {editingId !== null && (
                    <button className="btn btn-outline-secondary" onClick={resetForm} type="button">
                      Batal
                    </button>
                  )}
                  <button className="btn btn-success" type="submit">
                    {saving ? "Menyimpan..." : editingId === null ? "Tambah role" : "Simpan perubahan"}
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

export default RoleCrud;
