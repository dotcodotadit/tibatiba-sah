---
version: alpha
name: Tiba-Tiba Sah
description: "Landing page jasa undangan digital custom pernikahan dan lamaran sejak 2024. Amplop yang mengecap dirinya sendiri: SAH."
colors:
  janur-tua: "#173F35"
  janur: "#E8B93C"
  janur-terang: "#F2C95C"
  sirih: "#8C2F39"
  melati: "#FBF7EE"
  tinta: "#1E2420"
  daun: "#DCE8DC"
  putih: "#FFFFFF"
  garis-kartu: "#E3DDCF"
  wa: "#25D366"
typography:
  display-hero:
    fontFamily: Fraunces
    fontSize: "clamp(2.6rem, 6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.05
  display-section:
    fontFamily: Fraunces
    fontSize: "clamp(1.9rem, 4vw, 2.6rem)"
    fontWeight: 600
    lineHeight: 1.15
  display-harga:
    fontFamily: Fraunces
    fontSize: "clamp(2.4rem, 6vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.1
  body:
    fontFamily: Plus Jakarta Sans
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  body-lead:
    fontFamily: Plus Jakarta Sans
    fontSize: "clamp(1.05rem, 1rem + 0.6vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.9rem
    fontWeight: 700
    lineHeight: 1.4
rounded:
  kartu: 18px
  amplop: 18px
  hp: 36px
  hp-layar: 26px
  pill: 999px
  stempel: 50%
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 1.6rem
  lg: "clamp(2rem, 4vw, 3.5rem)"
  section: "clamp(3rem, 7vw, 4.5rem)"
  gutter: "clamp(1rem, 5vw, 4rem)"
  lebar-maks: 1240px
  sentuh-min: 44px
motion:
  cepat: 180ms
  sedang: 520ms
  ease-out: "cubic-bezier(.22,1,.36,1)"
components:
  header:
    backgroundColor: "{colors.janur-tua}"
    textColor: "{colors.melati}"
    padding: "0.9rem {spacing.gutter}"
  tombol-pesan:
    backgroundColor: "{colors.janur}"
    textColor: "{colors.janur-tua}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem"
    height: 48px
  tombol-garis:
    backgroundColor: transparent
    textColor: "{colors.melati}"
    rounded: "{rounded.pill}"
    padding: "0.9rem 1.6rem"
    height: 48px
  chip-tema:
    backgroundColor: transparent
    textColor: "{colors.tinta}"
    rounded: "{rounded.pill}"
    padding: "0.4rem 1rem"
    height: 44px
  chip-tema-aktif:
    backgroundColor: "{colors.janur-tua}"
    textColor: "{colors.melati}"
    rounded: "{rounded.pill}"
    height: 44px
  kartu-tema:
    backgroundColor: "{colors.putih}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.kartu}"
    padding: 1rem
  badge-unggulan:
    backgroundColor: "{colors.sirih}"
    textColor: "{colors.putih}"
    rounded: "{rounded.pill}"
    padding: "0.15rem 0.6rem"
  tabel-harga:
    backgroundColor: "{colors.melati}"
    textColor: "{colors.tinta}"
    rounded: "{rounded.kartu}"
    padding: "clamp(1.4rem, 4vw, 2.2rem)"
  stempel:
    backgroundColor: "rgba(251, 247, 238, 0.85)"
    textColor: "{colors.sirih}"
    rounded: "{rounded.stempel}"
    size: "clamp(88px, 14vw, 118px)"
  wa-melayang:
    backgroundColor: "{colors.wa}"
    rounded: "{rounded.stempel}"
    size: 58px
---

# DESIGN.md — Tiba-Tiba Sah

> **Baca file ini sebelum kerja UI apa pun di repo ini.** File ini adalah
> kontrak visualnya. Bila sebuah permintaan akan melanggar aturan di sini,
> sebutkan aturan mana yang dilanggar dan tanya dulu sebelum mengerjakan.
> Token di YAML di atas adalah nilai yang sah; CSS (`css/tokens.css`,
> `css/style.css`, `css/responsive.css`) harus cocok dengannya.

## Overview

**tiba-tiba sah.** — tagline resmi **"undangan digital custom"**, berjalan
**sejak 2024**. Jasa undangan digital pernikahan dan lamaran: 112 tema (23 Basic, 84 Premium, 5 Wedding Game),
tamu tanpa batas, jadi 1×24 jam setelah data lengkap, Basic Rp80 ribu,
Premium Rp120 ribu, Wedding Game paket khusus Rp250 ribu. Satu halaman, satu tujuan: **chat WhatsApp yang serius**.

