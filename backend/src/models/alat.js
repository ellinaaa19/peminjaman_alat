const db = require("./db");



exports.selectAlat = (callback) => {
    db.query(`
        SELECT alat.*, kategori.nama_kategori
        FROM alat
        LEFT JOIN kategori 
        ON alat.kategori_id = kategori.id
        ORDER BY alat.id DESC
    `, callback);
};



exports.selectAlatById = (id, callback) => {
    db.query(
        "SELECT * FROM alat WHERE id=?",
        [id],
        callback
    );
};



exports.insertAlat = (data, callback) => {
    db.query(
        "INSERT INTO alat SET ?",
        data,
        callback
    );
};



exports.updateAlat = (id, data, callback) => {
    db.query(
        "UPDATE alat SET ? WHERE id=?",
        [data, id],
        callback
    );
};


exports.getAlat = (req, res) => {
    db.query("SELECT * FROM alat", (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(result);
    });
};
exports.deleteAlat = (id, callback) => {
    db.query(
        "DELETE FROM alat WHERE id=?",
        [id],
        callback
    );
};
