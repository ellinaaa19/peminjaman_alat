import { Link } from "react-router-dom";
import Layout from "../components/Layout";   
import "./dashboard.css";

export default function Dashboard() {
  return (
    <Layout>
      <div className="dash-header">
        <h1>Selamat Datang 👋</h1>
        <p>Aplikasi Peminjaman Alat</p>
      </div>

      <div className="dash-stats">
        <div className="stat-card">
          <h3>Total Alat</h3>
          <p>24</p>
        </div>

        <div className="stat-card">
          <h3>Dipinjam</h3>
          <p>6</p>
        </div>

        <div className="stat-card">
          <h3>Tersedia</h3>
          <p>18</p>
        </div>
      </div>

      <div className="dash-actions">
        <div className="action-card">
          Kelola Data Alat
        </div>

        <div className="action-card">
          Kelola Peminjaman
        </div>

        <div className="action-card">
          Laporan
        </div>
      </div>

      <div className="dash-table">
        <h3>Peminjaman Terbaru</h3>

        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Alat</th>
              <th>Tanggal</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Alpian</td>
              <td>Obeng</td>
              <td>02-02-2026</td>
              <td className="status-pinjam">Dipinjam</td>
            </tr>

            <tr>
              <td>Ellina</td>
              <td>Kunci</td>
              <td>20-02-2026</td>
              <td className="status-kembali">Dikembalikan</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Layout>
  );
}

