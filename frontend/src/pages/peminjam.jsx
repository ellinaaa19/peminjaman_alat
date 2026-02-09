import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./table.css";

export default function Peminjam() {
  const [alat, setAlat] = useState([]);
  const [form, setForm] = useState({ id_alat: "", tgl_pinjam: "", tgl_kembali: "" });

  const loadAlat = () => {
    fetch("http://localhost:3000/alat/semua", {
      headers: { "Authorization": "Bearer " + localStorage.token }
    })
      .then(res => res.json())
      .then(setAlat);
  };

  useEffect(loadAlat, []);

  const ajukanPinjam = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:3000/peminjaman/tambah", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.token
      },
      body: JSON.stringify(form)
    });

    if (res.ok) {
      alert("Pengajuan berhasil dikirim! Menunggu persetujuan admin.");
      setForm({ id_alat: "", tgl_pinjam: "", tgl_kembali: "" });
    } else {
      alert("Gagal mengajukan pinjaman");
    }
  };

  return (
    <Layout>
      <h1>Ajukan Peminjaman Alat</h1>

      <div className="card" style={{ marginBottom: "20px", padding: "20px" }}>
        <form onSubmit={ajukanPinjam} style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
          <select 
            required
            value={form.id_alat}
            onChange={e => setForm({...form, id_alat: e.target.value})}
            style={{ padding: "8px", borderRadius: "4px", flex: "1" }}
          >
            <option value="">-- Pilih Alat --</option>
            {alat.map(a => (
              <option key={a.id} value={a.id}>{a.nama_alat} ({a.stok} tersedia)</option>
            ))}
          </select>

          <input 
            type="date" 
            required
            value={form.tgl_pinjam}
            onChange={e => setForm({...form, tgl_pinjam: e.target.value})}
            style={{ padding: "8px", borderRadius: "4px" }}
          />

          <input 
            type="date" 
            required
            value={form.tgl_kembali}
            onChange={e => setForm({...form, tgl_kembali: e.target.value})}
            style={{ padding: "8px", borderRadius: "4px" }}
          />

          <button type="submit" className="badge success" style={{ border: "none", cursor: "pointer", padding: "10px 20px" }}>
            Kirim Pengajuan
          </button>
        </form>
      </div>

      <h1>Daftar Alat Tersedia</h1>
      <div className="card">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Alat</th>
              <th>Deskripsi</th>
              <th>Stok</th>
            </tr>
          </thead>
          <tbody>
            {alat.map((a, i) => (
              <tr key={a.id}>
                <td>{i + 1}</td>
                <td>{a.nama_alat}</td>
                <td>{a.deskripsi || "-"}</td>
                <td>
                   <span className="badge success">{a.stok}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}