import { Link } from "react-router-dom";
import "./layout.css";

export default function Layout({ children }) {
  const role = localStorage.getItem("role");

  const menuByRole = {
    admin: [
      { to: "/dashboard", label: "Dashboard" },
      { to: "/kategori", label: "Kategori" },
      { to: "/alat", label: "Data Alat" },
      { to: "/peminjaman", label: "Peminjaman" },
      { to: "/pengembalian", label: "Pengembalian" },
    ],

    petugas: [
      { to: "/alat", label: "" },
      { to: "/peminjaman", label: "Input Peminjaman" },
      { to: "/pengembalian", label: "Pengembalian" },
    ],

    peminjam: [
      { to: "/pinjam", label: "Pinjam Alat" },
      { to: "/riwayat", label: "Riwayat Peminjaman" },
    ],
  };

  const menus = menuByRole[role] || [];

  return (
    <div className="layout">
      <aside className="sidebar">
        <h3>{role?.toUpperCase()}</h3>

        {menus.map((m, i) => (
          <Link key={i} to={m.to} className="menu">
            {m.label}
          </Link>
        ))}

        <Link to="/" className="menu logout">Logout</Link>
      </aside>

      <main className="content">
        {children}
      </main>
    </div>
  );
}
