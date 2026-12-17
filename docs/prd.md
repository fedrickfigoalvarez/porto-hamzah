# PRD — Photography & Videography Portfolio (Astro JS + Tailwind CSS)

## 1. Ringkasan Proyek

Membangun website portfolio pribadi satu halaman untuk **fotografer, videografer, dan editor video** menggunakan **Astro JS**, **Tailwind CSS**, dan JavaScript murni. Foto menjadi fokus utama tampilan; karya video ditampilkan sebagai thumbnail yang menautkan ke YouTube atau Google Drive. Website mendukung **light/dark mode**, ringan, responsif, dan tidak membutuhkan backend.

## 2. Tujuan

- Memperkenalkan pemilik portfolio secara singkat dan profesional.
- Menampilkan karya fotografi dan video pilihan.
- Menunjukkan bidang kerja: fotografi, videografi, dan editing video.
- Memudahkan pengunjung menghubungi pemilik portfolio.
- Menjadi proyek latihan struktur Astro, komponen, layout, data lokal, dan Tailwind CSS.

## 3. Tech Stack dan Batasan

| Bagian | Teknologi |
|---|---|
| Framework | Astro JS (output statis) |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` |
| Bahasa | JavaScript (tanpa TypeScript di source) |
| Gambar | Komponen `<Image>` dari `astro:assets` |
| Animasi | `motion` (vanilla, tanpa React), hanya untuk reveal saat load dan scroll |
| Konten | Data lokal di `src/data` |
| Kualitas kode | Prettier (+ `prettier-plugin-astro`) dan `astro check` sebagai devDependency |
| Deployment | Static hosting (Vercel, Netlify, Cloudflare Pages, dsb.) |

**Batasan proyek:**
- Tidak menggunakan React, Vue, atau framework UI lain.
- Tidak menggunakan TypeScript pada kode aplikasi; TypeScript hanya devDependency untuk `astro check`.
- Tidak membuat backend, database, autentikasi, atau CMS.
- Tidak ada form kontak yang mengirim data ke server.
- Tidak ada lightbox, filter kategori, video embed/pemutar, daftar harga, atau booking.
- Tidak menambahkan library runtime pihak ketiga selain `motion` untuk reveal; tooling development (Prettier, `astro check`, TypeScript) diizinkan selama tidak dipakai di kode aplikasi.
- Konten portfolio dikelola langsung dari file proyek.

## 4. Target Pengguna

- Calon klien yang ingin melihat kualitas foto dan video.
- Recruiter atau kolaborator yang ingin melihat portofolio visual.
- Pengunjung umum yang ingin mengetahui profil dan cara menghubungi.

## 5. Struktur Halaman

Satu halaman utama (`/`) dengan section berikut dan anchor ID tetap:

### 5.1 Navbar
- Nama/logo teks di kiri.
- Anchor link: Home (`#home`), Tentang (`#about`), Keahlian (`#skills`), Karya (`#projects`), Kontak (`#contact`).
- Label navigasi mengikuti bahasa konten (Indonesia); **"Home" dipertahankan dalam bahasa Inggris** sebagai keputusan desain.
- Tombol **light/dark mode** dengan status aksesibel.
- Navigasi mobile responsif tanpa horizontal overflow.

### 5.2 Hero (`#home`)
- Nama pemilik portfolio.
- Role: **Fotografer · Videografer · Editor Video**.
- Deskripsi singkat 1–2 kalimat.
- **Foto profil bulat**: proporsi persegi, `object-cover`, posisi fokus tidak memotong wajah/kepala, dan `alt` deskriptif. Placeholder dipakai sampai foto asli tersedia.
- CTA utama: **Lihat Karya** → `#projects`.
- CTA sekunder: **Hubungi Saya** → `#contact`.

### 5.3 About (`#about`)
- Ringkasan profil, pendekatan kerja, dan bidang yang ditekuni (fotografi, video, editing).
- Ditulis singkat, mudah dipindai, tanpa klaim pengalaman yang tidak benar.

