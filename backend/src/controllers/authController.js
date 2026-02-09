const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const login = (req, res) => {
    const { username, password } = req.body;

    User.findByUsername(username, async (err, rows) => {
        if (err || rows.length === 0) {
            return res.status(401).json({
                message: "User tidak ditemukan"
            });
        }

        const user = rows[0];

        const cocok = await bcrypt.compare(password, user.password);

        if (!cocok) {
            return res.status(401).json({
                message: "Password salah"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                nama: user.nama,
                role: user.role
            },
            "SECRET_UKK",
            { expiresIn: "8h" }
        );

        res.json({
            message: "Login berhasil",
            token
        });
    });
};

module.exports = { login };
