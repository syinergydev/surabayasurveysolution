# Surabaya Survey Solution — catatan perubahan (redesain)

Hero Home (foto, overlay, teks, tombol, ukuran) dikunci: foto area hero identik piksel dengan aslinya (diuji).
Hanya ditambah: 3 slot foto otomatis (slot 1 = foto asli; slot 2-3 = DSC00899 & IMG_20200418_124326), indikator, panah, tombol jeda, dan menghormati reduced-motion.
Hero halaman dalam (About, Services, Projects, Contact) tidak diubah.

## Halaman yang disusun ulang
Home, About, Services, Projects, Contact, Blog (indeks), 6 artikel (tipografi, header, daftar isi, artikel terkait), Quotation (header + pembungkus).
Konten teks asli dipertahankan; foto/video/embed asli dipertahankan.

## Fitur
Header menempel saat scroll, header solid di halaman tanpa foto hero, tombol WhatsApp melayang, scroll reveal, filter proyek (jenis survei), lightbox gambar (keyboard: Esc, panah), daftar isi artikel, tabel "title block" proyek, tabel sewa alat, galeri dokumentasi.

## SEO & teknis
lang=id, canonical absolut, meta description dirapikan, JSON-LD ProfessionalService (data dari situs asli), sitemap.xml, alt text pada gambar, lazy-load, WebP responsif (srcset), font lokal (Poppins, IBM Plex), video preload=none + poster, satu H1 per halaman.
Tautan menu/footer/blog diarahkan ke halaman kanonis. tel: diperbaiki.

## Angka
- ±93 gambar relevan berbeda dipakai di seluruh situs (total, bukan per halaman).
- ±100 butir informasi terstruktur (proyek, paket sewa, tahapan, layanan, statistik, kontak, dst.).

## Pengujian (Chromium, otomatis)
Tidak ada horizontal overflow di 1440 px dan 390 px (8 halaman). Filter proyek, lightbox, slideshow, autoplay, reduced-motion, menu HP: lulus. 0 tautan internal/aset hilang di 13 halaman.
Belum diuji: tablet 768/1024 px secara visual, browser selain Chromium, perangkat fisik.

## Perlu dicek manual
- Form Quotation (admin-ajax WP), Jotform, Google Maps butuh server/online: tidak berfungsi penuh di GitHub Pages dan tidak bisa diuji di sini.
- Foto hero asli hanya 720x548 px (terkunci, tidak diganti).
- Nomor WA kedua 62895335893497 (CTA About lama) belum terverifikasi; tidak ditampilkan di desain baru.
- Statistik "50+ proyek, 35+ kota, 7 tahun" berasal dari situs asli; belum terverifikasi. Teks tahun berdiri diseragamkan ke "Februari 2020" (About).
- Tarif sewa dari flyer 2023: dicantumkan dengan catatan konfirmasi.
- Judul artikel "Bojojegoro" diperbaiki menjadi "Bojonegoro" pada tampilan (URL tidak diubah).
- File index.html?p=... dan folder wp-json adalah sisa WordPress lama, tidak ditautkan lagi.
