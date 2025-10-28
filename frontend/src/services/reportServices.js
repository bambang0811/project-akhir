import api from "./api.js";

export async function addReport(data) {
    try {
        // If data is FormData (contains file), send to upload endpoint
        if (data instanceof FormData) {
            const res = await api.post('/laporan/upload', data, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            return res.data;
        }
        // Otherwise send JSON
        const res = await api.post("/laporan", data);
        return res.data;
    } catch (error) {
        console.error("Error adding report:", error);
        throw new Error("Gagal menambahkan laporan. Silakan coba lagi.");
    }
}

export async function getReports() {
    try {
        const res = await api.get("/laporan");
        return res.data;
    } catch (error) {
        console.error("Error fetching reports:", error);
        throw new Error("Gagal memuat data laporan. Periksa koneksi backend.");
    }
}

export async function getReportsByUser(userId) {
    try {
        const res = await api.get(`/laporan?userId=${userId}`);
        return res.data;
    } catch (error) {
        console.error("Error fetching user reports:", error);
        throw new Error("Gagal memuat data laporan pengguna.");
    }
}

export async function updateReportStatus(reportId, status) {
    try {
        const res = await api.put(`/laporan/${reportId}/status`, { status });
        return res.data;
    } catch (error) {
        console.error("Error updating report status:", error);
        throw new Error("Gagal mengupdate status laporan.");
    }
}
