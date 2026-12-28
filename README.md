# Pustaka & Game Buku 52shuku

Situs statis untuk GitHub Pages: katalog 10.205 novel GL 52shuku plus mode main (bingo, gacha, swipe, arcade, profil). Arcade juga punya tarot, tier list, tes pembaca, apotek mood, tebak suka, mesin waktu tahun rilis, Orbit Kemiripan Novel, mini-game visual, dan Arcade 3D layar penuh: lari lorong, tebas buku, basket cerita, bowling pin buku, golf mini, ketapel tumpukan, biliar meja baca, lompat batu taman, dan plinko koin 3D. Zona Penulis mengumpulkan Hall of Fame, radar penulis kembar, duel penulis, koleksi, garis waktu, gacha kartu pengarang, dan roda acak penulis. Antarmuka bahasa Indonesia.

## Data

Paket katalog diekstrak oleh `scripts/build_data.py` dari `bundle-catalog.tar.gz`.

Runtime yang dipakai situs:

- `assets/data/home.json` — 24 novel awal
- `assets/data/index.json` — indeks ringkas 10.205 novel
- `assets/data/teasers.json` — cuplikan satu kalimat
- `assets/data/syn/chunk-00.json` … `chunk-19.json` — sinopsis Indonesia panjang, dimuat saat novel dibuka

Bangun ulang data:

```bash
python3 scripts/build_data.py
```

## Lokal

```bash
python3 -m http.server 8080
```

Buka `http://127.0.0.1:8080`.

## Privasi indeks

Setiap halaman memakai `noindex, nofollow`. `robots.txt` menolak semua perayap.