### 5.4 Skills (`#skills`)
- Daftar bidang dan alat: Fotografi (Portrait, Event, Landscape, Podcast), Video (Videografi, Editing, Color Grading), dan Tools (Lightroom, Photoshop, Premiere Pro, DaVinci Resolve, CapCut).
- Ditampilkan sebagai dua baris marquee berisi label berikon; **tanpa persentase atau progress bar**.
- Kategori tidak pernah terpecah antar baris, sehingga menambah satu skill tidak menggeser skill lain.
- Data dari `src/data/skills.js`, peta ikon dari `src/data/skill-icons.js`, dan pembentuk baris dari `src/utils/marquee.js`.

### 5.5 Projects (`#projects`)
- Satu section berisi dua blok: **Fotografi** (galeri mozaik) dan **Video**.
- Setiap karya memiliki: judul, deskripsi singkat, kategori/tahun, cover, dan `alt`.
- **Fotografi:** 6 foto ditampilkan sebagai galeri mozaik dengan rasio beragam (potret, lanskap, persegi) — 2 kolom di mobile dan tablet, 3 kolom di desktop. Caption ringkas (judul, kategori/tahun, deskripsi) berada di bawah gambar.
- **Video:** maksimal 5 kartu thumbnail 16:9 + indikator play; saat diklik membuka tautan YouTube atau Google Drive di tab baru dengan `rel="noopener noreferrer"`. Grid 1 kolom di mobile, 2 kolom di tablet, 3 kolom di desktop, dan baris terakhir dirata-tengahkan.
- Kartu video tanpa `videoUrl` valid tetap tampil sebagai poster non-klik berlabel **"Segera hadir"**, sehingga tidak pernah ada tautan mati.
- Satu baris ajakan menghubungi pemilik portfolio (tautan ke `#contact`) boleh ditampilkan untuk melihat karya video lainnya.
- Tidak ada demo/source code, filter, lightbox, atau video embed.
- Data dikelola dari `src/data/projects.js`; berkas gambar dari `src/assets/images/`.

### 5.6 Contact (`#contact`)
- Ajakan singkat untuk menghubungi.
- Email (`mailto:`), WhatsApp, dan Instagram/ sosial profesional.
- Tanpa form backend, tanpa daftar harga layanan.

### 5.7 Footer
- **Grid dua kolom** di mobile dan tablet, empat kolom di desktop:
  - Brand: nama pemilik portfolio + tagline singkat.
  - Navigasi: anchor Home, Tentang, Keahlian, Karya, Kontak.
  - Terhubung: email dan tautan sosial.
  - Berbasis di: lokasi; kolom disembunyikan bila lokasi kosong.
- Brand dan lokasi melebar penuh saat grid masih dua kolom.
- Tautan memakai tinggi minimal 44px agar nyaman disentuh.
- Garis pemisah tipis, lalu copyright tahun berjalan di tengah.
- Tanpa band CTA, formulir, dan tanpa daftar harga.

## 6. Kebutuhan Fungsional

| ID | Kebutuhan |
|---|---|
| FR-01 | Pengunjung dapat membuka landing page pada route `/`. |
| FR-02 | Navbar mengarahkan ke section melalui anchor ID yang benar. |
| FR-03 | CTA hero mengarah ke Projects dan Contact. |
| FR-04 | About dan Skills tampil jelas dan mudah dipindai. |
| FR-05 | Projects dirender dari data lokal, mendukung tipe foto dan video. |
| FR-06 | Tautan video (YouTube/Google Drive), email, dan sosial dapat dibuka dengan aman. |
| FR-07 | Layout menyesuaikan desktop, tablet, dan mobile tanpa overflow. |
| FR-08 | Navigasi mobile dapat digunakan dengan nyaman. |
| FR-09 | Light/dark mode dapat diubah, tersimpan, dan mengikuti preferensi sistem bila belum dipilih. |
| FR-10 | Semua gambar memiliki `alt`, dimensi, dan dimuat optimal. |

## 7. Kebutuhan Non-Fungsional

