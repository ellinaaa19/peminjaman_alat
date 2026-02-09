import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./table.css";

export default function Alat() {
  const [data, setData] = useState([]);

  const [form, setForm] = useState({
    nama_alat: "",
    deskripsi: "",
    stok: "",
    kategori_id: ""
  });


  const loadAlat = () => {
    fetch("http://localhost:3000/api/alat", {
      headers: {
        Authorization: "Bearer " + localStorage.token
      }
    })
      .then(res => res.json())
      .then(r => setData(Array.isArray(r) ? r : []))
      .catch(err => console.error("Gagal load alat:", err));
  };

  useEffect(() => {
    loadAlat();
  }, []);

  
  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/api/alat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.token
      },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      alert("Alat berhasil ditambahkan");
      setForm({
        nama_alat: "",
        deskripsi: "",
        stok: "",
        kategori_id: ""
      });
      loadAlat();
    } else {
      const err = await res.json();
      alert("Gagal: " + (err.message || "tidak bisa simpan"));
    }
  };

  
  return (
    <Layout>
      <h1>Manajemen Alat</h1>

      <div className="card form-card">
        <h3>Tambah Alat Baru</h3>

        <form onSubmit={handleSubmit} className="form-grid">
          <input
            type="text"
            placeholder="Nama Alat"
            value={form.nama_alat}
            onChange={e => setForm({ ...form, nama_alat: e.target.value })}
            required
          />

          <select
            value={form.kategori_id}
            onChange={e => setForm({ ...form, kategori_id: e.target.value })}
            required
          >
            <option value="">-- Pilih Kategori --</option>
            <option value="1">Elektronik</option>
            <option value="2">Pertukangan</option>
            <option value="3">Medis</option>
            <option value="4">Lainnya</option>
          </select>

          <input
            type="number"
            placeholder="Stok"
            value={form.stok}
            onChange={e => setForm({ ...form, stok: e.target.value })}
            required
          />

          <input
            type="text"
            placeholder="Deskripsi"
            value={form.deskripsi}
            onChange={e => setForm({ ...form, deskripsi: e.target.value })}
          />

          <button type="submit" className="btn-primary">
            Simpan Alat
          </button>
        </form>
      </div>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Alat</th>
              <th>Kategori</th>
              <th>Deskripsi</th>
              <th>Stok</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((d, i) => (
                <tr key={`${d.id}-${i}`}>
                  <td>{i + 1}</td>
                  <td>{d.nama_alat}</td>

                  <td>
                    <span className="badge gray">
                      {d.nama_kategori || "-"}
                    </span>
                  </td>

                  <td>{d.deskripsi || "-"}</td>
                  <td>{d.stok}</td>

                  <td>
                    <span
                      className={
                        d.stok > 0 ? "badge success" : "badge danger"
                      }
                    >
                      {d.stok > 0 ? "Tersedia" : "Habis"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty">
                  Data Kosong
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}
