import { useEffect, useState } from "react";
import { getUser } from "../services/userServices.js";

export default function UserPoints() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem("userId");

    useEffect(() => {
        const fetch = async () => {
            if (!userId) return setLoading(false);
            try {
                const res = await getUser(userId);
                setUser(res);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetch();
    }, [userId]);

    if (!userId) return <div className="bg-white p-6 rounded">Silakan daftar/login untuk melihat poin.</div>;
    if (loading) return <div className="bg-white p-6 rounded">Memuat...</div>;

    return (
        <div className="bg-white p-6 rounded max-w-md mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Poin Saya</h2>
            <div className="text-center">
                <div className="text-4xl font-bold text-green-600">{user?.points ?? 0}</div>
                <p className="text-gray-600">Poin yang bisa ditukarkan dengan hadiah.</p>
            </div>
        </div>
    );
}
