const db = require("./db");

// Mengambil semua user (Hanya kolom yang ada di DB)
exports.selectUsers = (callback) => {
    db.query("SELECT id, username, role FROM users", callback);
};

// Mengambil user berdasarkan ID
exports.selectUserById = (id, callback) => {
    db.query(
        "SELECT id, username, role FROM users WHERE id=?",
        [id],
        callback
    );
};

// Menambah user baru (Tanpa nama & email)
exports.insertUser = (username, password, role, callback) => {
    db.query(
        "INSERT INTO users (username, password, role) VALUES (?, ?, ?)",
        [username, password, role],
        callback
    );
};

// Update data user
exports.updateUser = (id, username, password, role, callback) => {
    // Jika password diupdate, gunakan query ini
    if (password) {
        db.query(
            "UPDATE users SET username=?, password=?, role=? WHERE id=?",
            [username, password, role, id],
            callback
        );
    } else {
        // Jika password tidak diupdate
        db.query(
            "UPDATE users SET username=?, role=? WHERE id=?",
            [username, role, id],
            callback
        );
    }
};

// Menghapus user
exports.deleteUser = (id, callback) => {
    db.query("DELETE FROM users WHERE id=?", [id], callback);
};

// Mencari berdasarkan username (Perbaikan typo ysername -> username)
exports.findByUsername = (username, callback) => {
    db.query(
        "SELECT * FROM users WHERE username=?",
        [username],
        callback
    );
};