# Portfolio Fotografi & Videografi

Website portfolio satu halaman untuk **fotografer, videografer, dan editor video**. Foto menjadi
fokus utama tampilan, karya video ditampilkan sebagai thumbnail yang menautkan ke YouTube atau Google
Drive. Situs bersifat statis: tanpa backend, database, atau CMS.

Situs live: https://porto-hamzah.vercel.app

## Stack

| Bagian | Teknologi |
| --- | --- |
| Framework | Astro (output statis) |
| Styling | Tailwind CSS 4 via `@tailwindcss/vite` |
| Bahasa | JavaScript (tanpa TypeScript di source) |
| Gambar | Komponen `<Image>` dari `astro:assets` |
| Animasi | IntersectionObserver + CSS transition (tanpa library animasi) |
| Konten | Data lokal di `src/data` |
| SEO | `@astrojs/sitemap`, `robots.txt` dinamis, meta Open Graph/Twitter |
| Kualitas kode | Prettier (+ `prettier-plugin-astro`) & `astro check` |

## Menjalankan Proyek

Prasyarat: Node.js `>=22.23.4` dan pnpm.

```sh
pnpm install    # pasang dependency
pnpm dev        # development server di http://localhost:4321
pnpm build      # build produksi ke dist/
pnpm preview    # pratinjau hasil build
pnpm check      # type-check Astro (astro check)
pnpm format     # rapikan format dengan Prettier
```

## Kualitas Kode

- **Prettier** (+ `prettier-plugin-astro`) menormalisasi format; konfigurasi di `.prettierrc`.
- **`astro check`** memverifikasi tipe file `.astro` dan JavaScript; TypeScript hanya dipakai sebagai
  devDependency pemeriksaan, kode aplikasi tetap JavaScript.
- Jalankan `pnpm check` dan `pnpm format:check` sebelum commit.

## Struktur Proyek

```text
porto-hamzah/
├── docs/                       # prd.md, tasks.md, design-ui.md
├── public/
│   ├── favicon.ico             # favicon 32px
│   ├── favicon-*.png           # favicon 16px & 32px
│   ├── apple-touch-icon.png    # ikon iOS 180px
│   ├── android-chrome-*.png    # ikon manifest 192px & 512px
│   ├── og-image.jpg            # kartu share 1200x630
│   ├── icons/                  # ikon skill lokal
│   └── site.webmanifest        # manifest PWA
├── src/
│   ├── assets/
│   │   ├── images/             # foto profil & cover karya foto
│   │   └── thumbnail/          # poster karya video
│   ├── components/             # satu bagian halaman = satu komponen
│   │   ├── Navbar.astro
│   │   ├── ThemeToggle.astro
│   │   ├── Hero.astro
│   │   ├── About.astro
│   │   ├── Skills.astro
│   │   ├── Projects.astro
│   │   ├── PhotoTile.astro
│   │   ├── VideoCard.astro
│   │   ├── Contact.astro
│   │   ├── SectionHeader.astro # judul section + garis accent + deskripsi
│   │   ├── Icon.astro          # ikon garis lintas komponen
│   │   └── Footer.astro
│   ├── data/                   # sumber konten & konstanta
│   │   ├── profile.js
│   │   ├── nav.js
│   │   ├── skills.js
│   │   ├── skill-icons.js
│   │   ├── projects.js
│   │   ├── contact.js
│   │   └── theme.js
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── 404.astro            # halaman 404 kustom
│   │   └── robots.txt.js        # robots + URL sitemap
│   ├── scripts/                # perilaku client-side
│   │   ├── reveal.js           # reveal scroll tanpa library
│   │   ├── theme.js
│   │   ├── theme-toggle.js
│   │   └── mobile-menu.js
│   ├── styles/
│   │   └── global.css
│   └── utils/                  # helper murni
│       ├── youtube.js
│       ├── video-link.js
│       ├── contact-links.js
│       └── marquee.js
├── .prettierrc
├── astro.config.mjs
├── package.json
├── pnpm-workspace.yaml
└── pnpm-lock.yaml
```

## Section Halaman

Satu halaman di `/` dengan anchor tetap:

| Section | Anchor |
| --- | --- |
| Navbar | — |
| Hero | `#home` |
| About | `#about` |
| Skills | `#skills` |
| Projects | `#projects` |
| Contact | `#contact` |
| Footer | — |

## Mengelola Konten

Konten utama berasal dari file data berikut; teks pendukung seperti bio, label CTA, dan deskripsi
section masih ditulis langsung di komponen terkait.

- `src/data/profile.js` — nama, role, deskripsi, tagline, dan lokasi.
- `src/data/nav.js` — item navigasi.
- `src/data/skills.js` — grup skill (Fotografi, Video, Tools).
- `src/data/skill-icons.js` — peta nama skill ke ikon lokal di `public/icons/`.
- `src/data/projects.js` — 6 karya foto dan 5 karya video.
- `src/data/contact.js` — email, WhatsApp, Instagram, dan YouTube.

Catatan karya:

- Karya foto memakai cover dari `src/assets/images/`; slot ke-6 (`Persiapan Take`) memakai
  `foto-6.jpeg`, crop detail rig kamera dari sesi yang sama.
- Karya video hanya menampilkan thumbnail 16:9 dan membuka YouTube atau Google Drive di tab baru
  (tanpa iframe).
- Tautan video divalidasi di `src/utils/video-link.js`. `videoUrl` yang kosong atau tidak dikenali
  membuat kartu tampil sebagai poster non-klik berlabel **"Segera hadir"**, sehingga tidak pernah ada
  tautan mati.

## Dokumentasi

- [`docs/prd.md`](docs/prd.md) — kebutuhan produk dan acceptance criteria.
- [`docs/tasks.md`](docs/tasks.md) — checklist pengerjaan per phase.
- [`docs/design-ui.md`](docs/design-ui.md) — arah desain dan aturan tampilan.
- [Dokumentasi Astro](https://docs.astro.build).

## Deployment

Situs ini statis dan dapat di-hosting di layanan seperti Vercel, Netlify, atau Cloudflare Pages
dengan build command `pnpm build` dan output directory `dist/`. Konfigurasi deploy tidak disimpan
di repo ini; proses deploy dikerjakan manual oleh pemilik portfolio.
