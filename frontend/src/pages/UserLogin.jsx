import { useState } from "react";
import { loginUser } from "../services/userServices.js";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function UserLogin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await loginUser({ email: username, password });
            login({ userId: res.userId, role: res.role }, res.token);
            alert('✅ Login berhasil');
            navigate('/user');
        } catch (err) {
            alert(err.message || 'Gagal login');
        } finally { setLoading(false); }
    };

    return (
        <div className="bg-white p-6 rounded max-w-md mx-auto">
            <h2 className="text-xl font-semibold mb-4">Login Pengguna</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
                <input type="text" placeholder="Username" value={username} onChange={e=>setUsername(e.target.value)} className="w-full px-3 py-2 border" required />
                <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} className="w-full px-3 py-2 border" required />
                <button disabled={loading} className="w-full bg-blue-600 text-white py-2 rounded">{loading? 'Masuk...' : 'Masuk'}</button>
            </form>
        </div>
    );
}
