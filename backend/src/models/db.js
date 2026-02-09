const db = require("mysql2");
const koneksi = db.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "peminjaman_alat",
});
koneksi.connect((err) => {
    if (err) {
        console.error("Error waktu konek ke database", err.stack);
        return;
    }
    console.log("berhasil konek ke database peminjaman");
});
module.exports = koneksi;