#!/usr/bin/env node
import db from "../config/db.js";

const usersTable = `
CREATE TABLE IF NOT EXISTS users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(150) NOT NULL,
    email VARCHAR(200) NOT NULL UNIQUE,
    password_hash VARCHAR(512) NOT NULL,
    role VARCHAR(50) NOT NULL DEFAULT 'user',
    points INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`;

const laporanTable = `
CREATE TABLE IF NOT EXISTS laporan (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nama VARCHAR(255),
    alamat VARCHAR(255),
    jenis VARCHAR(100),
    foto VARCHAR(512),
    status VARCHAR(50) DEFAULT 'Menunggu',
    tanggal_pengambilan DATE DEFAULT NULL,
    user_id INT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
`;

const alterQueries = [
    // ensure users table exists
    usersTable,
    // ensure laporan table exists
    laporanTable,
    // try to add columns (MySQL older versions don't support IF NOT EXISTS for ADD COLUMN)
    `ALTER TABLE laporan ADD COLUMN foto VARCHAR(512) DEFAULT NULL;`,
    `ALTER TABLE laporan ADD COLUMN tanggal_pengambilan DATE DEFAULT NULL;`,
    `ALTER TABLE laporan ADD COLUMN user_id INT DEFAULT NULL;`,
    `ALTER TABLE users ADD COLUMN points INT NOT NULL DEFAULT 0;`,
    `ALTER TABLE laporan ADD COLUMN created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;`,
];

async function run() {
    for (const q of alterQueries) {
        try {
            await new Promise((resolve, reject) => db.query(q, (err) => (err ? reject(err) : resolve())));
            console.log("OK:", q.split('\n')[0]);
        } catch (err) {
            // Some MySQL versions don't support IF NOT EXISTS for ADD COLUMN; ignore duplicate errors
            console.warn("Warn running query:", err.message || err);
        }
    }

    // Try to add foreign key (may fail if already exists or if column not present)
    const fkQuery = `ALTER TABLE laporan ADD CONSTRAINT fk_laporan_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL;`;
    try {
        await new Promise((resolve, reject) => db.query(fkQuery, (err) => (err ? reject(err) : resolve())));
        console.log("OK: added FK laporan.user_id -> users.id");
    } catch (err) {
        console.warn("FK add skipped or failed:", err.message || err);
    }

    console.log("Done migrations (one-shot)");
    process.exit(0);
}

run();
