# Panduan Belajar & Dokumentasi Project Ionic MQTT

Dokumen ini dibuat untuk menjelaskan setiap komponen dan file dalam project **Temp Monitor** ini secara mendetail sebagai bahan pembelajaran.

---

## 📂 Struktur Project

Berikut adalah peta dari file-file penting yang telah kita buat/edit:

```
temp-monitor/
├── src/
│   ├── app/
│   │   ├── home/
│   │   │   ├── home.page.html    <-- Tampilan (UI)
│   │   │   ├── home.page.scss    <-- Styling (Desain)
│   │   │   └── home.page.ts      <-- Logika Halaman
│   │   ├── services/
│   │   │   └── mqtt-data.ts      <-- Service Komunikasi Data
│   │   └── app.module.ts         <-- Pusat Konfigurasi App
│   ├── assets/                   <-- Gambar/Icon
│   ├── manifest.webmanifest      <-- Identitas PWA (Nama, Icon)
│   └── index.html                <-- File Utama Web
├── angular.json                  <-- Konfigurasi Build Angular
├── ngsw-config.json              <-- Konfigurasi Service Worker (Offline Mode)
└── package.json                  <-- Daftar Library yang dipakai
```

---

## 📝 Penjelasan Detail Per File

### 1. `src/app/app.module.ts`
Ini adalah **Jantung** dari aplikasi. Di sinilah kita mendaftarkan library dan konfigurasi global.

*   **`MQTT_SERVICE_OPTIONS`**:
    Variabel ini menyimpan "alamat" server MQTT.
    *   `hostname`: Alamat broker (server pesan). Kita pakai `broker.emqx.io` (public) atau IP lokal.
    *   `port`: `8083`. **Penting!** Web App pakai **WebSocket**, bukan TCP biasa (1883).
    *   `protocol`: `ws` (WebSocket) atau `wss` (WebSocket Secure).
*   **`MqttModule.forRoot(...)`**:
    Mengaktifkan fitur MQTT di seluruh aplikasi menggunakan settingan di atas.
*   **`ServiceWorkerModule.register(...)`**:
    Mengaktifkan PWA agar bisa berjalan offline dan di-install. Script `ngsw-worker.js` adalah "otak" yang mengatur penyimpanan cache di browser.

### 2. `src/app/services/mqtt-data.ts`
File ini adalah **Jembatan** (Service). Tugasnya khusus mengurus koneksi data, terpisah dari logika tampilan.

*   **`@Injectable({ providedIn: 'root' })`**:
    Artinya service ini bisa dipanggil (di-inject) di halaman mana saja di seluruh aplikasi.
*   **`observe('datasensor/topic')`**:
    Fungsi ini "mendengarkan" (subscribe) ke topik tertentu. Setiap kali ESP32 mengirim data, fungsi ini akan aktif.
*   **`.pipe(map(...))`**:
    Data dari MQTT awalnya berbentuk mentah (Buffer/Object). Kita pakai `map` untuk mengubahnya menjadi teks biasa agar mudah ditampilkan.

### 3. `src/app/home/home.page.ts` (Logika)
Ini adalah **Otak** dari halaman utama.

*   **`implements OnInit, OnDestroy`**:
    Siklus hidup halaman.
    *   `ngOnInit()`: Dijalankan saat halaman baru dibuka. Di sini kita mulai berlangganan (`subscribe`) data dari Service.
    *   `ngOnDestroy()`: Dijalankan saat halaman ditutup. **Sangat Penting!** Kita harus stop berlangganan (`unsubscribe`) agar memori HP tidak bocor/penuh.
*   **`this.temperature = temp`**:
    Saat data baru masuk, variable `temperature` diupdate. Angular otomatis akan mengubah angka di layar tanpa perlu refresh halaman.

### 4. `src/app/home/home.page.html` (Tampilan)
Ini adalah **Wajah** aplikasi. Menggunakan HTML standar dengan tambahan komponen Ionic (`<ion-content>`, dll).

*   **`{{ temperature }}`**: Data Binding. Tempat angka suhu muncul. Apapun isi variable `temperature` di file `.ts` akan muncul di sini.
*   **Class CSS** (`.card`, `.status`, `.cozy-background`):
    Kita memberikan nama kelas agar bisa didesain di file SCSS.

### 5. `src/app/home/home.page.scss` (Desain)
Ini adalah **Make-up** aplikasi. Mengatur warna, bentuk, dan animasi.

*   **Glassmorphism Effect**:
    Pada class `.card`, kita pakai `backdrop-filter: blur(10px)` dan background semi-transparan untuk membuat efek kaca buram yang modern.
*   **Gradients**:
    `linear-gradient(...)` membuat latar belakang tidak monoton satu warna.
*   **Animation**:
    `@keyframes fadeIn` membuat efek kartu muncul perlahan (smooth) saat aplikasi dibuka.

### 6. `src/manifest.webmanifest`
Kartu Identitas PWA. File ini memberi tahu browser HP:
*   Nama Aplikasi: "Suhu Monitor"
*   Warna Tema: Agar status bar HP warnanya nyambung.
*   Icons: Gambar icon yang akan muncul di Home Screen HP saat di-install.

### 7. `ngsw-config.json`
Strategi Cache PWA.
*   **`installMode: prefetch`**:
    Aplikasi akan mendownload semua file penting (HTML, CSS, JS) di awal, supaya nanti bisa dibuka walaupun internet mati (Offline).

---

## 🔄 Alur Kerja Data (Flow)

1.  **ESP32** membaca sensor -> Kirim angka ke topik `datasensor/topic` via Internet (MQTT Broker).
2.  **Aplikasi Ionic** (lewat `MqttService`) sedang "mendengarkan" topik tersebut.
3.  Pesan diterima -> Masuk ke `MqttData Service`.
4.  Service meneruskan data ke `HomePage`.
5.  `HomePage` memperbarui variabel `temperature`.
6.  Layar HP otomatis berubah angka suhunya.

Semua terjadi dalam hitungan milidetik (Realtime). 🚀
