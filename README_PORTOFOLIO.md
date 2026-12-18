# 🌐 Website Portofolio - Aditya Alif Fahresi

Selamat datang di repositori website portofolio pribadi **Aditya Alif Fahresi**, seorang **Full Stack Developer**. Website ini dirancang untuk menampilkan profil, keahlian (skills), proyek terbaru, serta informasi kontak dengan tampilan yang modern, responsif, dan animasi yang halus.

---

## ✨ Fitur Utama

- **Desain Responsif:** Tampilan yang optimal di berbagai ukuran layar (Desktop, Tablet, hingga Mobile) lengkap dengan menu navigasi *hamburger* untuk perangkat seluler.
- **Smooth Scrolling & Animasi Modern:** Menggunakan **Lenis** untuk efek *smooth scrolling*, **GSAP** untuk animasi pembuka pada bagian *Hero*, dan **Motion** untuk animasi *scroll reveal*.
- **Navigasi Aktif Otomatis:** Indikator menu di navbar akan otomatis berpindah sesuai dengan bagian halaman yang sedang dilihat.
- **Bagian Portofolio Lengkap:**
  - **Hero Section:** Perkenalan singkat, tombol aksi (CTA), tautan media sosial, dan foto profil.
  - **Tentang Saya (About):** Ringkasan pengalaman kerja dan statistik pencapaian.
  - **Skill & Teknologi:** Grid ikon teknologi yang dikuasai (HTML5, CSS3, JavaScript, Bootstrap, PHP, Python, Git, Laravel).
  - **Proyek Terbaru:** Daftar proyek pilihan beserta deskripsi, tag teknologi, dan tautan *live demo* / repositori GitHub (termasuk proyek *SafeEdu*).
  - **Kontak:** Informasi kontak lengkap dan formulir pesan dengan validasi input di sisi klien (*client-side validation*).
- **Tombol Scroll to Top:** Memudahkan pengunjung kembali ke bagian atas halaman dengan cepat.

---

## 🛠️ Teknologi yang Digunakan

- **Frontend:** HTML5, CSS3 (Custom Properties & Flexbox/Grid), Vanilla JavaScript (ES6+)
- **Animasi & UX:**
  - [Lenis](https://lenis.darkroom.engineering/) (Smooth Scroll)
  - [GSAP](https://greensock.com/gsap/) (Hero Timeline Animation)
  - [Motion](https://motion.dev/) (Scroll Reveal Animation)
- **Ikon:** [Font Awesome 6.4.0](https://fontawesome.com/)

---

## 📁 Struktur Direktori

Agar website dapat berjalan dengan baik sesuai jalur (*path*) yang ada di dalam `index.html`, pastikan struktur folder proyek Anda tersusun seperti berikut:

```text
portfolio/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    └── images/
        ├── Formal.jpeg
        ├── project-1.jpg
        ├── project-2.jpg
        └── project-3.jpg
```

---

## 🚀 Cara Menjalankan Secara Lokal

1. **Clone repositori ini** (atau unduh seluruh file proyek):
   ```bash
   git clone https://github.com/adityaalif474-hash/portfolio.git
   ```
2. **Masuk ke direktori proyek:**
   ```bash
   cd portfolio
   ```
3. **Buka file `index.html`:**
   - Anda bisa langsung mengklik dua kali file `index.html` untuk membukanya di browser.
   - Atau disarankan menggunakan ekstensi **Live Server** di Visual Studio Code agar pengalaman pengembangan lebih optimal.

---

## 📝 Catatan Pengembangan

- **Formulir Kontak:** Saat ini formulir kontak masih berupa simulasi pengiriman pesan menggunakan `alert()` di JavaScript. Untuk penggunaan produksi (*production*), Anda dapat menghubungkannya dengan layanan backend atau pihak ketiga seperti Formspree, EmailJS, atau API kustom.
- **Gambar Cadangan:** Jika gambar di folder `assets/images/` belum tersedia atau gagal dimuat, kode HTML sudah dilengkapi dengan atribut `onerror` yang akan otomatis menampilkan gambar *placeholder*.

---

## 📬 Kontak

Tertarik untuk berkolaborasi atau memiliki pertanyaan? Jangan ragu untuk menghubungi saya:

- **Email:** adityaaliffahresi26@email.com
- **Telepon:** +62 81231985629
- **Lokasi:** Jember, Indonesia
- **GitHub:** [@adityaalif474-hash](https://github.com/adityaalif474-hash)
- **LinkedIn:** [Aditya Alif Fahresi](https://www.linkedin.com/in/aditya-alif-fahresi-09b0a021b/)
- **Twitter:** [@AdityaAlifFahr](https://twitter.com/AdityaAlifFahr)

---

&copy; 2026 Aditya Alif Fahresi. All rights reserved.