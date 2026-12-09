import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function MasterDataCrud({ user, onLogout, endpoint, pageTitle, itemName, fields }) {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState(() => Object.fromEntries(fields.map(({ name }) => [name, ""])));
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data } = await api.get(endpoint);
      setRecords(data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, `Data ${itemName} tidak dapat dimuat.`));
    } finally {
      setLoading(false);
    }
  }, [endpoint, itemName]);

  useEffect(() => {
    loadRecords();
  }, [loadRecords]);

  function resetForm() {
    setForm(Object.fromEntries(fields.map(({ name }) => [name, ""])));
    setEditingId(null);
  }

  function beginEdit(record) {
    setEditingId(record.id);
    setForm(Object.fromEntries(fields.map(({ name }) => [name, String(record[name] ?? "")])));
    setError("");
    setNotice("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");

    const payload = Object.fromEntries(
      fields.map(({ name }) => [name, form[name].trim()]),
    );

    try {
      if (editingId === null) {
        await api.post(endpoint, payload);
        setNotice(`${itemName} berhasil ditambahkan.`);
      } else {
        await api.put(`${endpoint}/${editingId}`, payload);
        setNotice(`${itemName} berhasil diperbarui.`);
      }
      resetForm();
      await loadRecords();
    } catch (requestError) {
      setError(getErrorMessage(requestError, `${itemName} tidak dapat disimpan.`));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(record) {
    const label = record[fields[0].name];
    if (!window.confirm(`Hapus ${itemName} "${label}"?`)) return;

    setDeletingId(record.id);
    setError("");
    setNotice("");
    try {
      await api.delete(`${endpoint}/${record.id}`);
      setNotice(`${itemName} "${label}" berhasil dihapus.`);
      if (String(editingId) === String(record.id)) resetForm();
      await loadRecords();
    } catch (requestError) {
      setError(getErrorMessage(requestError, `${itemName} tidak dapat dihapus.`));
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
          <p className="mb-2 small fw-semibold text-uppercase text-success">Data sekolah</p>
          <h1 className="h2 fw-bold">{pageTitle}</h1>
          <p className="mb-0 text-muted">Tambah, ubah, dan hapus data {itemName}.</p>
        </div>

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <div className="row align-items-start g-3">
          <section className="col-12 col-lg-7" aria-labelledby="records-title">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <h2 className="h4 mb-0 fw-bold" id="records-title">Daftar {itemName}</h2>
                  <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
                    {records.length} data
                  </span>
                </div>

                {loading ? (
                  <div className="alert alert-secondary mb-0" role="status">Memuat data...</div>
                ) : records.length === 0 ? (
                  <div className="alert alert-light border mb-0 py-5 text-center">
                    <h3 className="h5">Belum ada {itemName}</h3>
                    <p className="mb-0 text-muted">Tambahkan data melalui formulir di samping.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          {fields.map((field) => (
                            <th key={field.name} scope="col">{field.label}</th>
                          ))}
                          <th className="text-end" scope="col">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {records.map((record) => (
                          <tr key={record.id}>
                            {fields.map((field) => (
                              <td key={field.name}>{record[field.name] ?? "—"}</td>
                            ))}
                            <td className="text-end text-nowrap">
                              <button
                                className="btn btn-outline-primary btn-sm me-1"
                                onClick={() => beginEdit(record)}
                                type="button"
                              >
                                Ubah
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"
                                disabled={deletingId === record.id}
                                onClick={() => handleDelete(record)}
                                type="button"
                              >
                                {deletingId === record.id ? "Menghapus..." : "Hapus"}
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
                  {editingId === null ? "Data baru" : "Edit data"}
                </p>
                <h2 className="h4 mb-4 fw-bold">
                  {editingId === null ? `Tambah ${itemName}` : `Ubah ${itemName}`}
                </h2>

                {fields.map((field) => (
                  <div className="mb-3" key={field.name}>
                    <label className="form-label" htmlFor={`master-${field.name}`}>{field.label}</label>
                    <input
                      className="form-control"
                      id={`master-${field.name}`}
                      onChange={(event) => setForm({ ...form, [field.name]: event.target.value })}
                      required
                      value={form[field.name]}
                    />
                  </div>
                ))}

                <div className="d-flex justify-content-end gap-2">
                  {editingId !== null && (
                    <button className="btn btn-outline-secondary" onClick={resetForm} type="button">
                      Batal
                    </button>
                  )}
                  <button className="btn btn-success" disabled={saving} type="submit">
                    {saving ? "Menyimpan..." : editingId === null ? "Tambah" : "Simpan perubahan"}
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

export default MasterDataCrud;
