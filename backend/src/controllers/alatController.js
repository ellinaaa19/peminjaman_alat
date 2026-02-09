const Alat = require("../models/alat");


const index = (req, res) => {
    Alat.selectAlat((err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Data alat kosong"
            });
        }

        res.status(200).json(result);
    });
};



const show = (req, res) => {
    const { id } = req.params;

    Alat.selectAlatById(id, (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "Alat tidak ditemukan"
            });
        }

        res.status(200).json(result[0]);
    });
};


const store = (req, res) => {
    const {
        nama_alat,
        kategori_id,
        stok,
        kondisi,
        deskripsi
    } = req.body;

    if (!nama_alat || !kategori_id || stok == null) {
        return res.status(400).json({
            message: "nama_alat, kategori_id, stok wajib diisi"
        });
    }

    const data = {
        nama_alat,
        kategori_id,
        stok,
        kondisi: kondisi || "baik",
        deskripsi: deskripsi || ""
    };

    Alat.insertAlat(data, (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(201).json({
            message: "Alat berhasil ditambahkan",
            id: result.insertId
        });
    });
};



const update = (req, res) => {
    const { id } = req.params;

    const data = req.body;

    Alat.updateAlat(id, data, (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(200).json({
            message: "Alat berhasil diupdate"
        });
    });
};



const destroy = (req, res) => {
    const { id } = req.params;

    Alat.deleteAlat(id, (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(200).json({
            message: "Alat berhasil dihapus"
        });
    });
};


module.exports = {
    index,
    show,
    store,
    update,
    destroy
};
