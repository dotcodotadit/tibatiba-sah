# Tiba-Tiba Sah — Landing Page Undangan Digital

Landing page jasa undangan digital pernikahan/lamaran. Live: https://tibatiba-sah.pages.dev/

## Teknologi
Vanilla HTML/CSS/JS, tanpa framework dan tanpa build tool. Font Google Fonts
(Fraunces + Plus Jakarta Sans). Katalog 112 tema (23 Basic, 89 Premium) data-driven dari `js/themes-data.js`,
preview self-hosted, demo ke demo.invee.net.

## Struktur
- `index.html` — satu halaman: hero amplop + HP interaktif, cara pesan, katalog
  terkurasi + tab Basic/Premium + filter kategori, fitur, testimoni, harga, FAQ, penutup.
- `css/tokens.css` token warna/font, `css/style.css` gaya utama,
  `css/responsive.css` breakpoint.
- `js/config.js` — satu-satunya tempat nomor WhatsApp dan URL dasar.
- `js/themes-data.js` — data 112 tema dari akun Invee pemilik. `js/main.js` — render katalog, tab paket, filter,
  chip tema HP hero, CTA WhatsApp dengan parameter ref per section/tema.
- `assets/` — logo, ikon, gambar testimoni dan OG.

## Menjalankan lokal
`python3 -m http.server 5500` lalu buka http://localhost:5500
(Jangan buka via file://, katalog butuh server.)

## Deploy
Cloudflare Pages terhubung dari dashboard Cloudflare ke repo ini:
build command kosong, output directory root. Push ke branch yang terhubung
memicu deploy. Branch rombak direview dulu sebelum merge ke branch live.

## Analytics
Cloudflare Web Analytics disiapkan di komentar `<head>` index.html;
tempel token dari dashboard sebelum deploy. CTA WhatsApp membawa
`ref:` per section/tema di isi pesan untuk tahu sumber chat.

## Konfigurasi
Nomor WhatsApp dan Instagram hanya di `js/config.js` dan tautan footer.
Harga Basic Rp80.000 / Premium Rp120.000 ada di index.html dan data tema.

## Preview tema
Gambar preview tema self-hosted di `assets/images/tema/` (WebP 640px);
CDN lama hanya fallback `onerror`, lalu placeholder bermerek untuk tema
yang file CDN-nya belum ada. CDN lama berstatus archive sehingga
lambat/timeout di HP (19 Des 2026). Link undangan aktif 1 tahun sejak
diterbitkan dan bisa diperpanjang.
