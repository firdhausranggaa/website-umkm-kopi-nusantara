# Website UMKM Kedai Kopi Nusantara

Proyek ini adalah prototipe website profil perusahaan dan katalog produk untuk UMKM "Kedai Kopi Nusantara", yang dibangun sebagai pemenuhan tugas Evaluasi Tengah Semester (ETS) mata kuliah Pemrograman Web.

Website ini dirancang secara responsif dan interaktif menggunakan **HTML5**, **CSS3**, **Vanilla JavaScript**, dan kerangka kerja (framework) **Bootstrap 5**.

## 🌟 Fitur Utama
1. **Desain Responsif:** Tampilan yang menyesuaikan dengan berbagai ukuran layar (Desktop, Tablet, dan Mobile) menggunakan *Grid System* Bootstrap.
2. **Tema Gelap (Dark Mode):** Dilengkapi dengan fitur pergantian tema Terang/Gelap yang preferensinya disimpan menggunakan `localStorage` agar tidak hilang saat berpindah halaman.
3. **Katalog Produk Dinamis (Toko):**
   - Pencarian produk secara *real-time*.
   - Filter produk berdasarkan kategori dan rentang harga.
   - Fitur urutkan (Sorting) berdasarkan harga.
   - Sistem Keranjang Belanja (Cart) yang persisten (menggunakan `localStorage`) dengan integrasi *checkout* ke WhatsApp.
4. **Interaksi Buku Tamu:** Form kontak interaktif dengan validasi Bootstrap, di mana pesan yang dikirim akan langsung ditampilkan pada tabel yang datanya persisten (`localStorage`).
5. **Animasi & Transisi:** Menggunakan library **AOS (Animate On Scroll)** untuk elemen visual dan efek *fade-out* khusus saat navigasi antar halaman.

## 🗂️ Struktur Halaman (Pages)
Sesuai dengan ketentuan tugas (minimal 6 halaman), website ini terdiri dari:
- `index.html`: Halaman Beranda (*Landing Page*).
- `menu.html`: Halaman Daftar Menu dengan sistem filter (Tabs).
- `edukasi.html`: Halaman Edukasi Kopi (penggunaan komponen Accordion).
- `cerita.html`: Halaman Profil & Sejarah UMKM.
- `toko.html`: Halaman Katalog Produk & Keranjang Belanja.
- `kontak.html`: Halaman Kontak & Form Buku Tamu.
- `404.html`: Halaman Error kustom.

## 🚀 Cara Menjalankan Secara Lokal
Karena proyek ini dibangun menggunakan *Frontend* statis (tanpa *backend* atau *database* server), Anda dapat menjalankannya dengan sangat mudah:
1. Clone repositori ini atau *download* sebagai `.zip`.
2. Ekstrak folder proyek.
3. Buka file `index.html` menggunakan *web browser* apa saja (Chrome, Firefox, Safari, Edge).
4. *Opsional:* Untuk pengalaman terbaik saat proses *development*, gunakan ekstensi **Live Server** di VS Code.
