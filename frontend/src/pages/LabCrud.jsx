import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const emptyForm = { id_jurusan: "", id_ruangan: "", nama_lab: "" };

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function LabCrud({ user, onLogout }) {
  const [lab, setLab] = useState([]);
  const [jurusan, setJurusan] = useState([]);
  const [ruangan, setRuangan] = useState([]);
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
      const [labResponse, jurusanResponse, ruanganResponse] = await Promise.all([
        api.get("/lab"),
        api.get("/jurusan"),
        api.get("/ruangan"),
      ]);
      setLab(labResponse.data.data);
      setJurusan(jurusanResponse.data.data);
      setRuangan(ruanganResponse.data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Data lab tidak dapat dimuat."));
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

  function beginEdit(lab) {
    setEditingId(lab.id);
    setForm({      
      id_ruangan: String(lab.id_ruangan) || "",
      id_jurusan: String(lab.id_jurusan) || "", 
      nama_lab: lab.nama_lab || "",     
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
      nama_lab: form.nama_lab,
      id_ruangan: Number(form.id_ruangan),
      id_jurusan: Number(form.id_jurusan),      
    };

    try {
      if (editingId === null) {
        await api.post("/lab", payload);
        setNotice("Lab berhasil ditambahkan.");
      } else {
        await api.put(`/lab/${editingId}`, payload);
        setNotice("Perubahan lab berhasil disimpan.");
      }
      resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Lab tidak dapat disimpan."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(lab) {  
    if (!window.confirm(`Hapus lab "${lab.nama_lab}"?`)) return;

    setDeletingId(lab.id);
    setError("");
    setNotice("");
    try {
      await api.delete(`/lab/${lab.id}`);
      setNotice(`Lab "${lab.nama_lab}" berhasil dihapus.`);
      if (String(editingId) === String(lab.id)) resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Lab tidak dapat dihapus."));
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
          <h1 className="h2 fw-bold">Kelola lab</h1>
          <p className="mb-0 text-muted">Tambah, ubah, dan hapus lab.</p>
        </div>

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <div className="row align-items-start g-3">
          <section className="col-12 col-lg-7" aria-labelledby="lab-title">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <div>
                    <p className="mb-2 small fw-semibold text-uppercase text-muted">Daftar lab</p>
                    <h2 className="h4 mb-0 fw-bold" id="lab-title">Lab terdaftar</h2>
                  </div>
                  <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
                    {lab.length} Lab
                  </span>
                </div>

                {loading ? (
                  <div className="alert alert-secondary mb-0" role="status">Memuat data lab...</div>
                ) : lab.length === 0 ? (
                  <div className="alert alert-light border mb-0 py-5 text-center">
                    <h3 className="h5">Belum ada lab</h3>
                    <p className="mb-0 text-muted">Tambahkan lab melalui formulir di samping.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">Nama Lab</th>
                          <th scope="col">Ruangan</th>
                          <th scope="col">Jurusan</th>                          
                          <th className="text-end" scope="col">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {lab.map((lab) => (
                          <tr key={lab.id}>
                            <td>
                              <p className="d-block">{lab.nama_lab}</p>                            
                            </td>
                            <td>
                              <p className="d-block">{lab.nama_ruangan}</p>
                            </td>
                            <td>
                              <p className="d-block">{lab.nama_jurusan}</p>
                              <span className="small text-muted">{lab.singkatan}</span>                              
                            </td>
                            <td className="text-end text-nowrap">
                              <button
                                className="btn btn-outline-primary btn-sm me-1"
                                onClick={() => beginEdit(lab)}
                                type="button"
                              >
                                Ubah
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"                                
                                onClick={() => handleDelete(lab)}                                
                                type="button"
                              >
                                {deletingId === lab.id ? "Menghapus..." : "Hapus"}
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
                  {editingId === null ? "lab baru" : "Edit data"}
                </p>
                <h2 className="h4 mb-4 fw-bold">
                  {editingId === null ? "Tambah lab" : "Ubah lab"}
                </h2>

                <div className="mb-3">
                  <label className="form-label" htmlFor="nama_lab">Nama Lab</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="nama_lab"
                    onChange={(event) => setForm({ ...form, nama_lab: event.target.value })}
                    required
                    type="text"                                        
                    value={form.nama_lab}
                  />
                </div>                

                <div className="mb-3">
                  <label className="form-label" htmlFor="ruangan">Ruangan</label>
                  <select
                    className="form-select"
                    id="ruangan"
                    onChange={(event) => setForm({ ...form, id_ruangan: event.target.value })}
                    required
                    value={form.id_ruangan}
                  >
                    <option value="">Pilih Jurusan</option>
                    {ruangan.map((ruangan) => (
                      <option key={ruangan.id} value={ruangan.id}>{ruangan.nama_ruangan}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="jurusan">Jurusan</label>
                  <select
                    className="form-select"
                    id="jurusan"
                    onChange={(event) => setForm({ ...form, id_jurusan: event.target.value })}
                    required
                    value={form.id_jurusan}
                  >
                    <option value="">Pilih Jurusan</option>
                    {jurusan.map((jurusan) => (
                      <option key={jurusan.id} value={jurusan.id}>{jurusan.nama_jurusan}</option>
                    ))}
                  </select>
                </div>                
                
                <div className="d-flex justify-content-end gap-2">
                  {editingId !== null && (
                    <button className="btn btn-outline-secondary" onClick={resetForm} type="button">
                      Batal
                    </button>
                  )}
                  <button className="btn btn-success" type="submit">
                    {saving ? "Menyimpan..." : editingId === null ? "Tambah lab" : "Simpan perubahan"}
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

export default LabCrud;