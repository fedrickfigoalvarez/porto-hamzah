# Tasks — Photography & Videography Portfolio

Checklist pengerjaan proyek. Kerjakan berurutan dan tandai task setelah benar-benar selesai.

> Riwayat Phase 1–6 dipertahankan sebagai catatan pekerjaan awal (portfolio developer).
> Arah proyek kemudian berubah menjadi **portfolio fotografer · videografer · editor video**;
> penyesuaiannya ada di blok **Revisi Photography** di bawah.

## Phase 1 — Project Setup

- [x] Pastikan project Astro dapat dijalankan secara lokal.
- [x] Pastikan kode aplikasi memakai JavaScript; TypeScript hanya untuk tooling pemeriksaan.
- [x] Pasang dan konfigurasi Tailwind CSS menggunakan integrasi yang kompatibel dengan versi Astro saat ini.
- [x] Jalankan development server dan pastikan Tailwind bekerja.
- [x] Buat struktur folder awal: `components`, `layouts`, `pages`, `data`, dan `styles`.
- [x] Pastikan perintah build berjalan tanpa error.

**Selesai jika:** project Astro berjalan dan utility Tailwind dapat digunakan pada file `.astro`.

## Phase 2 — Base Layout dan Global Style

- [x] Buat `BaseLayout.astro`.
- [x] Atur struktur HTML dasar dan `slot` untuk konten halaman.
- [x] Tambahkan metadata title dan description.
- [x] Buat `global.css` untuk aturan global dan import Tailwind sesuai setup proyek.
- [x] Tentukan font, warna dasar, container, dan aturan focus state.
- [x] Tambahkan favicon.

**Selesai jika:** halaman menggunakan satu layout dasar dan style global diterapkan konsisten.

## Phase 3 — Navbar

- [x] Buat komponen `Navbar.astro`.
- [x] Tambahkan identitas/nama portfolio.
- [x] Tambahkan anchor link Home, Tentang, Keahlian, Karya, dan Kontak.
- [x] Buat navigasi mobile yang tetap mudah digunakan.
- [x] Pastikan link mengarah ke ID section yang benar.

**Selesai jika:** navigasi berfungsi pada desktop dan mobile.

## Phase 4 — Hero Section

- [x] Buat komponen `Hero.astro`.
- [x] Tambahkan nama, role, dan deskripsi singkat.
- [x] Tambahkan CTA ke Projects.
- [x] Tambahkan CTA ke Contact atau link CV.
- [x] Pastikan susunan hero nyaman dibaca di layar kecil.

**Selesai jika:** pengunjung langsung memahami siapa pemilik portfolio dan apa yang ditawarkan.

## Phase 5 — About Section

- [x] Buat komponen `About.astro`.
- [x] Tambahkan ringkasan profil.
- [x] Atur lebar teks dan jarak baca.
- [x] Pastikan konten tidak terlalu panjang.

**Selesai jika:** informasi profil tampil ringkas dan mudah dipindai.

## Phase 6 — Skills Section

- [x] Buat `src/data/skills.js`.
- [x] Isi data skill berdasarkan kemampuan yang benar-benar dimiliki.
- [x] Buat komponen `Skills.astro`.
- [x] Render skill dari data lokal.
- [x] Kelompokkan skill bila memang membantu keterbacaan.

**Selesai jika:** skill dapat ditambah atau diubah dari satu file data.

## Revisi Photography — Dokumen dan Fondasi

- [x] Perbarui `prd.md` ke positioning fotografer · videografer · editor video.
- [x] Perbarui `design-ui.md` (photo-first, foto profil bulat, kartu foto/video, motion).
- [x] Tambahkan `profile.js` sebagai satu sumber data identitas.
- [x] Tambahkan reveal saat scroll (awalnya memakai `motion`; diganti IntersectionObserver + CSS di Phase 18).
- [x] Gunakan foto profil sebagai favicon (`public/profile-hamzah.jpeg`).
- [x] Sediakan placeholder avatar netral di `src/assets/images/`.

