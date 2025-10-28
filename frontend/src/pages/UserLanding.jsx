import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function UserLanding() {
    const { user } = useAuth();

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Selamat Datang, {user?.nama || ''}</h2>
            <p className="text-gray-600 mb-4">Gunakan menu di bawah untuk mengelola laporan Anda.</p>

            <div className="space-y-3">
                <Link to="/user/report" className="block w-full text-left bg-blue-500 text-white py-3 px-4 rounded-md hover:bg-blue-600 transition duration-200">📤 Laporkan Sampah</Link>
                <Link to="/user/status" className="block w-full text-left bg-green-500 text-white py-3 px-4 rounded-md hover:bg-green-600 transition duration-200">📋 Status Laporan</Link>
                <Link to="/user/points" className="block w-full text-left bg-yellow-500 text-white py-3 px-4 rounded-md hover:bg-yellow-600 transition duration-200">💰 Poin Saya</Link>
                <Link to="/user/schedule" className="block w-full text-left bg-purple-500 text-white py-3 px-4 rounded-md hover:bg-purple-600 transition duration-200">🗓️ Jadwal</Link>
                <Link to="/user/locations" className="block w-full text-left bg-red-500 text-white py-3 px-4 rounded-md hover:bg-red-600 transition duration-200">📍 Lokasi Bank Sampah</Link>
            </div>
        </div>
    );
}
