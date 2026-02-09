import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");
  const nav = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Isi username & password");
      return;
    }

    localStorage.setItem("role", role);
    localStorage.setItem("user", username);

    if (role === "admin") nav("/dashboard");
    if (role === "petugas") nav("/peminjaman");
    if (role === "peminjam") nav("/peminjam");
  };

  return (
    <div className="login-wrapper">
      <form className="login-card" onSubmit={handleLogin}>
        <h2>Login</h2>

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="admin">Admin</option>
          <option value="petugas">Petugas</option>
          <option value="peminjam">Peminjam</option>
        </select>

        <button type="submit">Login</button>
      </form>
    </div>
  );
}