Ide besarnya: **amplop yang mengecap dirinya sendiri: SAH.** Bahasa visualnya
diambil dari benda pernikahan Indonesia sendiri — janur kuning di depan
rumah, amplop undangan, buku tamu, momen penghulu bilang "sah" — bukan dari
template elegan generik. Nama merek yang jenaka adalah asetnya; headline
menjual manfaat, nama menutupnya sebagai punchline.

Satu elemen berani saja: **stempel melingkar TIBA-TIBA SAH** yang mengecap
miring. Ia muncul hanya di tiga tempat: hero, sudut paket Premium, dan
penutup. Di semua tempat lain halaman tenang dan disiplin. Kalau logo dan
nama ditutup, halaman ini harus tetap terasa milik Tiba-Tiba Sah; kalau masih
bisa milik vendor mana pun, desainnya belum selesai.

Logo adalah logo asli pemilik, jangan pernah digambar ulang dengan font lain:
versi putih transparan di header hijau (`assets/images/logo-tiba-tiba-sah-putih.png`),
versi hitam transparan di footer melati (`assets/images/logo-tiba-tiba-sah.png`),
versi persegi "since 2024" untuk favicon dan JSON-LD
(`assets/images/logo-square.png`). OG image tetap foto produk, bukan logo.

## Colors

Palet bahan pernikahan Indonesia, bukan krem-emas generik:

- **Hijau Janur Tua `#173F35`** — latar section gelap (header, hero, fitur,
  penutup), teks di atas terang, tombol aktif. Warna utama merek.
- **Kuning Janur `#E8B93C`** — warna tindakan: tombol Pesan, garis janur,
  angka countdown, stempel penutup. Hover tombol `#F2C95C`.
- **Merah Sirih `#8C2F39`** — aksen hemat: stempel, badge unggulan, nomor
  langkah. Tidak pernah jadi latar besar; sedikit agar tetap terasa penting.
- **Putih Melati `#FBF7EE`** — latar terang utama dan teks di atas hijau.
  Putih hangat yang kontrasnya dijaga hijau tua, bukan cokelat tanah.
- **Tinta Daun `#1E2420`** — teks badan.
- **Daun Pisang `#DCE8DC`** — latar lembut (langkah, harga, flap amplop),
  teks sekunder di atas hijau, placeholder gambar katalog.
- Putih murni `#FFFFFF` hanya untuk permukaan kartu dan layar HP contoh;
  garis kartu `#E3DDCF`; hijau WhatsApp `#25D366` hanya tombol melayang.

Aturan pakai: hijau tua dan putih melati bergantian per section, kuning untuk
tindakan, merah sirih untuk penanda. Tidak ada warna baru tanpa menambahkannya
ke token di file ini dan `css/tokens.css` sekaligus.

## Typography

Dua keluarga, keduanya Google Fonts gratis:

- **Fraunces** (display, bobot 500–700) — serif yang elegan sekaligus
  jenaka. Untuk headline hero, judul section, nama pasangan di undangan
  contoh, angka harga, nomor langkah. Tidak untuk teks badan.
- **Plus Jakarta Sans** (badan/UI, bobot 400–800) — font buatan Indonesia,
  bersih di HP, dan itu sendiri cerita merek. Semua teks, tombol, label.

Skala fluid dengan `clamp()`, tidak ada ukuran tetap yang melompat antar
perangkat: hero `clamp(2.6rem, 6vw, 4.5rem)`, judul section
`clamp(1.9rem, 4vw, 2.6rem)`, angka harga `clamp(2.4rem, 6vw, 3rem)`,
lead `clamp(1.05rem, 1rem + 0.6vw, 1.25rem)`, badan 1rem/1.6. Lebar baris
badan di bawah 70ch; headline hero maksimal 12ch agar bertumpuk berani.
Headline utuh satu suara — tidak ada aksen satu kata italic atau berwarna.

## Layout

