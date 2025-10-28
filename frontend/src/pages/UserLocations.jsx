export default function UserLocations(){
    return (
        <div className="bg-white p-6 rounded max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Lokasi Bank Sampah Terdekat</h2>
            <p className="text-gray-600 mb-4">Gunakan peta di bawah untuk menemukan lokasi bank sampah terdekat.</p>
            <div className="border rounded h-64 bg-gray-100 flex items-center justify-center">Peta (placeholder)</div>
            <div className="mt-4">
                <select className="px-3 py-2 border rounded">
                    <option>Bank Sampah Bersinar</option>
                    <option>Bank Sampah Hijau</option>
                </select>
                <button className="ml-3 bg-blue-600 text-white px-3 py-2 rounded">Cari</button>
            </div>
        </div>
    );
}
