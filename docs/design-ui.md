# Design Guidelines — Photography & Videography Portfolio

## 1. Arah Visual

Portfolio ini adalah **portfolio visual**, bukan landing page produk. Karya (foto dan video) menjadi fokus utama; UI harus terasa netral, tenang, dan tidak bersaing dengan gambar.

Arah visual:
- **Photo-first**: gambar memimpin, teks mendukung.
- UI netral dengan whitespace lega; jangan memenuhi setiap area dengan card.
- Background light: putih/off-white. Background dark: navy pekat.
- Teks utama light: navy; dark: near-white.
- Pink dipakai tipis sebagai aksen (highlight kata, garis kecil, detail aktif).
- **Light/dark mode wajib berfungsi** dengan kontras yang memadai di kedua tema.
- Tanpa gradient dekoratif berat, glassmorphism, atau efek neon.

## 2. Color Palette

Gunakan token semantik yang sama di seluruh komponen (lihat `src/styles/global.css`). Jangan menulis nilai hex langsung di komponen.

| Token | Light mode | Dark mode | Kegunaan |
|---|---|---|---|
| Background | `#FFFFFF` | `#0B1220` | Latar utama |
| Surface | `#F8FAFC` | `#121B2E` | Area pembeda yang lembut |
| Ink (text primary) | `#0F172A` | `#F1F5F9` | Heading dan teks utama |
| Muted (text secondary) | `#475569` | `#94A3B8` | Deskripsi dan metadata |
| Primary | `#1D4ED8` | `#2563EB` | Tombol solid |
| Primary strong | `#1E40AF` | `#1D4ED8` | Hover tombol solid |
| Link | `#1D4ED8` | `#7DB0FF` | Tautan teks di dark perlu lebih terang |
| Focus | `#1D4ED8` | `#7DB0FF` | Outline focus-visible |
| Accent | `#DB2777` | `#EC4899` | Highlight dan aksen |
| Line | `#E2E8F0` | `#233047` | Garis pemisah tipis |

Aturan:
- Tombol solid tetap biru dengan teks putih di kedua tema.
- Tautan teks memakai token `link`, bukan `primary`, agar kontras di dark tetap aman.
- Jangan menggunakan semua warna aksen sekaligus pada satu komponen.
- Dark mode diaktifkan lewat class `.dark` pada `<html>` (bukan media query saja), sehingga pilihan pengguna tersimpan.

## 3. Typography

- Maksimal dua keluarga font; prioritaskan sans-serif bersih.
- Heading semibold/bold, body regular dengan line-height nyaman.
- Hero heading adalah elemen tipografi paling dominan; nama fotografer harus terbaca dalam satu pandangan.
- Hindari terlalu banyak ukuran font berbeda.

Skala awal:
- Hero heading: `text-4xl` sampai `text-6xl` sesuai breakpoint.
- Section heading: `text-2xl` sampai `text-4xl`.
- Body: `text-base` atau `text-lg`.
- Metadata/badge: `text-sm`, huruf kapital untuk label kecil bila perlu.

## 4. Layout dan Spacing

- Container terpusat dengan lebar maksimum konsisten (`max-w-6xl`/`72rem`).
- Padding horizontal responsif: `px-5` mobile, naik pada desktop.
- Jarak antar-section: `py-20` sampai `py-28` pada desktop; lebih kecil pada mobile.
- Teks panjang memakai lebar baca nyaman (`max-w-prose` atau `max-w-2xl`).
- Gunakan grid hanya saat membantu pemindaian karya.
- `scroll-padding-top` wajib memperhitungkan navbar sticky.

## 5. Komponen dan Section

### Navbar
- Ringan, sticky, border bawah tipis, latar semi-transparan dengan blur halus.
- Nama/logo teks di kiri.
- Link navigasi di kanan pada desktop; menu ringkas di mobile.
- Hover link navigasi memakai garis bawah `accent` setebal 2px (tanpa background); garis muncul dari kiri dan dihormati `prefers-reduced-motion`.
- **Theme toggle** selalu terlihat (desktop dan mobile), dengan `aria-label` dan `aria-pressed` yang benar.
- Jangan membuat navbar terlalu tinggi atau penuh dekorasi.

