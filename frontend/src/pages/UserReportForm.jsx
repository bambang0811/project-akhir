import { useState } from "react";
import { addReport } from "../services/reportServices.js";

export default function UserReportForm() {
    const [nama, setNama] = useState("");
    const [alamat, setAlamat] = useState("");
    const [jenis, setJenis] = useState("");
    const [foto, setFoto] = useState(null);
    const [loading, setLoading] = useState(false);

    const userId = localStorage.getItem("userId");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // If photo file chosen, use FormData and hit upload endpoint
            if (foto instanceof File) {
                const fd = new FormData();
                fd.append('nama', nama);
                fd.append('alamat', alamat);
                fd.append('jenis', jenis);
                fd.append('user_id', userId);
                fd.append('foto', foto);
                await addReport(fd);
            } else {
                await addReport({ nama, alamat, jenis, foto, user_id: userId });
            }
            alert("✅ Laporan berhasil dikirim");
            setNama("");
            setAlamat("");
            setJenis("");
            setFoto(null);
        } catch (err) {
            console.error(err);
            alert("❌ Gagal mengirim laporan");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Laporkan Sampah</h2>
            {!userId && (
                <div className="mb-4 text-sm text-red-600">Anda belum login/terdaftar. Silakan daftar terlebih dahulu.</div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama</label>
                    <input value={nama} onChange={(e)=>setNama(e.target.value)} className="w-full px-3 py-2 border rounded" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Alamat</label>
                    <input value={alamat} onChange={(e)=>setAlamat(e.target.value)} className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Sampah</label>
                    <input value={jenis} onChange={(e)=>setJenis(e.target.value)} className="w-full px-3 py-2 border rounded" />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Upload Foto (opsional)</label>
                    <input type="file" accept="image/*" onChange={(e)=>setFoto(e.target.files[0] || null)} className="w-full" />
                </div>
                <button disabled={loading || !userId} className="w-full bg-blue-600 text-white py-2 rounded">{loading? 'Mengirim...' : 'Kirim'}</button>
            </form>
        </div>
    );
}
