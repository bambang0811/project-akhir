# TODO: Implementasi Login Wajib, Akun Default, dan Role-based Menu

## Progress:
- [x] Perbaiki baseURL di frontend/src/services/api.js (sudah benar)
- [x] Perbaiki import di frontend/src/pages/AddReport.jsx (sudah benar)
- [x] Buat backend/src/middleware/auth.js
- [x] Buat frontend/src/contexts/AuthContext.jsx
- [x] Update frontend/src/App.jsx untuk login wajib
- [x] Install dependencies backend
- [x] Install dependencies frontend
- [x] Jalankan migrations database (sudah berjalan)
- [x] Start server backend
- [x] Start server frontend
- [x] Test API dan UI (GET laporan berhasil, auth middleware berfungsi untuk POST)
- [x] Tambahkan akun default admin dan user di migrations
- [x] Update login endpoint untuk handle akun default
- [x] Update App.jsx untuk redirect ke login jika belum login
- [x] Test login admin dan user berhasil
- [x] Implementasi role-based menu logic:
  - Admin: Tidak dapat menambah laporan baru, hanya cek dan acc laporan dari user
  - User: Dapat menambah laporan, melihat status dengan keterangan (Menunggu/Proses/Selesai)
- [x] Tambahkan endpoint PUT /api/laporan/:id/status untuk update status laporan
- [x] Update frontend services untuk update status laporan
- [x] Update dashboard admin: Hapus form tambah laporan, tampilkan daftar laporan dengan tombol update status
- [x] Update dashboard user: Status laporan dengan warna sesuai status (Menunggu=kuning, Proses=biru, Selesai=hijau)
- [x] Update menu user dengan styling yang lebih baik
- [x] Tambahkan modal detail laporan untuk admin: Admin dapat klik "Lihat Detail" untuk melihat informasi lengkap laporan termasuk foto yang diupload

## Ringkasan Perbaikan:
- **Login Wajib**: Aplikasi sekarang memerlukan login terlebih dahulu sebelum mengakses halaman utama
- **Akun Default**:
  - Admin: username: `admin`, password: `admin123`
  - User: username: `user`, password: `user123`
- **Role-based Access**: Admin melihat dashboard admin, user melihat dashboard user
- **Role-based Menu Logic**:
  - **Admin**: Tidak dapat menambah laporan baru. Tugas admin adalah cek dan approve laporan yang masuk dari user dengan mengubah status menjadi "Proses" atau "Selesai"
  - **User**: Dapat menambah laporan baru. Pada menu status laporan, diberi keterangan status sesuai dengan admin: "Menunggu" (belum acc), "Proses" (sudah acc), "Selesai" (laporan sudah selesai)
- **Backend**: Menambahkan middleware autentikasi JWT untuk endpoint POST laporan, endpoint PUT untuk update status
- **Frontend**: AuthContext untuk manajemen state login global, interceptor token di API, UI role-based dengan tombol update status untuk admin
- **Server**: Backend di port 4000, Frontend di port 5173
- **Database**: Tabel users dan laporan sudah dibuat, akun default sudah di-insert, kolom status ditambahkan
