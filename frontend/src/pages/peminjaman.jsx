import { useEffect, useState } from "react";
import Layout from "../components/Layout";
import "./table.css"; 

export default function Persetujuan() {
  const [data, setData] = useState([]);

  const load = () => {
    fetch("http://localhost:3000/peminjaman/semua", {
      headers: {
        "Authorization": "Bearer " + localStorage.token
      }
    })
      .then(res => res.json())
      .then(setData);
  };

  useEffect(load, []);

  const approve = async (id) => {
    await fetch(`http://localhost:3000/peminjaman/setujui/${id}`, {
      method: "PUT",
      headers: { "Authorization": "Bearer " + localStorage.token }
    });
    load();
  };

  const reject = async (id) => {
    await fetch(`http://localhost:3000/peminjaman/tolak/${id}`, {
      method: "PUT",
      headers: { "Authorization": "Bearer " + localStorage.token }
    });
    load();
  };

  return (
    <Layout>
      <h1>Persetujuan Peminjaman</h1>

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
            {data.map((d, i) => (
              <tr key={d.id}>
                <td>{i + 1}</td>
                <td>{d.username || d.nama}</td>
                <td>{d.nama_alat}</td>
                <td>
                  <span className={
                    d.status === "pending" ? "badge warning" : 
                    d.status === "disetujui" ? "badge success" : "badge danger"
                  }>
                    {d.status}
                  </span>
                </td>
                <td>
                  {d.status === "pending" && (
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button 
                        style={{ backgroundColor: "#28a745", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                        onClick={() => approve(d.id)}
                      >
                        Setujui
                      </button>
                      <button 
                        style={{ backgroundColor: "#dc3545", color: "white", border: "none", padding: "6px 12px", borderRadius: "4px", cursor: "pointer" }}
                        onClick={() => reject(d.id)}
                      >
                        Tolak
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Layout>
  );
}