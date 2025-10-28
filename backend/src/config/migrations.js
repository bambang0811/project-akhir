import db from "./db.js";

export default function runMigrations() {
    // Buat tabel users jika belum ada (dengan kolom points)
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

    // Buat tabel laporan dengan relasi ke users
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
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `;

    db.query(usersTable, (err) => {
        if (err) {
            console.error("❌ Gagal menjalankan migration users:", err);
        } else {
            console.log("✅ Tabel 'users' siap (atau sudah ada).");
            // Insert default admin user
            const insertAdmin = `
            INSERT IGNORE INTO users (nama, email, password_hash, role, points)
            VALUES ('Admin', 'admin', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'admin', 0);
            `;
            db.query(insertAdmin, (err) => {
                if (err) {
                    console.error("❌ Gagal insert admin:", err);
                } else {
                    console.log("✅ Admin user siap.");
                }
            });

            // Insert default user
            const insertUser = `
            INSERT IGNORE INTO users (nama, email, password_hash, role, points)
            VALUES ('User', 'user', '$2b$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'user', 0);
            `;
            db.query(insertUser, (err) => {
                if (err) {
                    console.error("❌ Gagal insert user:", err);
                } else {
                    console.log("✅ Default user siap.");
                }
            });
        }
    });

    db.query(laporanTable, (err) => {
        if (err) {
            console.error("❌ Gagal menjalankan migration laporan:", err);
        } else {
            console.log("✅ Tabel 'laporan' siap (atau sudah ada).");
        }
    });
}
