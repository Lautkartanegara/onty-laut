# Sparta Group — Agoge Trading Academy

Website statis (HTML/CSS/JS murni) untuk akademi trading Forex & Crypto **Sparta Group**. Siap di-hosting gratis di **GitHub Pages**.

## Struktur
```
index.html
assets/
  css/style.css
  js/main.js
  favicon.svg
  img/  (helmet, shield, chart, lab)
```

## Cara upload ke GitHub Pages
1. Buat repository baru di GitHub, misalnya `sparta-group`.
2. Upload seluruh isi folder ini (index.html + folder assets) ke branch `main`.
3. Buka **Settings → Pages**, pilih Source: `Deploy from a branch`, Branch: `main` / `(root)`, lalu **Save**.
4. Website aktif di `https://USERNAME.github.io/sparta-group/` dalam 1–2 menit.

## Yang perlu Anda ganti (placeholder)
Cari teks dalam tanda kurung siku `[...]` di `index.html`:
- `62XXXXXXXXXX` — nomor WhatsApp (juga di `assets/js/main.js`, variabel `WA_NUMBER`)
- `Rp [harga]` — harga paket
- `[Testimoni ...]`, `[Nama Alumni]` — testimoni asli alumni
- `[jumlah]` — statistik akademi
- `[email]`, `[alamat]`, `[instagram]` — kontak

Library via CDN: Lenis (smooth scroll) & Motion (animasi, versi vanilla dari Framer Motion).