## Phase 2R — Dark Mode Foundation

- [x] Tambahkan `@custom-variant dark` berbasis class di `global.css`.
- [x] Definisikan token warna untuk light dan dark mode.
- [x] Set `color-scheme` dan `theme-color` agar sesuai tema aktif.
- [x] Tambahkan inline script anti-FOUC di `<head>`.
- [x] Buat `ThemeToggle.astro` dengan `aria-label` dan `aria-pressed`.
- [x] Pasang theme toggle di Navbar (desktop dan mobile).
- [x] Simpan preferensi di `localStorage` dan ikuti `prefers-color-scheme` bila belum dipilih.
- [x] Verifikasi kontras teks dan focus state pada kedua tema di browser.

**Selesai jika:** tema dapat diubah, tersimpan, tidak berkedip saat reload, dan seluruh section terbaca.

## Phase 3R — Navbar Photography

- [x] Gunakan nama dari `profile.js`.
- [x] Pertahankan anchor Home, Tentang, Keahlian, Karya, Kontak.
- [x] Pastikan menu mobile menutup saat link diklik, Escape, atau layar melebar.
- [x] Verifikasi tidak ada overflow dengan theme toggle pada layar sempit.

**Selesai jika:** navigasi + toggle berfungsi di mobile dan desktop.

## Phase 4R — Hero dengan Foto Profil

- [x] Ubah copy ke peran fotografer · videografer · editor video.
- [x] Tambahkan foto profil bulat (`aspect-square rounded-full object-cover`).
- [x] Pastikan fokus gambar tidak memotong wajah/kepala.
- [x] Tambahkan `alt` deskriptif.
- [x] Terapkan efek autofokus pada foto hero (sudut meluncur saat hover tanpa zoom; di perangkat sentuh hanya sudut yang mengunci, foto tidak dianimasikan).
- [x] CTA “Lihat Karya” → `#projects` dan “Hubungi Saya” → `#contact`.
- [x] Layout dua kolom desktop, bertumpuk di mobile.
- [x] Ganti placeholder dengan foto profil asli.
- [x] Verifikasi tampilan hero pada 390px, 768px, dan desktop.

**Selesai jika:** identitas dan bidang kerja langsung terbaca, foto tampil proporsional, tanpa overflow.

## Phase 5R — About Photography

- [x] Tulis ulang bio ke ranah fotografi, video, dan editing.
- [x] Hindari klaim pengalaman/klien yang belum terbukti.
- [x] Ganti teks placeholder dengan pengalaman asli sebelum deploy.

**Selesai jika:** bio ringkas, jujur, dan mudah dipindai.

## Phase 6R — Skills Photography

- [x] Ubah grup menjadi Fotografi, Video, dan Tools.
- [x] Pertahankan tampilan chip tanpa persentase.
- [x] Ubah deskripsi section ke produksi foto dan video.
- [x] Sesuaikan daftar alat dengan yang benar-benar dikuasai.

**Selesai jika:** skill relevan dengan bidang dan dapat diubah dari satu file data.

## Phase 7 — Projects Section (Foto & Video)

- [x] Buat `src/data/projects.js` dengan schema `{ title, type, category, year, description, cover, alt, videoUrl? }`.
- [x] Siapkan data 2–4 karya (campuran `photo` dan `video`).
- [x] Siapkan thumbnail/poster untuk setiap karya.
- [x] Buat komponen `ProjectCard.astro` yang mendukung tipe foto dan video. *(digantikan Phase 12: `PhotoTile.astro` + `VideoCard.astro`)*
- [x] Buat komponen `Projects.astro` dan render dengan `.map()`.
- [x] Karya foto: tampilkan cover dengan rasio konsisten.
- [x] Karya video: tampilkan thumbnail 16:9 + overlay play, klik membuka tautan video di tab baru.
- [x] Tambahkan `rel="noopener noreferrer"` dan `target="_blank"` pada tautan video.
- [x] Tambahkan `loading="lazy"` dan dimensi gambar untuk mencegah CLS.
- [x] Jangan render kartu video tanpa `videoUrl` (hindari tautan mati). *(digantikan Phase 12: poster non-klik berlabel "Segera hadir")*