Vanilla HTML/CSS/JS tanpa build tool; deploy Cloudflare Pages tidak berubah.
Lebar konten maksimum **1240px** terpusat, gutter fluid
`clamp(1rem, 5vw, 4rem)`, padding section `clamp(3rem, 7vw, 4.5rem)`.
Urutan section tetap: header ramping → hero amplop + HP contoh → cara pesan
4 langkah → katalog terkurasi → fitur sebagai manfaat tamu → testimoni asli →
harga buku tamu → FAQ → penutup stempel besar → footer. Setiap section
menjawab satu keraguan calon pengantin atau mengantar ke tombol pesan.

Hero adalah amplop undangan: di dalamnya mockup HP berisi undangan contoh
hidup yang terasa seperti undangan asli — sampul foto penuh dari preview tema
nyata (dipotong dari area foto kolase preview agar nama pasangan lain tidak
ikut tampil, file `assets/images/tema/sampul-*.webp`), tombol Buka Undangan,
lalu scroll di dalam HP menampilkan pembuka, hitung mundur hidup, akad &
resepsi, galeri, amplop digital, buku tamu/RSVP contoh, dan penutup. Chip
tema (Floral 7, Minimalist 6, Islamic 2, Jawa) mengganti sampul, aksen warna
undangan contoh, galeri, serta nama tema + harga + tautan pesan di bawah HP
tanpa keluar halaman. Demo dibangun HTML/CSS/JS di halaman, bukan iframe
eksternal; amplop dan RSVP contoh interaktif di tempat tanpa mengirim data.
Katalog menampilkan 8 tema
unggulan dulu, lalu grid sisanya dengan tab pemisah paket (Semua 112 /
Basic Rp80 ribu 23 / Premium Rp120 ribu 84 / Wedding Game Rp250 ribu 5) yang bekerja bersama filter
kategori Bahasa Indonesia (Floral, Minimalis, Adat & Daerah, Islami &
Elegan, Parallax & Game, Lamaran & Pernikahan, Acara Keluarga) dan tombol
lihat semua; data tema hanya dari `js/themes-data.js`, bersumber dari akun
Invee pemilik (tema Free 1 kredit = Basic, Premium 2 kredit = Premium;
Wedding Game 5 kredit = paket khusus Rp250 ribu, keputusan pemilik 19 Des 2026).
Link undangan aktif 1 tahun sejak diterbitkan, bisa diperpanjang.

## Elevation & Depth

Datar dan bergaris, bukan kartu melayang seragam. Satu-satunya shadow besar
adalah amplop hero (`0 24px 48px rgba(0,0,0,.35)`); tombol WhatsApp melayang
shadow kecil (`0 10px 24px rgba(0,0,0,.25)`). Kartu tema dan testimoni cukup
garis `1px #E3DDCF` di atas putih. Kedalaman datang dari pergantian latar
hijau/melati/daun dan dari benda (amplop, buku tamu, stempel), bukan dari
shadow abu yang sama di semua elemen.

## Shapes

Radius berbeda per benda, tidak satu radius untuk semua: amplop, kartu tema,
testimoni, dan tabel harga 18px; bingkai HP 36px dengan layar 26px; tombol
dan chip pill penuh 999px; stempel dan tombol WhatsApp lingkaran penuh.
Stempel bergaris ganda `4px double` merah sirih, miring −12°, seperti cap
asli yang tidak pernah lurus sempurna. Flap amplop segitiga daun pisang.
Tabel harga adalah halaman buku tamu: garis horizontal berulang tiap 36px,
paket Premium dipisah garis putus-putus.

## Components

- **Header** — sticky, hijau janur tua, logo putih asli, nav Tema/Harga/
  Testimoni (sembunyi ≤900px), tombol Pesan selalu ikut. Logo dan tautan
  nav target sentuh minimal 44px.
- **Tombol Pesan/WhatsApp** — pill kuning janur, teks hijau tua, bobot 800,
  tinggi minimal 48px (varian kecil 44px). Satu-satunya tombol primer;
  sekunder adalah tombol garis transparan. Semua CTA membuka WhatsApp
  dengan pesan berisi konteks (nama tema/paket) dan penanda `ref:` per
  section/tema. Nomor resmi **6285602316285**, diatur satu tempat saja di
  `js/config.js`; jangan hardcode nomor di tempat lain.
- **Chip tema** — pill bergaris hijau tua, aktif terisi hijau tua teks
  melati, tinggi 44px. Mengganti isi HP contoh (Floral, Minimalist, Islami,
  Tradisional).
