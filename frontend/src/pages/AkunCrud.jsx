import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const emptyForm = { username: "", email: "", password: "", id_role: "" };

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function AkunCrud({ user, onLogout }) {
  const [accounts, setAccounts] = useState([]);
  const [roles, setRoles] = useState([]);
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
      const [accountResponse, roleResponse] = await Promise.all([
        api.get("/akun"),
        api.get("/role"),
      ]);
      setAccounts(accountResponse.data.data);
      setRoles(roleResponse.data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Data akun tidak dapat dimuat."));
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

  function beginEdit(account) {
    setEditingId(account.id);
    setForm({
      username: account.username || "",
      email: account.email || "",
      password: "",
      id_role: String(account.id_role),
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
      username: form.username.trim(),
      email: form.email.trim(),
      password: form.password,
      id_role: Number(form.id_role),
    };

    try {
      if (editingId === null) {
        await api.post("/akun", payload);
        setNotice("Akun berhasil ditambahkan.");
      } else {
        await api.put(`/akun/${editingId}`, payload);
        setNotice("Perubahan akun berhasil disimpan.");
      }
      resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Akun tidak dapat disimpan."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(account) {
    if (String(account.id) === String(user.id)) return;
    if (!window.confirm(`Hapus akun "${account.username}"?`)) return;

    setDeletingId(account.id);
    setError("");
    setNotice("");
    try {
      await api.delete(`/akun/${account.id}`);
      setNotice(`Akun "${account.username}" berhasil dihapus.`);
      if (String(editingId) === String(account.id)) resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Akun tidak dapat dihapus."));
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
          <h1 className="h2 fw-bold">Kelola akun</h1>
          <p className="mb-0 text-muted">Tambah, ubah, dan hapus akun siswa, guru, atau admin.</p>
        </div>

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <div className="row align-items-start g-3">
          <section className="col-12 col-lg-7" aria-labelledby="accounts-title">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <div>
                    <p className="mb-2 small fw-semibold text-uppercase text-muted">Daftar pengguna</p>
                    <h2 className="h4 mb-0 fw-bold" id="accounts-title">Akun terdaftar</h2>
                  </div>
                  <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
                    {accounts.length} akun
                  </span>
                </div>

                {loading ? (
                  <div className="alert alert-secondary mb-0" role="status">Memuat data akun...</div>
                ) : accounts.length === 0 ? (
                  <div className="alert alert-light border mb-0 py-5 text-center">
                    <h3 className="h5">Belum ada akun</h3>
                    <p className="mb-0 text-muted">Tambahkan akun melalui formulir di samping.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">Pengguna</th>
                          <th scope="col">Peran</th>
                          <th className="text-end" scope="col">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {accounts.map((account) => (
                          <tr key={account.id}>
                            <td>
                              <strong className="d-block">{account.username}</strong>
                              <span className="small text-muted">{account.email}</span>
                            </td>
                            <td>
                              <span className="badge bg-success-subtle text-success">
                                {account.nama_role || "—"}
                              </span>
                            </td>
                            <td className="text-end text-nowrap">
                              <button
                                className="btn btn-outline-primary btn-sm me-1"
                                onClick={() => beginEdit(account)}
                                type="button"
                              >
                                Ubah
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"
                                disabled={String(account.id) === String(user.id) || deletingId === account.id}
                                onClick={() => handleDelete(account)}
                                title={String(account.id) === String(user.id) ? "Akun yang sedang digunakan tidak dapat dihapus" : undefined}
                                type="button"
                              >
                                {deletingId === account.id ? "Menghapus..." : "Hapus"}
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
                  {editingId === null ? "Akun baru" : "Edit data"}
                </p>
                <h2 className="h4 mb-4 fw-bold">
                  {editingId === null ? "Tambah akun" : "Ubah akun"}
                </h2>

                <div className="mb-3">
                  <label className="form-label" htmlFor="account-username">Username</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="account-username"
                    onChange={(event) => setForm({ ...form, username: event.target.value })}
                    required
                    value={form.username}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="account-email">Email</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="account-email"
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    required
                    type="email"
                    value={form.email}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="account-role">Peran</label>
                  <select
                    className="form-select"
                    id="account-role"
                    onChange={(event) => setForm({ ...form, id_role: event.target.value })}
                    required
                    value={form.id_role}
                  >
                    <option value="">Pilih peran</option>
                    {roles.map((role) => (
                      <option key={role.id} value={role.id}>{role.nama_role}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="account-password">
                    Password {editingId !== null && <span className="text-muted">(opsional)</span>}
                  </label>
                  <input
                    autoComplete="new-password"
                    className="form-control"
                    id="account-password"
                    onChange={(event) => setForm({ ...form, password: event.target.value })}
                    placeholder={editingId !== null ? "Kosongkan jika tidak diubah" : "Buat password"}
                    required={editingId === null}
                    type="password"
                    value={form.password}
                  />
                </div>

                <div className="d-flex justify-content-end gap-2">
                  {editingId !== null && (
                    <button className="btn btn-outline-secondary" onClick={resetForm} type="button">
                      Batal
                    </button>
                  )}
                  <button className="btn btn-success" disabled={saving || roles.length === 0} type="submit">
                    {saving ? "Menyimpan..." : editingId === null ? "Tambah akun" : "Simpan perubahan"}
                  </button>
                </div>
                {roles.length === 0 && !loading && (
                  <p className="mt-3 mb-0 small text-warning-emphasis">
                    Tambahkan data peran terlebih dahulu agar akun bisa dibuat.
                  </p>
                )}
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

export default AkunCrud;
