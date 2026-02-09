const db = require("../models/db");

exports.ajukan = (req,res)=>{
  const data = {
    user_id: req.user.id,
    alat_id: req.body.alat_id,
    tanggal_pinjam: req.body.tanggal_pinjam,
    tanggal_kembali: req.body.tanggal_kembali,
    keperluan: req.body.keperluan
  };

  db.query("INSERT INTO peminjaman SET ?", data, (err,result)=>{
    if(err) return res.status(500).json(err);
    res.json({message:"Pengajuan berhasil dikirim"});
  });
};

exports.milikSaya = (req,res)=>{
  db.query(
    "SELECT * FROM peminjaman WHERE user_id=?",
    [req.user.id],
    (err,result)=>{
      if(err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

exports.semua = (req,res)=>{
  db.query(
    `SELECT p.*, u.nama, a.nama_alat
     FROM peminjaman p
     JOIN user u ON p.user_id=u.id
     JOIN alat a ON p.alat_id=a.id`,
    (err,result)=>{
      if(err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

exports.setujui = (req,res)=>{
  db.query(
    "UPDATE peminjaman SET status='disetujui', disetujui_oleh=? WHERE id=?",
    [req.user.id, req.params.id],
    (err)=>{
      if(err) return res.status(500).json(err);
      res.json({message:"Peminjaman disetujui"});
    }
  );
};

exports.tolak = (req,res)=>{
  db.query(
    "UPDATE peminjaman SET status='ditolak', disetujui_oleh=? WHERE id=?",
    [req.user.id, req.params.id],
    (err)=>{
      if(err) return res.status(500).json(err);
      res.json({message:"Peminjaman ditolak"});
    }
  );
};
