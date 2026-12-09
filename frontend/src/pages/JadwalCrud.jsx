import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../lib/api";

const emptyForm = {
  id_ruangan: "", id_guru: "", id_kelas: "",
  id_mapel: "", hari: "", waktu_mulai: "", waktu_selesai: ""
};

function getErrorMessage(error, fallback) {
  return error.response?.data?.message || fallback;
}

function JadwalCrud({ user, onLogout }) {
  const [jadwal, setJadwal] = useState([]);
  const [ruangan, setRuangan] = useState([]);  
  const [guru, setGuru] = useState([]);
  const [kelas, setKelas] = useState([]);
  const [mapel, setMapel] = useState([]);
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
      const [jadwalResponse, ruanganResponse, guruResponse, kelasResponse, mapelResponse] = await Promise.all([
        api.get("/jadwal"),
        api.get("/ruangan"),        
        api.get("/guru"),
        api.get("/kelas"),
        api.get("/mapel"),
      ]);
      setJadwal(jadwalResponse.data.data);
      setRuangan(ruanganResponse.data.data);      
      setGuru(guruResponse.data.data);
      setKelas(kelasResponse.data.data);
      setMapel(mapelResponse.data.data);
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Data jadwal tidak dapat dimuat."));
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

  function beginEdit(jadwal) {
    setEditingId(jadwal.id);
    setForm({      
      id_ruangan: String(jadwal.id_ruangan) || "",       
      id_guru: String(jadwal.id_guru) || "",
      id_kelas: String(jadwal.id_kelas) || "",
      id_mapel: String(jadwal.id_mapel) || "",
      hari: jadwal.hari || "",
      waktu_mulai: jadwal.waktu_mulai || "",
      waktu_selesai: jadwal.waktu_selesai || "",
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
      id_ruangan: Number(form.id_ruangan),      
      id_guru: Number(form.id_guru),
      id_kelas: Number(form.id_kelas),
      id_mapel: Number(form.id_mapel),
      hari: form.hari,
      waktu_mulai: form.waktu_mulai,
      waktu_selesai: form.waktu_selesai
    };

    try {
      if (editingId === null) {
        await api.post("/jadwal", payload);
        setNotice("Jadwal berhasil ditambahkan.");
      } else {
        await api.put(`/jadwal/${editingId}`, payload);
        setNotice("Perubahan jadwal berhasil disimpan.");
      }
      resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Jadwal tidak dapat disimpan."));
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(jadwal) {  
    if (!window.confirm(`Hapus jadwal?`)) return;

    setDeletingId(jadwal.id);
    setError("");
    setNotice("");
    try {
      await api.delete(`/jadwal/${jadwal.id}`);
      setNotice(`Jadwal berhasil dihapus.`);
      if (String(editingId) === String(jadwal.id)) resetForm();
      await loadData();
    } catch (requestError) {
      setError(getErrorMessage(requestError, "Jadwal tidak dapat dihapus."));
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

      <section className="container-fluid flex-grow-1 py-4">
        <Link className="btn btn-link mb-3 px-0 text-decoration-none" to="/admin">
          &larr; Kembali ke dashboard
        </Link>
        <div className="mb-4">
          <p className="mb-2 small fw-semibold text-uppercase text-success">Contoh CRUD</p>
          <h1 className="h2 fw-bold">Kelola jadwal</h1>
          <p className="mb-0 text-muted">Tambah, ubah, dan hapus jadwal.</p>
        </div>

        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {notice && <div className="alert alert-success" role="status">{notice}</div>}

        <div className="row align-items-start g-3">
          <section className="col-12 col-lg-9" aria-labelledby="jadwal-title">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center justify-content-between gap-3 mb-3">
                  <div>
                    <p className="mb-2 small fw-semibold text-uppercase text-muted">Daftar jadwal</p>
                    <h2 className="h4 mb-0 fw-bold" id="jadwal-title">Jadwal terdaftar</h2>
                  </div>
                  <span className="badge rounded-pill bg-success-subtle px-3 py-2 text-success">
                    {jadwal.length} Jadwal
                  </span>
                </div>

                {loading ? (
                  <div className="alert alert-secondary mb-0" role="status">Memuat data jadwal...</div>
                ) : jadwal.length === 0 ? (
                  <div className="alert alert-light border mb-0 py-5 text-center">
                    <h3 className="h5">Belum ada jadwal</h3>
                    <p className="mb-0 text-muted">Tambahkan jadwal melalui formulir di samping.</p>
                  </div>
                ) : (
                  <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                      <thead>
                        <tr>
                          <th scope="col">Ruangan</th>
                          <th scope="col">Guru</th>
                          <th scope="col">Kelas</th>
                          <th scope="col">Mapel</th>
                          <th scope="col">Hari</th>
                          <th scope="col">Waktu</th>
                          <th className="text-end" scope="col">Aksi</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jadwal.map((jadwal) => (
                          <tr key={jadwal.id}>
                            <td>
                              <p className="d-block">{jadwal.nama_ruangan}</p>                
                              <span className="small text-muted">{jadwal.nama_lab ?? ""}</span>
                            </td>
                            <td>
                              <p className="d-block">{jadwal.nama_guru}</p>
                            </td>
                            <td>
                              <p className="d-block">{jadwal.kelas}</p>                                                          
                            </td>
                            <td>
                              <p className="d-block">{jadwal.nama_mapel}</p>                                                          
                            </td>
                            <td>
                              <p className="d-block">{jadwal.hari}</p>                                                          
                            </td>
                            <td>
                              <p className="d-block">{jadwal.waktu_mulai} - {jadwal.waktu_selesai}</p>                                                          
                            </td>
                            <td className="text-end text-nowrap">
                              <button
                                className="btn btn-outline-primary btn-sm me-1"
                                onClick={() => beginEdit(jadwal)}
                                type="button"
                              >
                                Ubah
                              </button>
                              <button
                                className="btn btn-outline-danger btn-sm"                                
                                onClick={() => handleDelete(jadwal)}                                
                                type="button"
                              >
                                {deletingId === jadwal.id ? "Menghapus..." : "Hapus"}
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
                  {editingId === null ? "jadwal baru" : "Edit data"}
                </p>
                <h2 className="h4 mb-4 fw-bold">
                  {editingId === null ? "Tambah jadwal" : "Ubah jadwal"}
                </h2>                

                <div className="mb-3">
                  <label className="form-label" htmlFor="ruangan">Ruangan</label>
                  <select
                    className="form-select"
                    id="ruangan"
                    onChange={(event) => setForm({ ...form, id_ruangan: event.target.value })}
                    required
                    value={form.id_ruangan}
                  >
                    <option value="">Pilih Ruangan</option>
                    {ruangan.map((ruangan) => (
                      <option key={ruangan.id} value={ruangan.id}>{ruangan.nama_ruangan}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="guru">Guru</label>
                  <select
                    className="form-select"
                    id="guru"
                    onChange={(event) => setForm({ ...form, id_guru: event.target.value })}
                    required
                    value={form.id_guru}
                  >
                    <option value="">Pilih Guru</option>
                    {guru.map((guru) => (
                      <option key={guru.id} value={guru.id}>{guru.username}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="mapel">Mata Pelajaran</label>
                  <select
                    className="form-select"
                    id="mapel"
                    onChange={(event) => setForm({ ...form, id_mapel: event.target.value })}
                    required
                    value={form.id_mapel}
                  >
                    <option value="">Pilih Mata Pelajaran</option>
                    {mapel.map((mapel) => (
                      <option key={mapel.id} value={mapel.id}>{mapel.nama_mapel}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="kelas">Kelas</label>
                  <select
                    className="form-select"
                    id="kelas"
                    onChange={(event) => setForm({ ...form, id_kelas: event.target.value })}
                    required
                    value={form.id_kelas}
                  >
                    <option value="">Pilih Kelas</option>
                    {kelas.map((kelas) => (
                      <option key={kelas.id} value={kelas.id}>{kelas.kelas}</option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="hari">Hari</label>
                  <select
                    className="form-select"
                    id="hari"
                    onChange={(event) => setForm({ ...form, hari: event.target.value })}
                    required
                    value={form.hari}
                  >
                    <option value="">Pilih Hari</option>                    
                    <option key="senin" value="senin">Senin</option>
                    <option key="selasa" value="selasa">Selasa</option>
                    <option key="rabu" value="rabu">Rabu</option>
                    <option key="kamis" value="kamis">Kamis</option>
                    <option key="jumat" value="jumat">Jumat</option>
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label" htmlFor="waktu_mulai">Waktu Mulai</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="waktu_mulai"
                    onChange={(event) => setForm({ ...form, waktu_mulai: event.target.value })}
                    required
                    type="time"                           
                    value={form.waktu_mulai}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label" htmlFor="waktu_selesai">Waktu Selesai</label>
                  <input
                    autoComplete="off"
                    className="form-control"
                    id="waktu_selesai"
                    onChange={(event) => setForm({ ...form, waktu_selesai: event.target.value })}
                    required
                    type="time"                           
                    value={form.waktu_selesai}
                  />
                </div>
                
                <div className="d-flex justify-content-end gap-2">
                  {editingId !== null && (
                    <button className="btn btn-outline-secondary" onClick={resetForm} type="button">
                      Batal
                    </button>
                  )}
                  <button className="btn btn-success" disabled={saving} type="submit">
                    {saving ? "Menyimpan..." : editingId === null ? "Tambah jadwal" : "Simpan perubahan"}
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

export default JadwalCrud;