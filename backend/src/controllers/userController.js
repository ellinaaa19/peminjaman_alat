const User = require("../models/user");
const bcrypt = require("bcrypt");



const index = (req, res) => {
    User.selectUsers((err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Data user kosong"
            });
        }

        res.status(200).json(result);
    });
};



const storeUser = async (req, res) => {
    try {
        const { username, password, role } = req.body;

        if ( !username || !password || !role) {
            return res.status(400).json({
                message: "Semua field wajib diisi"
            });
        }

        const hash = await bcrypt.hash(password, 10);

        User.insertUser( username, hash, role, (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: "User berhasil dibuat",
                userId: result.insertId
            });
        });

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};



const showUser = (req, res) => {
    const { id } = req.params;

    User.selectUserById(id, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "User tidak ditemukan"
            });
        }

        res.status(200).json(result[0]);
    });
};



const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { nama, username, email, password, role } = req.body;

        let hash = null;

        if (password) {
            hash = await bcrypt.hash(password, 10);
        }

        User.updateUser(
            id,
            nama,
            username,
            email,
            hash,
            role,
            (err, result) => {
                if (err) {
                    return res.status(500).json({ error: err.message });
                }

                res.status(200).json({
                    message: "Data user berhasil diupdate"
                });
            }
        );

    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};



const destroyUser = (req, res) => {
    const { id } = req.params;

    User.deleteUser(id, (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(200).json({
            message: "User berhasil dihapus"
        });
    });
};


module.exports = {
    index,
    storeUser,
    showUser,
    updateUser,
    destroyUser
};
