import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./table.css"; 

export default function Pengembalian() {
  const [data, setData] = useState([]);

  const load = () => {
    fetch("http://localhost:3000/peminjaman/semua", {
      headers: {
        "Authorization": "Bearer " + localStorage.token
      }
    })
      .then(res => res.json())
      .then(hasil => {
        const sedangDipinjam = hasil.filter(d => d.status === "disetujui");
        setData(sedangDipinjam);
      });
  };

  useEffect(load, []);

  const kembalikan = async (id) => {
    if (window.confirm("Apakah alat ini sudah dikembalikan?")) {
      await fetch(`http://localhost:3000/peminjaman/kembalikan/${id}`, {
        method: "PUT",
        headers: { "Authorization": "Bearer " + localStorage.token }
      });
      load(); 
    }
  };

  return (
    <Layout>
      <h1>Pengembalian Alat</h1>

      <div className="card">
        <table>
          <thead>
            <tr>
              <th>No</th>
              <th>Nama Peminjam</th>
              <th>Nama Alat</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((d, i) => (
                <tr key={d.id}>
                  <td>{i + 1}</td>
                  <td>{d.username || d.nama}</td>
                  <td>{d.nama_alat}</td>
                  <td>
                    <span className="badge warning">Dipinjam</span>
                  </td>
                  <td>
                    <button 
                      style={{ 
                        backgroundColor: "#007bff", 
                        color: "white", 
                        border: "none", 
                        padding: "6px 12px", 
                        borderRadius: "4px", 
                        cursor: "pointer" 
                      }}
                      onClick={() => kembalikan(d.id)}
                    >
                      Kembalikan Alat
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "20px" }}>
                  Tidak ada alat yang perlu dikembalikan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}