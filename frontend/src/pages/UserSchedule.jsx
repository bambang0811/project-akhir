export default function UserSchedule(){
    // Simple static schedule placeholder to match mockup
    const schedules = [
        {day: 'Senin', route: 'Dusun A', time: '09:00'},
        {day: 'Rabu', route: 'Dusun B', time: '10:00'},
        {day: 'Jumat', route: 'Dusun C', time: '08:30'},
    ];

    return (
        <div className="bg-white p-6 rounded max-w-md mx-auto">
            <h2 className="text-2xl font-semibold mb-4">Jadwal Pengambilan</h2>
            <div className="space-y-2">
                {schedules.map((s, i)=>(
                    <div key={i} className="flex justify-between border rounded p-2">
                        <div>{s.day} - {s.route}</div>
                        <div className="text-gray-600">{s.time}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