### Hero
- **Foto profil bulat** adalah elemen identitas utama:
  - Wadah `aspect-square` + `rounded-full` + `overflow-hidden`.
  - Gambar `object-cover` dengan `object-position` yang menjaga wajah/kepala tidak terpotong (default fokus agak ke atas, mis. `50% 30%`).
  - Ukuran responsif: ±`size-40` mobile, `size-48` tablet, `size-64` desktop.
  - `alt` deskriptif menyebut nama pemilik atau konteks foto.
  - Placeholder avatar netral dipakai sampai foto asli tersedia — jangan memakai wajah orang lain.
- Urutan visual: foto + nama + role (`Fotografer · Videografer · Editor Video`) + deskripsi singkat.
- Desktop: dua kolom (teks kiri, foto kanan). Mobile: bertumpuk dan terpusat (foto + teks), kembali rata kiri mulai `sm`.
- CTA utama biru: **Lihat Karya** → `#projects`.
- CTA sekunder outline: **Hubungi Saya** → `#contact`.
- Pink hanya untuk aksen kecil (titik setelah nama, garis).
- Efek autofokus foto: di desktop, empat sudut tipis meluncur masuk dan berubah `accent` saat hover, lalu foto singkat blur → tajam (tanpa zoom). Di perangkat sentuh hanya sudut yang mengunci sekali setelah load; foto LCP tidak dianimasikan. Hormati `prefers-reduced-motion`.

### About
- Teks langsung pada layout, tidak perlu card.
- Ringkas, 1–2 paragraf, menyebut bidang fotografi, video, dan editing.
- Tanpa klaim pengalaman, klien, atau penghargaan yang tidak benar.

### Skills
- Dua baris marquee selebar layar dengan border tipis atas/bawah; baris kedua bergerak berlawanan arah.
- Tiap item berupa label berikon (Fotografi, Video, Tools), dipisah border kanan; bukan card.
- Baris dibentuk per kategori, jadi satu kategori tidak pernah terpecah ke baris lain.
- Marquee berhenti saat hover. Saat `prefers-reduced-motion`, animasi mati, duplikat disembunyikan, dan item wrap.
- Hindari progress bar atau persentase yang mengesankan pengukuran palsu.

### Projects
- Bagian visual terpenting setelah hero, dibagi dua blok: **Fotografi** dan **Video** (sub-heading `h3`).
- **Galeri foto (mozaik):**
  - 2 kolom di mobile dan tablet, 3 kolom di desktop, gap rapat (`gap-3`/`gap-4`).
  - Foto mengikuti rasio aslinya (campuran potret, lanskap, persegi) agar terasa seperti mozaik, bukan grid seragam.
  - Tanpa border card, shadow, atau overlay; cukup `rounded-xl` dan `object-cover`.
  - Saat hover, foto membesar halus (±3%) di dalam bingkai `rounded-xl`; efek dilewati saat `prefers-reduced-motion`.
  - Caption ringkas di bawah gambar: judul, `kategori · tahun`, deskripsi maksimal 2 baris.
- **Video:** grid 1 kolom mobile, 2 kolom tablet, 3 kolom desktop; baris terakhir dirata-tengahkan agar tidak menggantung di kiri.
- Kartu video: thumbnail 16:9 dengan overlay tombol play dan badge "Video"; klik membuka tautan YouTube atau Google Drive di tab baru.
- Kartu video tanpa URL tampil sebagai poster non-klik dengan label "Segera hadir" — jangan pernah membuat tautan mati.
- Informasi: judul, kategori/tahun, deskripsi singkat.
- Tidak ada lightbox, filter kategori, atau embed pemutar di tahap ini.
- Video tidak boleh memuat iframe di halaman; hanya thumbnail.

### Contact
- Ajakan jelas dan personal.
- Email, WhatsApp, dan Instagram sebagai tautan langsung.
- Tanpa form palsu dan tanpa daftar harga.

### Footer
- Satu lapis: grid dua kolom di mobile dan tablet, empat kolom di desktop.
- Kolom: brand + tagline, Navigasi, Terhubung, dan Berbasis di. Brand dan lokasi melebar penuh saat grid masih dua kolom.
- Label kolom `text-xs` uppercase dengan letter-spacing lebar.
- Tautan memakai tinggi minimal 44px agar nyaman disentuh.
- Divider tipis (`line`), lalu copyright tahun berjalan terpusat.
- Minimalis: tanpa band CTA, card, shadow, atau dekorasi tambahan; tidak ada area gelap khusus di footer.