- **Performance:** output HTML statis, gambar dioptimalkan `astro:assets`, lazy loading untuk gambar di bawah fold, video hanya berupa thumbnail (tanpa iframe), hindari JavaScript yang tidak perlu.
- **Responsive:** tidak ada horizontal overflow pada mobile; grid projects menjadi satu kolom.
- **Accessibility:** semantic HTML, urutan heading logis, `alt` deskriptif, focus state jelas di kedua tema, kontras teks memadai, label tombol tema, dan hormati `prefers-reduced-motion`.
- **Dark mode:** seluruh section terbaca di light dan dark; token warna konsisten; tidak ada flash tema saat halaman dimuat.
- **SEO:** title, meta description, heading terstruktur, favicon, canonical, Open Graph/Twitter, sitemap, dan `robots.txt`.
- **Maintainability:** layout, komponen, data, dan script terpisah; konten mudah diedit dari file data.

## 8. Struktur Folder yang Disarankan

```text
src/
├── assets/
│   ├── images/                 # foto profil & cover karya foto
│   └── thumbnail/              # poster karya video
├── components/
│   ├── Navbar.astro
│   ├── ThemeToggle.astro
│   ├── Hero.astro
│   ├── About.astro
│   ├── Skills.astro
│   ├── Projects.astro
│   ├── PhotoTile.astro
│   ├── VideoCard.astro
│   ├── Contact.astro
│   ├── SectionHeader.astro     # header section reusable
│   ├── Icon.astro              # ikon garis reusable
│   └── Footer.astro
├── data/
│   ├── profile.js
│   ├── nav.js
│   ├── skills.js
│   ├── skill-icons.js          # peta nama skill → ikon Iconify
│   ├── projects.js
│   ├── contact.js
│   └── theme.js                # storage key, class, warna theme-color
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   └── index.astro
├── scripts/
│   ├── reveal.js
│   ├── theme.js                # baca/terapkan/simpan tema
│   ├── theme-toggle.js         # perilaku tombol tema
│   └── mobile-menu.js          # perilaku menu mobile
├── styles/
│   └── global.css
└── utils/
    ├── youtube.js
    ├── video-link.js           # resolusi tautan YouTube/Drive
    ├── contact-links.js
    └── marquee.js              # pembentuk baris marquee Skills
public/
└── profile-hamzah.jpeg         # favicon
```

File dibuat bertahap sesuai task; tidak perlu membuat semua file kosong sekaligus.

## 9. Konten yang Perlu Disiapkan

- Nama/brand fotografer.
- Role dan deskripsi singkat.
- Foto profil persegi (atau placeholder sementara).
- Bio singkat.
- Daftar genre fotografi, layanan video, dan alat editing.
- Data 6 foto dan 5 video: cover/thumbnail, judul, deskripsi, kategori/tahun, dan URL video (YouTube atau Google Drive).
- Email, WhatsApp, Instagram/sosial.
- Foto OG untuk preview sosial (opsional, dapat ditambahkan nanti).

Jangan mengarang pengalaman kerja, klien, pencapaian, atau tingkat kemampuan.

## 10. Kriteria Selesai / Acceptance Criteria

- Semua section utama tampil pada satu halaman.
- Navbar, CTA, dan anchor mengarah ke tujuan yang benar.
- Light/dark mode berfungsi, tersimpan, dan tidak menghasilkan flash.
- Foto profil bulat tampil proporsional dengan alt yang sesuai.
- Data projects/skills mudah diedit dari file data; video membuka tautan YouTube/Google Drive dengan benar.
- Galeri foto tampil sebagai mozaik responsif, dan kartu video tanpa URL tidak menjadi tautan mati.
- Tampilan berfungsi di mobile, tablet, dan desktop tanpa overflow.
- Semua gambar memiliki alt dan tidak menyebabkan layout shift.
- Animasi reveal halus, tidak mengganggu, dan nonaktif saat reduced motion.
- Metadata dasar dan favicon tersedia.
- Tidak ada error build Astro dan tidak ada dependency di luar batasan.

## 11. Di Luar Scope

- Blog atau halaman artikel.
- CMS, dashboard, backend, database, login, dan API.
- Form kontak yang menyimpan/mengirim data melalui server.
- Lightbox, filter kategori, video embed/pemutar, dan halaman detail karya.
- Daftar harga layanan, pembayaran, dan booking.
- Multi-language.
- Animasi kompleks, parallax, atau efek scroll berlebihan.
