import express from "express";
import cors from "cors";
import laporanRoutes from "./src/routes/laporanRoutes.js";
import db from "./src/config/db.js";
import runMigrations from "./src/config/migrations.js";
import userRoutes from "./src/routes/userRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

// Serve uploaded files
app.use('/uploads', express.static('uploads'));

// Routes
app.use("/api/laporan", laporanRoutes);
app.use("/api/users", userRoutes);

// Run migrations to ensure tables exist
runMigrations();

app.listen(4000, () => {
    console.log("✅ Backend berjalan di http://localhost:4000");
});

