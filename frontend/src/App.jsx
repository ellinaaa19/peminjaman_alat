import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import Peminjaman from "./pages/peminjaman";
import Alat from "./pages/alat";
import Kategori from "./pages/kategori"

import Pengembalian from "./pages/Pengembalian";
import Peminjam from "./pages/peminjam";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/peminjaman" element={<Peminjaman />} />
        <Route path="/kategori" element={<Kategori />}/>
        <Route path="/pengembalian" element={<Pengembalian />} />
        <Route path="/peminjaman" element={<Peminjaman />} />
        <Route path="/peminjam" element={<Peminjam />}/>

        <Route path="/alat" element={<Alat />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