**Selesai jika:** karya foto dan video tampil konsisten dari data, semua tautan bekerja, tanpa iframe.

## Phase 8 — Contact dan Footer

- [x] Buat komponen `Contact.astro`.
- [x] Tambahkan email menggunakan `mailto:`.
- [x] Tambahkan WhatsApp bila digunakan.
- [x] Tambahkan Instagram/YouTube bila tersedia.
- [x] Jangan mencantumkan daftar harga layanan.
- [x] Buat komponen `Footer.astro`.
- [x] Tambahkan informasi copyright tahun berjalan.

**Selesai jika:** pengunjung memiliki cara jelas untuk menghubungi pemilik portfolio.

## Phase 9 — Integrasi Halaman

- [x] Susun semua komponen pada `src/pages/index.astro`.
- [x] Bungkus halaman menggunakan `BaseLayout.astro`.
- [x] Pastikan urutan section sesuai alur landing page.
- [x] Periksa semua anchor ID dan link CTA.

**Selesai jika:** semua section tampil pada halaman utama tanpa duplikasi markup.

## Phase 9B — Scroll Reveal (Motion, digantikan Phase 18)

- [x] Pasang dependency `motion` (dihapus di Phase 18).
- [x] Buat `src/scripts/reveal.js` dengan `inView` + `animate`.
- [x] Terapkan `data-reveal` pada section di bawah fold (bukan Hero).
- [x] Lewati animasi saat `prefers-reduced-motion: reduce`.
- [x] Jangan sembunyikan elemen yang sudah terlihat saat load.
- [x] Verifikasi seluruh section tetap terlihat jika JavaScript gagal: kelas `reveal-init` hanya dipasang skrip inline, dan watchdog 4 detik membuka tampilan bila modul reveal gagal. *(digantikan Phase 18: konten tidak disembunyikan sejak awal)*
- [x] Verifikasi tidak ada layout shift saat reveal berjalan.

**Selesai jika:** reveal halus, sekali jalan, dan tidak mengganggu aksesibilitas.

## Phase 10 — Responsive dan Quality Check

- [x] Periksa tampilan mobile (390px).
- [x] Periksa tampilan tablet (768px).
- [x] Periksa tampilan desktop.
- [x] Perbaiki overflow horizontal.
- [x] Periksa ukuran teks, jarak, dan keterbacaan.
- [x] Periksa keyboard navigation dan focus state di light dan dark.
- [x] Periksa alt text seluruh gambar.
- [x] Periksa metadata, favicon, dan `theme-color`.
- [x] Periksa tema tersimpan setelah reload (tanpa flash).
- [x] Jalankan build production.
- [x] Perbaiki seluruh error dan warning penting.

**Selesai jika:** halaman siap di-deploy dan seluruh acceptance criteria pada PRD terpenuhi.

## Phase 11 — Deployment (manual oleh pemilik)

- [x] Pilih static hosting. — manual
- [x] Hubungkan repository Git. — manual
- [x] Atur build command dan output directory sesuai konfigurasi Astro. — manual
- [x] Deploy website. — manual
- [x] Uji URL production pada desktop, mobile, dan mode gelap. — manual

**Selesai jika:** portfolio dapat diakses melalui URL publik.

> Deployment dikerjakan manual oleh pemilik portfolio. Tidak ada konfigurasi deploy
> (Vercel/Netlify/Cloudflare, CI, atau sejenisnya) di dalam repo ini.

## Phase 12 — Revisi Projects: Galeri Foto & Video

