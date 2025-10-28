import express from "express";
import db from "../config/db.js";
import crypto from "crypto";
import jwt from "jsonwebtoken";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "dev_jwt_secret";

// Register user (returns token)
router.post("/register", (req, res) => {
    const { nama, email, password } = req.body;
    if (!nama || !email || !password) {
        return res.status(400).json({ message: "Nama, email, dan password diperlukan" });
    }

    // Hash password: store salt:hash
    const salt = crypto.randomBytes(16).toString("hex");
    const derived = crypto.scryptSync(password, salt, 64).toString("hex");
    const password_hash = `${salt}:${derived}`;

    const query = "INSERT INTO users (nama, email, password_hash) VALUES (?, ?, ?)";
    db.query(query, [nama, email, password_hash], (err, results) => {
        if (err) {
            console.error("Error inserting user:", err);
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({ message: "Email sudah terdaftar" });
            }
            return res.status(500).json({ message: "Insert Error", error: err });
        }
        const payload = { userId: results.insertId, role: "user" };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
        res.json({ message: "Registrasi berhasil", userId: results.insertId, token });
    });
});

// Login user
router.post("/login", (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: "Email dan password diperlukan" });

    // Special handling for default admin and user accounts
    if (email === "admin" && password === "admin123") {
        const payload = { userId: 1, role: "admin" };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
        return res.json({ message: "Login berhasil", userId: 1, token, role: "admin" });
    }

    if (email === "user" && password === "user123") {
        const payload = { userId: 2, role: "user" };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
        return res.json({ message: "Login berhasil", userId: 2, token, role: "user" });
    }

    const query = "SELECT id, nama, email, password_hash, role FROM users WHERE email = ? LIMIT 1";
    db.query(query, [email], (err, results) => {
        if (err) {
            console.error("Error fetching user for login:", err);
            return res.status(500).json({ message: "Error", error: err });
        }
        if (!results || results.length === 0) return res.status(401).json({ message: "Email atau password salah" });

        const user = results[0];
        const [salt, storedHash] = user.password_hash.split(":");
        const derived = crypto.scryptSync(password, salt, 64).toString("hex");
        if (derived !== storedHash) return res.status(401).json({ message: "Email atau password salah" });

        const payload = { userId: user.id, role: user.role };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "7d" });
        res.json({ message: "Login berhasil", userId: user.id, token });
    });
});

// Get user by id
router.get("/:id", (req, res) => {
    const id = req.params.id;
    const query = "SELECT id, nama, email, role, points, created_at FROM users WHERE id = ?";
    db.query(query, [id], (err, results) => {
        if (err) {
            console.error("Error fetching user:", err);
            return res.status(500).json({ message: "Error", error: err });
        }
        if (results.length === 0) return res.status(404).json({ message: "User tidak ditemukan" });
        res.json(results[0]);
    });
});

export default router;
