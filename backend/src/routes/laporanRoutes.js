import express from "express";
import db from "../config/db.js";
import multer from "multer";
import path from "path";
import fs from "fs";
import { authenticateToken } from "../middleware/auth.js";

const router = express.Router();

// ensure uploads folder exists
const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const unique = Date.now() + '-' + Math.round(Math.random()*1e9);
        cb(null, unique + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// GET semua data laporan
router.get("/", (req, res) => {
    const { userId } = req.query;
    let query = "SELECT * FROM laporan";
    const params = [];
    if (userId) {
        query += " WHERE user_id = ?";
        params.push(userId);
    }
    query += " ORDER BY created_at DESC";

    db.query(query, params, (error, results) => {
        if (error) {
            return res.status(500).json({ message: "Error", error });
        }
        res.json(results);
    });
});

// PUT update status laporan (untuk admin)
router.put("/:id/status", authenticateToken, (req, res) => {
    const { id } = req.params;
    const { status } = req.body; // status: 'Menunggu', 'Proses', 'Selesai'

    const query = "UPDATE laporan SET status = ? WHERE id = ?";
    db.query(query, [status, id], (error, results) => {
        if (error) {
            console.error("Update status error:", error);
            return res.status(500).json({ message: "Update Error", error });
        }
        if (results.affectedRows === 0) {
            return res.status(404).json({ message: "Laporan tidak ditemukan" });
        }
        res.json({ message: "Status laporan berhasil diupdate!" });
    });
});

// POST tambah data laporan
// Accept JSON POSTS as before
router.post("/", authenticateToken, (req, res) => {
    const { nama, alamat, jenis, foto, user_id } = req.body;
    const query = "INSERT INTO laporan (nama, alamat, jenis, foto, user_id) VALUES (?, ?, ?, ?, ?)";
    db.query(query, [nama || null, alamat || null, jenis || null, foto || null, user_id || null], (error, results) => {
        if (error) {
            console.error("Insert laporan error:", error);
            return res.status(500).json({ message: "Insert Error", error });
        }
        res.json({ message: "Data berhasil ditambahkan!", insertId: results.insertId });
    });
});

// Upload endpoint accepting multipart/form-data with field 'foto'
router.post("/upload", authenticateToken, upload.single('foto'), (req, res) => {
    const { nama, alamat, jenis, user_id } = req.body;
    const file = req.file;
    const fotoPath = file ? `/uploads/${file.filename}` : null;
    const query = "INSERT INTO laporan (nama, alamat, jenis, foto, user_id) VALUES (?, ?, ?, ?, ?)";
    db.query(query, [nama || null, alamat || null, jenis || null, fotoPath, user_id || null], (error, results) => {
        if (error) {
            console.error("Insert laporan (upload) error:", error);
            return res.status(500).json({ message: "Insert Error", error });
        }
        res.json({ message: "Data berhasil ditambahkan!", insertId: results.insertId, foto: fotoPath });
    });
});

export default router;