- [x] Perbarui `prd.md` §5.5 dan `design-ui.md` §Projects (mozaik foto, grid video, aturan "Segera hadir").
- [x] Tambahkan placeholder cover rasio beragam di `src/assets/images/` (potret, lanskap, persegi, dan poster 16:9).
- [x] Susun ulang `src/data/projects.js`: 6 foto + 5 video, dengan komentar cara mengisi `videoUrl`.
- [x] Buat `PhotoTile.astro` (`<figure>` + `<Image>` + caption ringkas).
- [x] Buat `VideoCard.astro` (thumbnail 16:9, overlay play, tautan YouTube/Drive aman).
- [x] Ganti `ProjectCard.astro` yang menangani foto dan video sekaligus.
- [x] Ubah `Projects.astro` menjadi dua blok: Fotografi (mozaik) dan Video (grid 3+2 rata tengah).
- [x] Tampilkan kartu video tanpa URL sebagai poster non-klik berlabel "Segera hadir".
- [x] Tambahkan tautan `#contact` untuk melihat karya video lainnya.
- [x] Pindahkan `data-reveal` ke tiap blok Projects agar reveal tidak gagal pada section yang sangat tinggi.
- [x] Verifikasi 390px, 768px, dan desktop (≥1024px) tanpa overflow horizontal.
- [x] Verifikasi reveal hanya berjalan sekali dan tetap hormat pada `prefers-reduced-motion`.
- [x] Verifikasi tampilan light dan dark mode pada kartu serta caption.
- [x] Jalankan `astro build` tanpa error.
- [x] Tambahkan efek hover halus (zoom ±3%) pada foto di `PhotoTile.astro`; nonaktif saat `prefers-reduced-motion`.
- [x] Isi 5 URL video asli (YouTube/Google Drive) pada `projects.js` (manual oleh pemilik).
- [x] Ganti cover placeholder dengan foto/thumbnail asli. Lima foto dan lima thumbnail video sudah asli; slot ke-6 (`Persiapan Take`) memakai crop detail `foto-6.jpeg` (Phase 18).
- [x] Sesuaikan `title`, `category`, `year`, `description`, dan `alt` 6 foto dengan isinya, termasuk slot ke-6 yang memakai crop detail rig kamera.

**Selesai jika:** galeri foto mozaik dan blok video tampil rapi di semua breakpoint, tanpa tautan mati.

## Phase 13 — Konsistensi Bahasa Navigasi

- [x] Samakan label navigasi dengan bahasa konten: Home, Tentang, Keahlian, Karya, Kontak di `src/data/nav.js`.
- [x] Pastikan Navbar (desktop + mobile) dan kolom Navigasi di Footer ikut berubah lewat satu sumber data.
- [x] Biarkan anchor ID (`#home`, `#about`, `#skills`, `#projects`, `#contact`) tidak berubah agar tautan tetap stabil.
- [x] Perbarui `prd.md` §5.1 dan §5.7, termasuk catatan bahwa "Home" sengaja tetap bahasa Inggris.
- [x] Verifikasi tidak ada label nav yang di-hardcode di komponen lain.
- [x] Verifikasi tampilan mobile, tablet, dan desktop tanpa overflow.

**Selesai jika:** tidak ada lagi campuran bahasa pada label navigasi di luar keputusan "Home", dan seluruh anchor tetap mengarah ke section yang benar.

## Phase 14 — Footer Final Tanpa Band CTA

- [x] Gunakan grid dua kolom di mobile/tablet dan empat kolom di desktop: brand + tagline, Navigasi, Terhubung, dan Berbasis di.
- [x] Tautan footer memakai `min-h-11` agar area sentuh tetap 44px.
- [x] Tambahkan divider tipis dan copyright tahun berjalan terpusat.
- [x] Hapus band CTA beserta token `band`/`band-ink` yang tidak lagi dipakai.

**Selesai jika:** footer minimalis tanpa area gelap, tautan nyaman disentuh, dan tidak ada token warna mati.

