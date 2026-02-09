const express = require("express");
const router = express.Router();

const peminjaman = require("../controllers/peminjamanController");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

// USER
router.post("/ajukan", auth, role("user"), peminjaman.ajukan);
router.get("/saya", auth, role("user"), peminjaman.milikSaya);

// PETUGAS / ADMIN
router.get("/semua", auth, role("admin","petugas"), peminjaman.semua);
router.put("/setujui/:id", auth, role("admin","petugas"), peminjaman.setujui);
router.put("/tolak/:id", auth, role("admin","petugas"), peminjaman.tolak);

module.exports = router;
