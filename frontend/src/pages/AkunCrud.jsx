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
    <main className="app-shell">
      <header className="topbar">
        <Link className="brand" to="/admin" aria-label="Dashboard admin">
          <span className="brand-mark">R</span>
          <span>RoomFlow</span>
        </Link>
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

      <section className="page-content account-page">
        <Link className="back-link" to="/admin">← Kembali ke dashboard</Link>
        <div className="admin-welcome account-page-heading">
          <p className="eyebrow">CONTOH CRUD</p>
          <h1>Kelola akun</h1>
          <p>Tambah, ubah, dan hapus akun siswa, guru, atau admin.</p>
        </div>

        {error && <div className="notice notice-error" role="alert">{error}</div>}
        {notice && <div className="notice notice-success" role="status">{notice}</div>}

        <div className="account-layout">
          <section className="account-table-panel" aria-labelledby="accounts-title">
            <div className="section-heading">
              <div>
                <p className="eyebrow">DAFTAR PENGGUNA</p>
                <h2 id="accounts-title">Akun terdaftar</h2>
              </div>
              <span className="schedule-count">{accounts.length} akun</span>
            </div>

            {loading ? (
              <div className="notice">Memuat data akun...</div>
            ) : accounts.length === 0 ? (
              <div className="empty-state account-empty">
                <h3>Belum ada akun</h3>
                <p>Tambahkan akun melalui formulir di samping.</p>
              </div>
            ) : (
              <div className="account-table-scroll">
                <table className="account-table">
                  <thead>
                    <tr>
                      <th>Pengguna</th>
                      <th>Peran</th>
                      <th className="actions-heading">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {accounts.map((account) => (
                      <tr key={account.id}>
                        <td>
                          <strong>{account.username}</strong>
                          <span>{account.email}</span>
                        </td>
                        <td><span className="role-pill">{account.nama_role || "—"}</span></td>
                        <td className="account-actions">
                          <button
                            className="text-button"
                            onClick={() => beginEdit(account)}
                            type="button"
                          >
                            Ubah
                          </button>
                          <button
                            className="text-button text-button-danger"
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
          </section>

          <form className="account-form" onSubmit={handleSubmit}>
            <div className="section-heading">
              <div>
                <p className="eyebrow">{editingId === null ? "AKUN BARU" : "EDIT DATA"}</p>
                <h2>{editingId === null ? "Tambah akun" : "Ubah akun"}</h2>
              </div>
            </div>

            <label htmlFor="account-username">Username</label>
            <input
              autoComplete="off"
              id="account-username"
              onChange={(event) => setForm({ ...form, username: event.target.value })}
              required
              value={form.username}
            />

            <label htmlFor="account-email">Email</label>
            <input
              autoComplete="off"
              id="account-email"
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              required
              type="email"
              value={form.email}
            />

            <label htmlFor="account-role">Peran</label>
            <select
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

            <label htmlFor="account-password">
              Password {editingId !== null && <span className="optional-label">(opsional)</span>}
            </label>
            <input
              autoComplete="new-password"
              id="account-password"
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder={editingId !== null ? "Kosongkan jika tidak diubah" : "Buat password"}
              required={editingId === null}
              type="password"
              value={form.password}
            />

            <div className="account-form-actions">
              {editingId !== null && (
                <button className="button button-quiet" onClick={resetForm} type="button">
                  Batal
                </button>
              )}
              <button className="button button-primary" disabled={saving || roles.length === 0} type="submit">
                {saving ? "Menyimpan..." : editingId === null ? "Tambah akun" : "Simpan perubahan"}
              </button>
            </div>
            {roles.length === 0 && !loading && (
              <p className="form-help">Tambahkan data peran terlebih dahulu agar akun bisa dibuat.</p>
            )}
          </form>
        </div>
      </section>
      <footer className="page-footer">Sistem Penjadwalan Mengajar</footer>
    </main>
  );
}

export default AkunCrud;