- **Kartu tema katalog** — preview asli rasio 4/5 (`aspect-ratio`, tanpa
  layout shift), nama, harga paket, badge merah sirih "Unggulan" bila
  unggulan, dua aksi: Live Demo (garis) dan Pesan tema ini (kuning),
  masing-masing minimal 44px; di HP aksi bertumpuk.
- **Tab paket + filter kategori** — segmented control daun pisang
  bergaris hijau tua (Semua/Basic/Premium beserta jumlah tema) di atas
  pill filter kategori; keduanya bekerja bersama. Badge kartu selalu
  menyebut paketnya (Basic daun pisang, Premium merah sirih, Paket Khusus
  Wedding Game kuning janur, Unggulan digabung di badge yang sama). Di HP filter satu baris bisa digeser
  menyamping tanpa scrollbar terlihat.
- **Tabel harga buku tamu** — Basic Rp80 ribu, Premium Rp120 ribu, dan
  Wedding Game paket khusus Rp250 ribu berdampingan tiga kolom, Premium
  ditandai stempel kecil SAH; di ≤700px bertumpuk Basic, Premium, lalu
  Wedding Game, perbandingan tetap jelas. Tanpa klaim "hemat" tanpa
  dasar hitung.
- **FAQ** — `details/summary` asli, pertanyaan bobot 800 minimal 44px,
  jawaban maksimal 65ch. Pertanyaan yang faktanya belum final dijawab jujur
  mengarah ke admin, tidak dikarang (lihat Data Belum Final).
- **Stempel** — lihat Shapes; tiga ukuran: hero `clamp(88px,14vw,118px)`,
  Premium 76px, penutup 150px kuning di atas hijau.
- **Tombol WhatsApp melayang** — lingkaran 58px hijau WhatsApp, menghormati
  `safe-area-inset` kanan/bawah.

## Do's and Don'ts

Lakukan:

- Ambil bahan visual dari dunia pernikahan Indonesia: janur, amplop, buku
  tamu, stempel sah. Tampilkan produk asli yang bisa disentuh.
- Satu elemen berani (stempel), sisanya tenang. Bukti nyata: testimoni asli
  dari repo, foto pasangan dan tangkapan chat asli bila izin pemilik ada.
- Copy Bahasa Indonesia spesifik dan jujur; harga dan syarat apa adanya.
- Jaga aksesibilitas: skip link, fokus keyboard terlihat (outline kuning
  3px), aria pada kontrol, kontras teks lolos WCAG AA.

Jangan — ini daftar anti-AI-slop, semuanya dilarang:

- Palet krem + serif kontras tinggi + aksen terracotta/tanah liat generik,
  dan krem-emas khas semua vendor undangan.
- Gradien ungu SaaS, headline tengah dengan tiga kartu identik.
- Kartu rounded seragam dengan radius dan shadow abu yang sama di mana-mana.
- Eyebrow label all-caps di atas tiap heading; penanda section adalah
  lengkung janur dan judul kalimat biasa.
- Aksen satu kata italic/berwarna di headline.
- Fade/slide-in di semua section saat scroll.
- Ikon garis generik, foto stok orang, ilustrasi atau foto hasil AI.
- Copy template yang bisa ditempel ke usaha apa pun, misalnya "solusi
  terbaik untuk momen spesial Anda".
- Klaim hemat/diskon tanpa dasar hitung yang ditampilkan.
- Mengarang masa aktif, batas revisi, tema terlaris, testimoni, jam layanan,
  atau skema pembayaran. Yang belum final ditandai menunggu fakta pemilik.
- Menggambar ulang logo, mengganti font logo, atau memakai teks merek buatan
  menggantikan logo asli.

## Responsive

Layout berubah bentuk di tiap rentang, bukan sekadar mengecil. Breakpoint:
**1100 / 900 / 700 / 560 / 360px** plus landscape pendek
(`max-height:500px`). Strategi:

- **HP 320–430px** — satu kolom, CTA hero memenuhi lebar agar mudah
  dijangkau jempol, katalog 2 kolom ringkas, filter digeser menyamping,
  harga bertumpuk, logo mengecil di 320px agar tidak berebut ruang dengan
  tombol Pesan.
- **Tablet portrait 768px** — layout menengah yang disengaja: hero bertumpuk
  amplop terpusat maks 520px, katalog 3 kolom, langkah/testimoni/fitur
  2 kolom, harga tetap berdampingan.
