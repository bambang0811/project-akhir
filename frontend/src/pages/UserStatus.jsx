import { useEffect, useState } from "react";
import { getReportsByUser } from "../services/reportServices.js";

export default function UserStatus() {
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        const fetch = async () => {
            if (!userId) return setLoading(false);
            try {
                const res = await getReportsByUser(userId);
                setReports(res);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [userId]);

    if (!userId) {
        return <div className="bg-white p-6 rounded">Silakan daftar/login untuk melihat status laporan.</div>;
    }

    if (loading) return <div className="bg-white p-6 rounded">Memuat...</div>;

    return (
        <div className="bg-white p-6 rounded">
            <h2 className="text-xl font-semibold mb-4">Status Laporan Anda</h2>
            {reports.length === 0 ? (
                <p>Tidak ada laporan.</p>
            ) : (
                <div className="space-y-3">
                    {reports.map(r => (
                        <div key={r.id} className="border p-3 rounded">
                            <div className="flex justify-between">
                                <div>
                                    <div className="font-medium">{r.nama}</div>
                                    <div className="text-sm text-gray-600">Alamat: {r.alamat}</div>
                                    <div className="text-sm text-gray-600">Jenis: {r.jenis}</div>
                                </div>
                                <div className="text-right">
                                    <div className={`text-sm font-semibold ${
                                        r.status === "Menunggu" ? "text-yellow-600" :
                                        r.status === "Proses" ? "text-blue-600" :
                                        r.status === "Selesai" ? "text-green-600" : "text-gray-600"
                                    }`}>
                                        {r.status || "Menunggu"}
                                    </div>
                                    <div className="text-xs text-gray-500">{r.tanggal_pengambilan || '-'}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
