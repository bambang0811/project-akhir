import Home from "./pages/Home";
import AddReport from "./pages/AddReport";
import UserRegister from "./pages/UserRegister";
import UserLanding from "./pages/UserLanding";
import UserReportForm from "./pages/UserReportForm";
import UserStatus from "./pages/UserStatus";
import UserPoints from "./pages/UserPoints";
import UserSchedule from "./pages/UserSchedule";
import UserLocations from "./pages/UserLocations";
import UserLogin from "./pages/UserLogin";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./contexts/AuthContext";

function AdminLayout() {
    const { logout } = useAuth();

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-6xl mx-auto px-4">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-gray-800">
                        Dashboard Admin -Laporan Sampah
                    </h1>
                    <button
                        onClick={logout}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md">
                    <h2 className="text-xl font-semibold mb-4">Kelola Laporan Masuk</h2>
                    <p className="text-gray-600 mb-4">Daftar Laporan Sampah dari Dusun Papandayan</p>
                    <Home />
                </div>
            </div>
        </div>
    );
}

function UserLayout() {
    const { isAuthenticated, logout } = useAuth();

    if (!isAuthenticated) {
        return <UserLogin />;
    }

    return (
        <div className="min-h-screen bg-blue-50 py-8">
            <div className="max-w-4xl mx-auto px-4">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-blue-800">
                        Dashboard User
                    </h1>
                    <button
                        onClick={logout}
                        className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
                    >
                        Logout
                    </button>
                </div>
                <Routes>
                    <Route path="/user" element={<UserLanding />} />
                    <Route path="/user/register" element={<UserRegister />} />
                    <Route path="/user/login" element={<UserLogin />} />
                    <Route path="/user/report" element={<UserReportForm />} />
                    <Route path="/user/status" element={<UserStatus />} />
                    <Route path="/user/points" element={<UserPoints />} />
                    <Route path="/user/schedule" element={<UserSchedule />} />
                    <Route path="/user/locations" element={<UserLocations />} />
                </Routes>
            </div>
        </div>
    );
}

export default function App() {
    const { isAuthenticated, user } = useAuth();

    // Jika belum login, redirect ke login
    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-100 flex items-center justify-center">
                <UserLogin />
            </div>
        );
    }

    // Jika sudah login, cek role
    if (user?.role === 'admin') {
        return <AdminLayout />;
    } else {
        return <UserLayout />;
    }
}