---

## Phase 15 — Kualitas Kode & Primitif UI

- [x] Perbaiki hover chip media sosial `Contact.astro` (teks putih di atas `bg-background` terang).
- [x] Sentralisasi konstanta tema di `src/data/theme.js`; bootstrap pre-paint di `BaseLayout.astro` memakainya, sedangkan logika runtime pindah ke `src/scripts/theme.js` + `theme-toggle.js`.
- [x] Pisahkan perilaku menu mobile ke `src/scripts/mobile-menu.js` agar `Navbar.astro` hanya berisi markup.
- [x] Tambahkan `SectionHeader.astro` dan pakai di About, Skills, Projects, serta Contact.
- [x] Gabungkan ikon ke `Icon.astro` (Email, Instagram, YouTube, WhatsApp, ArrowRight, ArrowUpRight); hapus `SocialIcon.astro`.
- [x] Pindahkan aturan platform video (YouTube/Drive) ke `src/utils/video-link.js`.
- [x] Pecah `Skills.astro`: peta ikon ke `src/data/skill-icons.js`, pembentuk baris marquee ke `src/utils/marquee.js`, dan `CapCut` masuk `skills.js`.
- [x] Pasang Prettier + `prettier-plugin-astro` (`.prettierrc`, `.prettierignore`, script `format`/`format:check`).
- [x] Pasang `@astrojs/check` + TypeScript 6 sebagai devDependency dan script `check`.
- [x] `pnpm check`, `pnpm format:check`, dan `pnpm build` lolos tanpa error.
- [x] Verifikasi tema tersimpan tanpa flash, marquee dua baris, ikon tampil, dan seluruh tautan video valid.
- [x] Sinkronkan README, `docs/prd.md`, `docs/design-ui.md`, dan checklist ini dengan kondisi kode (VideoCard, tautan YouTube/Drive, dan sisa pekerjaan manual).

**Selesai jika:** tidak ada duplikasi konstanta tema/ikon/header section, setiap modul punya satu tanggung jawab, dan pemeriksaan kualitas otomatis lulus.

---

## Phase 16 — Baris Marquee Mengikuti Kategori

- [x] Ubah `src/utils/marquee.js` agar menerima daftar grup dan tidak pernah memecah kategori saat membentuk baris.
- [x] Kirim `skillGroups` dari `Skills.astro` (tetap dedupe) sehingga skill baru hanya menambah barisnya sendiri.
- [x] Pastikan Podcast masuk baris Fotografi + Video, dan baris Tools tetap utuh berisi Lightroom, Photoshop, Premiere Pro, DaVinci Resolve, dan CapCut.
- [x] Jaga durasi kedua baris tetap seimbang (63s vs 60s) lewat `minItemsPerCopy`/`secondsPerItem`.
- [x] `pnpm check`, `pnpm format:check`, dan `pnpm build` lolos; isi tiap baris diverifikasi dari HTML hasil build.

**Selesai jika:** menambah atau mengubah satu skill tidak menggeser skill ke baris lain, dan kategori tidak pernah terpotong di tengah baris.

---

## Phase 17 — Sinkronisasi Dokumen & Aset

- [x] Favicon memakai foto profil (`public/profile-hamzah.jpeg`); `public/favicon.svg` dihapus dan dokumen disesuaikan. *(digantikan Phase 18: ikon persegi PNG/ICO)*
- [x] Alt 5 kartu video diisi sesuai thumbnail asli, bukan teks placeholder "Contoh poster ...".
- [x] Penamaan slot foto ke-6 disamakan menjadi `Persiapan Take` (memakai `foto-1`) di tasks dan README.
- [x] Token warna `band`/`band-ink` yang tidak terpakai dihapus beserta referensinya di PRD dan design-ui.
- [x] Deskripsi Skills di PRD dan design-ui disamakan dengan implementasi marquee dua baris per kategori.
- [x] `pnpm check`, `pnpm format:check`, dan `pnpm build` lolos.

