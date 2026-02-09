import { useState } from "react";
import Layout from "../components/Layout";
import "./kategori.css";

const Kategori = () => {
  const [kategoriList, setKategoriList] = useState([
    { id: 1, nama: "Perkakas Tangan" },
    { id: 2, nama: "Perkakas Listrik" },
    { id: 3, nama: "Alat Ukur" },
  ]);

  const [newKategori, setNewKategori] = useState("");

  const tambahKategori = () => {
    if (newKategori.trim() === "") return;

    const nextId = kategoriList.length + 1;
    setKategoriList([
      ...kategoriList,
      { id: nextId, nama: newKategori }
    ]);

    setNewKategori("");
  };

  const hapusKategori = (id) => {
    setKategoriList(kategoriList.filter(k => k.id !== id));
  };

  return (
    <Layout>
      <div className="kategori-container">

        <div className="page-header">
          <h2>Daftar Kategori Alat</h2>
          <p>Kelola kategori alat</p>
        </div>

        <div className="card">

          <div className="kategori-input">
            <input
              type="text"
              placeholder="Tambah kategori baru"
              value={newKategori}
              onChange={(e) => setNewKategori(e.target.value)}
            />
            <button onClick={tambahKategori}>
              Tambah
            </button>
          </div>

          <ul className="kategori-list">
            {kategoriList.map((kategori) => (
              <li key={kategori.id}>
                <span>{kategori.nama}</span>
                <button
                  className="hapus-btn"
                  onClick={() => hapusKategori(kategori.id)}
                >
                  Hapus
                </button>
              </li>
            ))}
          </ul>

        </div>
      </div>
    </Layout>
  );
};

export default Kategori;