- **Tablet landscape/laptop kecil 1024px** — hero dua kolom lebih ramping,
  katalog 3 kolom, langkah 4 kolom.
- **PC 1280–1920px** — konten dibatasi 1240px terpusat, katalog 4 kolom,
  hero seimbang, tidak melar di layar lebar.
- **Landscape HP pendek** — padding hero dan tinggi HP contoh dikurangi.

Teknik wajib: tipografi/spasi fluid `clamp()`, grid `minmax(0,1fr)` anti
overflow, tinggi layar HP contoh `min(430px, 62svh)`, `viewport-fit=cover`
+ `safe-area-inset` untuk tombol melayang dan footer, semua target sentuh
minimal **44px**, gambar katalog `aspect-ratio` agar tidak layout shift.
Tidak boleh ada scroll horizontal di lebar mana pun; verifikasi pada
320/390/430/768/1024/1280/1920 dan landscape pendek sebelum commit UI.

## Motion

Satu momen terorkestrasi saat muat: flap amplop membuka (600ms) lalu stempel
mengecap dengan overshoot kecil (500ms, jeda 550ms), selesai. Selebihnya
gerak hanya menjawab tindakan pengguna: membuka undangan contoh, mengganti
chip tema, membuka FAQ, hover tombol. Tanpa GSAP/Lenis; CSS saja cukup.
`prefers-reduced-motion` wajib dihormati: animasi flap/stempel mati dan
scroll halus dimatikan.

## Voice & Copy

Bahasa Indonesia, jenaka di nama dan satu-dua kalimat, selebihnya jelas dan
tenang — pengantin yang cemas butuh kepastian, bukan lelucon di tiap baris.
Headline manfaat di bawah 10 kata ("Undangan digital elegan, jadi besok."),
satu baris di bawahnya cara kerjanya, lalu tombol, lalu bukti cepat satu
baris. CTA menyebut persis yang terjadi: "Pesan via WhatsApp", "Pesan tema
ini", "Coba undangannya". Harga, waktu jadi, dan syarat ditulis apa adanya;
fitur ditulis sebagai manfaat tamu, bukan daftar istilah Inggris. Tanpa foto
stok dan ilustrasi AI: tampilkan produk dan bukti aslinya.

## Data Belum Final — Menunggu Fakta Pemilik

Jangan diisi karangan; FAQ dan halaman mengarah ke admin WhatsApp sampai
pemilik memberi fakta:

1. Biaya perpanjangan masa aktif (masa aktifnya sendiri sudah final:
   1 tahun sejak diterbitkan, Basic maupun Premium).
2. Batas revisi (berapa kali, sampai kapan) dan apakah custom di luar tema
   dilayani beserta biayanya.
3. 8 tema paling laris menurut penjualan (sekarang unggulan dipilih dari
   tema premium kategori beragam) dan izin foto pasangan/tangkapan chat asli.
4. Jam layanan admin dan skema pembayaran (lunas di muka atau DP).
5. Token Cloudflare Web Analytics bila mau dipasang (tempatnya disiapkan di
   komentar head `index.html`; penanda `ref:` CTA sudah jalan).

## Aset Preview Tema — Self-Hosted

Preview tema kini self-hosted di `assets/images/tema/<img>.webp`
(WebP lebar maks 640px, kualitas 75) dan dimuat dari sana
lebih dulu, dengan `onerror` fallback ke CDN lama lalu placeholder
bermerek `placeholder.webp` untuk 18 tema yang file CDN-nya belum ada
(2D Motion Adat, Elegant 3, Islamic 3, dan varian 2 beberapa acara)
`sgp1.vultrobjects.com`. Alasan: CDN lama berstatus storage class
VULTR_ARCHIVE sehingga lambat/timeout di browser HP dan katalog tampil
kosong (terverifikasi 19 Des 2026). Tema baru: tambahkan file WebP-nya
ke folder itu, jangan andalkan CDN eksternal untuk gambar katalog.

## Redesain Editorial 20 Des 2026 (cabang redesain-editorial-20261220, menunggu review pemilik)
Konsep A editorial adat premium + navbar pill melayang dan stempel hidup (B) + harga selalu terlihat, filter instan, sticky CTA mobile (C), di `css/editorial.css`. Hero melati dominan grid asimetris Fraunces raksasa reveal per kata, garis janur menggambar, katalog indeks 001-112, satu marquee. Belum push/merge/deploy sebelum pemilik review.
