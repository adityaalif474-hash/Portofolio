# Portofolio Aditya Alif Fahresi

Portofolio statis responsif untuk Aditya Alif Fahresi, Full Stack Developer. Proyek menggunakan HTML, CSS, dan JavaScript tanpa bundler.

## Live Demo

`https://example.com/` — ganti URL contoh ini setelah memilih domain dan mengaktifkan hosting.

## Screenshot Preview

![Placeholder screenshot portofolio](assets/images/portfolio-preview.webp)

Ganti path di atas dengan screenshot halaman yang sudah dipublikasikan. Kartu proyek dan galeri modal menyediakan placeholder lokal untuk berkas:

- `assets/images/project-ecommerce.webp`
- `assets/images/project-dashboard.webp`
- `assets/images/project-safeedu.webp`

Tambahkan screenshot proyek yang nyata sebelum mengisi daftar `screenshots` pada objek proyek di `js/script.js`.

## Fitur

- Tab skill Frontend, Backend & Database, serta Tools & Deployment; tingkat penguasaan dan proyek terkait tersedia pada tooltip yang dapat diakses dengan keyboard.
- Filter proyek dan modal studi kasus dengan galeri, masalah, peran, tantangan, solusi, hasil, dan tech stack.
- Tema terang/gelap dengan preferensi `localStorage` dan dukungan tema sistem.
- Typewriter, penghitung statistik, progress scroll, garis timeline, reveal, tilt, dan tombol magnetic; seluruh animasi dihentikan atau dibuat statis untuk `prefers-reduced-motion`.
- Form kontak Formspree dengan validasi langsung, penghitung karakter, honeypot, toast, dan status pengiriman.
- Metadata SEO, Open Graph, Twitter Card, dan structured data `Person`.
- Navigasi responsif, fokus keyboard yang terlihat, dialog modal dengan pengelolaan fokus, serta fallback foto profil WebP/JPEG.

## Tech Stack

- **Frontend:** HTML5, CSS3, JavaScript, React, Vue.js, Bootstrap, Dart
- **Backend & database:** PHP, Laravel, Python, MySQL, PostgreSQL, REST API, Node.js, Express, MongoDB
- **Tools & deployment:** Git, Docker, Postman, Linux, cPanel
- **Visualisasi:** Chart.js
- **Animasi:** CSS Transitions dan Web APIs (IntersectionObserver, requestAnimationFrame); tidak menggunakan GSAP, Lenis, atau library animasi tambahan.
- **Ikon:** Font Awesome 6.4.0 dari CDN dengan SRI dan `crossorigin`.

## Menjalankan Secara Lokal

1. Clone repository.
2. Buka `index.html` di browser atau jalankan static server dari root repository.
3. Isi URL domain produksi pada canonical, metadata Open Graph/Twitter, JSON-LD, `sitemap.xml`, dan `robots.txt` sebelum deploy.

## Form Kontak (Formspree)

Form saat ini menggunakan Formspree:

1. Buat form di [Formspree](https://formspree.io/) dan verifikasi email penerima.
2. Ganti `YOUR_FORMSPREE_ID` pada atribut `action` form di `index.html`.
3. Deploy melalui HTTPS dan uji pengiriman sukses maupun gagal.
4. Untuk perlindungan spam lebih kuat, aktifkan Cloudflare Turnstile atau reCAPTCHA dan validasi token di backend. Honeypot/validasi frontend bukan pengganti proteksi server.

Tidak ada API key rahasia yang perlu ditaruh di frontend untuk form Formspree. Jika beralih ke EmailJS, gunakan konfigurasi publik EmailJS yang sesuai dokumentasi mereka; jangan pernah menyimpan secret/private key di JavaScript statis.

## Kontak, CV, dan Studi Kasus

- Email dan nomor telepon dirakit di `js/script.js` dari bagian-bagian terpisah. Perbarui `emailParts` dan array telepon sesuai informasi yang ingin dipublikasikan.
- Tambahkan berkas CV aktual di `assets/cv-aditya.pdf`; tautan download sudah disiapkan.
- Konten studi kasus SafeEdu disusun dari deskripsi proyek yang tersedia. Verifikasi peran, implementasi, fitur, dan hasil terhadap proyek sebenarnya; jangan publikasikan metrik yang belum diukur.
- Skill, level, proyek terkait, link proyek, dan daftar screenshot dapat disesuaikan pada markup `index.html` dan objek `projects` di `js/script.js`.

## Checklist Deployment

- [ ] Ganti semua `example.com` dengan domain publik; pastikan canonical, OG, Twitter, dan JSON-LD menunjuk URL yang sama.
- [ ] Perbarui URL contoh pada `sitemap.xml` dan `robots.txt`, lalu kirim sitemap ke mesin pencari.
- [ ] Ganti `YOUR_FORMSPREE_ID` dan uji form di domain HTTPS.
- [ ] Periksa kembali alamat email dan nomor telepon yang dirender dari JavaScript.
- [ ] Tambahkan CV aktual di `assets/cv-aditya.pdf`.
- [ ] Tambahkan screenshot WebP aktual dengan nama deskriptif yang tertera di atas dan isi array `screenshots` untuk setiap proyek.
- [ ] Ganti `assets/images/portfolio-preview.webp` dengan screenshot preview aktual.
- [ ] Periksa fakta timeline, level skill, link proyek, dan hasil studi kasus sebelum dipublikasikan.
- [ ] Jalankan pemeriksaan pada desktop/mobile, keyboard, dark mode, dan `prefers-reduced-motion`.
