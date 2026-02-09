const db = require("../models/db");

// Fungsi agar User bisa melihat daftar alat yang tersedia (buat diisi di dropdown)
exports.daftarAlat = (req, res) => {
  db.query("SELECT * FROM alat WHERE stok > 0", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Fungsi agar User bisa melihat history peminjamannya sendiri
exports.riwayatSaya = (req, res) => {
  const sql = `
    SELECT p.*, a.nama_alat 
    FROM peminjaman p 
    JOIN alat a ON p.alat_id = a.id 
    WHERE p.user_id = ?
    ORDER BY p.id DESC`;

  db.query(sql, [req.user.id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// Fungsi User membatalkan pengajuan (Opsional, jika status masih pending)
exports.batalkanPinjaman = (req, res) => {
  db.query(
    "DELETE FROM peminjaman WHERE id = ? AND user_id = ? AND status = 'pending'",
    [req.params.id, req.user.id],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Pengajuan dibatalkan" });
    }
  );
};