## 6. Buttons dan Link

- Primary button: background `primary`, teks putih.
- Secondary button: border `line`, teks `ink`, hover ke surface/link.
- Hover terlihat tetapi halus (perubahan warna/border, bukan animasi besar).
- Semua elemen interaktif punya focus state jelas di light dan dark (`focus-visible`).
- Area klik minimal ±44px pada perangkat sentuh.

## 7. Border, Radius, dan Shadow

- Radius konsisten: `rounded-lg` untuk kontrol, `rounded-xl`/`rounded-2xl` untuk kartu, `rounded-full` untuk foto profil.
- Border tipis (`line`) sebagai pemisah utama.
- Shadow hanya bila benar-benar membantu kedalaman; jangan di semua elemen.
- Hindari neon, glow, dan gradient dominan.

## 8. Motion dan Interaction

- Animasi bersifat **penguat**, bukan pertunjukan.
- Library: `motion` (vanilla JS, tanpa React), hanya untuk reveal saat load dan scroll.
- Efek reveal: `opacity` 0→1 + `translateY` ±16px, durasi ±400–500ms, easing keluar.
- Elemen yang sudah terlihat saat halaman dibuka dianimasikan langsung dengan stagger ±80ms; elemen di bawah lipatan dipicu saat ±20% masuk viewport. **Sekali jalan** per elemen.
- Teks hero boleh fade-in saat load, tetapi **foto profil hero tidak dianimasikan** karena elemen LCP.
- State awal reveal diterapkan lewat CSS yang dipicu kelas `reveal-init` dari skrip inline di `<head>`; watchdog 4 detik membuka paksaan tampilan bila skrip reveal gagal, sehingga konten tetap terbaca tanpa JavaScript.
- Konten tetap tampil penuh jika JavaScript gagal (progressive enhancement).
- Saat `prefers-reduced-motion: reduce`, animasi dilewati sepenuhnya.
- Transisi hover/focus tetap singkat (`transition-colors`).

## 9. Responsive Rules

- Mobile diperiksa lebih dulu.
- Navbar (termasuk theme toggle + tombol menu) tidak boleh overflow.
- Hero heading membungkus natural; foto profil tidak mendorong konten keluar container.
- Grid projects menjadi satu kolom pada layar kecil; galeri foto tetap 2 kolom dengan caption ringkas.
- CTA tetap mudah disentuh.
- Gambar tidak melampaui container dan tidak menyebabkan horizontal scroll.
- Uji minimal pada 390px, 768px, dan desktop.

## 10. Accessibility

- Semantic HTML (`header`, `nav`, `main`, `section`, `footer`).
- Section memiliki ID konsisten untuk anchor navigation.
- Urutan heading logis (satu `h1` di hero).
- `alt` deskriptif untuk gambar konten; `alt=""` untuk dekoratif.
- Kontras teks memenuhi WCAG AA di light dan dark.
- Jangan mengandalkan warna saja untuk informasi.
- Semua link/tombol dapat diakses keyboard dan memiliki nama aksesibel (termasuk ikon theme toggle).
- Thumbnail video tetap punya teks alternatif dan indikator “Tonton di YouTube/Google Drive”.

## 11. Hal yang Harus Dihindari

- Tampilan seperti admin dashboard.
- Terlalu banyak card dan border dekoratif.
- Gradient di hampir semua section.
- Shadow tebal dan glassmorphism berlebihan.
- Terlalu banyak warna aksen.
- Progress bar skill berbentuk persentase tanpa dasar.
- Animasi berlebihan, parallax, atau scroll-jacking.
- Video embed/iframe yang memperlambat halaman.
- Teks placeholder yang dibiarkan pada website production.
- Menampilkan karya, pengalaman, atau pencapaian yang tidak benar.

## 12. Prinsip Akhir

Prioritaskan karya, keterbacaan, konsistensi, dan kecepatan. Pengunjung harus langsung memahami siapa pemilik portfolio, apa yang bisa dikerjakan (foto, video, editing), karya apa yang bisa dilihat, dan bagaimana cara menghubunginya — di tema terang maupun gelap.
