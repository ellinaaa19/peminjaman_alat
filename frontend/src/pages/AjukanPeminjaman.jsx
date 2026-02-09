import { useEffect, useState } from "react";

export default function AjukanPeminjaman() {
  const [alat, setAlat] = useState([]);
  const [form, setForm] = useState({
    alat_id: "",
    tanggal_pinjam: "",
    tanggal_kembali: "",
    keperluan: ""
  });

  useEffect(() => {
    fetch("http://localhost:3000/alat")
      .then(res => res.json())
      .then(data => setAlat(data));
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:3000/peminjaman/ajukan", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + localStorage.token
      },
      body: JSON.stringify(form)
    });

    const data = await res.json();
    alert(data.message);
  };

  return (
    <div>
      <h2>Form Pengajuan</h2>

      <form onSubmit={submit}>
        <select
          required
          onChange={e => setForm({...form, alat_id: e.target.value})}
        >
          <option value="">Pilih Alat</option>
          {alat.map(a => (
            <option key={a.id} value={a.id}>
              {a.nama_alat}
            </option>
          ))}
        </select>

        <input
          type="date"
          onChange={e => setForm({...form, tanggal_pinjam: e.target.value})}
        />

        <input
          type="date"
          onChange={e => setForm({...form, tanggal_kembali: e.target.value})}
        />

        <textarea
          placeholder="Keperluan"
          onChange={e => setForm({...form, keperluan: e.target.value})}
        />

        <button type="submit">Ajukan</button>
      </form>
    </div>
  );
}
