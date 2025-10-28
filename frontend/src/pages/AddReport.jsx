import { useState } from "react";
import { addReport } from "../services/reportServices.js";

export default function AddReport() {
    const [nama, setNama] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await addReport({ nama });
            alert("✅ Berhasil menambah laporan!");
            setNama("");
        } catch (error) {
            console.error("Error adding report:", error);
            alert("❌ Gagal menambah laporan. Silakan coba lagi.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Tambah Laporan Baru</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="nama" className="block text-sm font-medium text-gray-700 mb-1">
                        Nama Laporan
                    </label>
                    <input
                        id="nama"
                        type="text"
                        placeholder="Masukkan nama laporan"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
                >
                    {loading ? "Menyimpan..." : "Simpan Laporan"}
                </button>
            </form>
        </div>
    );
}