**Selesai jika:** tidak ada klaim dokumen yang bertentangan dengan kode, dan aset yang dipakai/dihapus sudah konsisten.

---

## Phase 18 — Audit Perbaikan Menyeluruh

- [x] Ganti favicon JPEG 377 KB dengan ikon persegi 16/32/180/192/512 PNG + `favicon.ico`, `apple-touch-icon`, dan `site.webmanifest`; hapus `public/profile-hamzah.jpeg`.
- [x] Tambahkan `og-image.jpg` 1200×630, meta Open Graph/Twitter, canonical, `site` di `astro.config.mjs`, dan integrasi `@astrojs/sitemap`.
- [x] Tambahkan `robots.txt` dinamis yang menunjuk `sitemap-index.xml` dan halaman `404.astro` kustom dengan `noindex`.
- [x] Hapus dependency `motion`; reveal memakai IntersectionObserver + CSS dan hero tidak lagi disembunyikan sampai JavaScript jalan.
- [x] Perbaiki animasi `af-lock` agar hanya menganimasikan `opacity`/`translate` (composited), bukan `border-color`.
- [x] Self-host 12 ikon skill di `public/icons/`; semua label marquee kini berikon dan tidak bergantung pada API Iconify.
- [x] Ubah hover CTA sekunder Hero/Contact ke `surface`/`link`; hapus teks putih di atas `accent` dark yang gagal kontras AA.
- [x] Pindahkan panel menu mobile ke dalam landmark `<nav>`, fokuskan heading tujuan setelah tautan diklik, dan tutup menu saat klik di luar.
- [x] Ganti foto ke-6 duplikat dengan `foto-6.jpeg` (crop detail rig kamera) agar enam karya foto tetap tampil unik.
- [x] Tambahkan `srcset`/`sizes` pada foto hero (320/472/640/960w).
- [x] Naikkan target sentuh toggle tema/menu dan tautan nav desktop ke minimal 44px; tambahkan skip link ke `#main`.
- [x] Rapikan copy: “Behind the Scenes”, titik pada deskripsi Candid, spasi ganda judul video, URL Instagram tanpa parameter share, dan tone About/profile.
- [x] Perbaiki `@source not "../../docs"` agar CSS dokumentasi tidak ikut di-generate; verifikasi class `max-w-6xl`/`size-40`/`size-48`/`size-64` hilang dari build.
- [x] Tambahkan override `css-what@^8.1.0` di `pnpm-workspace.yaml`; `pnpm audit --prod` bersih (0 vulnerability).
- [x] Pertahankan anotasi TypeScript `(name: string)` di `Skills.astro` karena `astro check` tidak mengenali JSDoc pada frontmatter `.astro`.
- [x] Verifikasi ulang `pnpm build`, `pnpm check`, `pnpm format:check`, respons 360/390/768/1024/1440, menu mobile, tema, dan fokus keyboard.

**Selesai jika:** seluruh temuan audit tertutup, tidak ada regresi build/aksesibilitas/responsive, dan dependency audit bersih.

---

## Catatan Pengerjaan

- Kerjakan satu phase sampai selesai sebelum lanjut ke phase berikutnya.
- Jangan membuat semua komponen dalam satu file `index.astro`.
- Gunakan `.astro` untuk komponen UI statis; JavaScript client-side hanya jika ada interaksi yang memang membutuhkannya.
- Dependency runtime dibatasi pada Astro dan Tailwind CSS; `@astrojs/sitemap` hanya dipakai saat build. Tidak ada framework UI atau library animasi runtime.
- Tooling development hanya untuk kualitas kode: Prettier + `prettier-plugin-astro`, `@astrojs/check`, dan TypeScript 6. Tooling ini tidak dipakai di kode aplikasi (`src` tetap JavaScript).
- Isi konten menggunakan data asli. Placeholder hanya untuk tahap pengembangan.
