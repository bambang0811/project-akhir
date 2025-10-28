import { useEffect, useState } from "react";
import { getReports, updateReportStatus } from "../services/reportServices.js";
import { useAuth } from "../contexts/AuthContext";

export default function Home() {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedReport, setSelectedReport] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await getReports();
                setData(res);
            } catch (err) {
                console.error("Error fetching reports:", err);
                setError("Gagal memuat data laporan.");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleStatusUpdate = async (reportId, newStatus) => {
        try {
            await updateReportStatus(reportId, newStatus);
            // Update local state
            setData(prevData =>
                prevData.map(item =>
                    item.id === reportId ? { ...item, status: newStatus } : item
                )
            );
            alert(`Status laporan berhasil diupdate menjadi ${newStatus}`);
        } catch (err) {
            console.error("Error updating status:", err);
            alert("Gagal mengupdate status laporan");
        }
    };

    if (loading) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="ml-2 text-gray-600">Memuat data...</span>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="text-center py-8">
                    <div className="text-red-500 text-4xl mb-4">⚠️</div>
                    <p className="text-gray-700">{error}</p>
                </div>
            </div>
        );
    }

    // Modal untuk detail laporan
    const ReportDetailModal = ({ report, onClose }) => {
        if (!report) return null;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-semibold text-gray-800">Detail Laporan</h3>
                            <button
                                onClick={onClose}
                                className="text-gray-500 hover:text-gray-700 text-2xl"
                            >
                                ×
                            </button>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Nama</label>
                                <p className="mt-1 text-gray-900">{report.nama}</p>
                            </div>

                            {report.alamat && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Alamat</label>
                                    <p className="mt-1 text-gray-900">{report.alamat}</p>
                                </div>
                            )}

                            {report.jenis && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Jenis</label>
                                    <p className="mt-1 text-gray-900">{report.jenis}</p>
                                </div>
                            )}

                            <div>
                                <label className="block text-sm font-medium text-gray-700">Status</label>
                                <span
                                    className={`inline-block px-2 py-1 text-xs font-semibold rounded-full mt-1 ${
                                        report.status === "Menunggu"
                                            ? "bg-yellow-100 text-yellow-800"
                                            : report.status === "Proses"
                                            ? "bg-blue-100 text-blue-800"
                                            : report.status === "Selesai"
                                            ? "bg-green-100 text-green-800"
                                            : "bg-yellow-100 text-yellow-800"
                                    }`}
                                >
                                    {report.status || "Menunggu"}
                                </span>
                            </div>

                            {report.created_at && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Tanggal Dibuat</label>
                                    <p className="mt-1 text-gray-900">{new Date(report.created_at).toLocaleString('id-ID')}</p>
                                </div>
                            )}

                            {report.foto && (
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Foto</label>
                                    <img
                                        src={`http://localhost:4000${report.foto}`}
                                        alt="Foto laporan"
                                        className="max-w-full h-auto rounded-lg border"
                                        onError={(e) => {
                                            e.target.src = '/placeholder-image.png';
                                            e.target.alt = 'Foto tidak tersedia';
                                        }}
                                    />
                                </div>
                            )}

                            {user?.role === 'admin' && (
                                <div className="flex gap-2 pt-4 border-t">
                                    <button
                                        onClick={() => {
                                            handleStatusUpdate(report.id, 'Proses');
                                            onClose();
                                        }}
                                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
                                        disabled={report.status === 'Proses' || report.status === 'Selesai'}
                                    >
                                        Set Proses
                                    </button>
                                    <button
                                        onClick={() => {
                                            handleStatusUpdate(report.id, 'Selesai');
                                            onClose();
                                        }}
                                        className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
                                        disabled={report.status === 'Selesai'}
                                    >
                                        Set Selesai
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Daftar Laporan</h2>
                {data.length === 0 ? (
                    <div className="text-center py-8">
                        <div className="text-gray-400 text-4xl mb-4">📋</div>
                        <p className="text-gray-600">Belum ada laporan yang tersedia.</p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {data.map((item) => (
                            <div
                                key={item.id}
                                className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition duration-200"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex-1">
                                        <h3 className="font-medium text-gray-800">{item.nama}</h3>
                                        {item.alamat && (
                                            <p className="text-sm text-gray-600">Alamat: {item.alamat}</p>
                                        )}
                                        {item.jenis && (
                                            <p className="text-sm text-gray-600">Jenis: {item.jenis}</p>
                                        )}
                                        {item.created_at && (
                                            <p className="text-xs text-gray-500">Dibuat: {new Date(item.created_at).toLocaleDateString('id-ID')}</p>
                                        )}
                                    </div>
                                    <div className="text-right flex flex-col items-end gap-2">
                                        {user?.role === 'admin' && (
                                            <button
                                                onClick={() => setSelectedReport(item)}
                                                className="px-3 py-1 text-xs bg-gray-500 text-white rounded hover:bg-gray-600 mb-2"
                                            >
                                                Lihat Detail
                                            </button>
                                        )}
                                        <span
                                            className={`inline-block px-2 py-1 text-xs font-semibold rounded-full ${
                                                item.status === "Menunggu"
                                                    ? "bg-yellow-100 text-yellow-800"
                                                    : item.status === "Proses"
                                                    ? "bg-blue-100 text-blue-800"
                                                    : item.status === "Selesai"
                                                    ? "bg-green-100 text-green-800"
                                                    : "bg-yellow-100 text-yellow-800"
                                            }`}
                                        >
                                            {item.status || "Menunggu"}
                                        </span>
                                        {user?.role === 'admin' && (
                                            <div className="flex gap-1">
                                                <button
                                                    onClick={() => handleStatusUpdate(item.id, 'Proses')}
                                                    className="px-2 py-1 text-xs bg-blue-500 text-white rounded hover:bg-blue-600"
                                                    disabled={item.status === 'Proses' || item.status === 'Selesai'}
                                                >
                                                    Proses
                                                </button>
                                                <button
                                                    onClick={() => handleStatusUpdate(item.id, 'Selesai')}
                                                    className="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
                                                    disabled={item.status === 'Selesai'}
                                                >
                                                    Selesai
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <ReportDetailModal
                report={selectedReport}
                onClose={() => setSelectedReport(null)}
            />
        </>
    );
}
