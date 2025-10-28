import api from "./api.js";

export async function registerUser(data) {
    try {
        const res = await api.post("/users/register", data);
        return res.data;
    } catch (error) {
        console.error("Error registering user:", error);
        // Bubble up a friendly message but include server message if available
        const serverMsg = error.response?.data?.message;
        throw new Error(serverMsg || "Gagal registrasi. Silakan coba lagi.");
    }
}

export async function getUser(id) {
    try {
        const res = await api.get(`/users/${id}`);
        return res.data;
    } catch (error) {
        console.error("Error fetching user:", error);
        throw new Error("Gagal mengambil data pengguna.");
    }
}

export async function loginUser(credentials) {
    try {
        const res = await api.post('/users/login', credentials);
        return res.data;
    } catch (error) {
        console.error('Error logging in:', error);
        const serverMsg = error.response?.data?.message;
        throw new Error(serverMsg || 'Gagal login.');
    }
}

