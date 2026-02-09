const express = require("express");
const router = express.Router();

// Import controller yang isinya ajukan, milikSaya, dll tadi
const peminjaman = require("../controllers/peminjamanController");

// Import middleware keamanan
const auth = require("../middleware/auth");
const role = require("../middleware/role");

// --- SEMUA ROUTE DI BAWAH INI KHUSUS UNTUK USER ---

// 1. Endpoint untuk mengajukan peminjaman
// URL: POST /api/peminjam/ajukan
router.post("/ajukan", auth, role("user"), peminjaman.ajukan);

// 2. Endpoint untuk melihat riwayat pinjaman sendiri
// URL: GET /api/peminjam/saya
router.get("/saya", auth, role("user"), peminjaman.milikSaya);

module.exports = router;