# Senja Cafe by Tya's Kitchen

Landing page promosi untuk **Senja Cafe by Tya's Kitchen** — kedai kopi Nusantara yang lahir dari cahaya sore. Dibangun sebagai _single page_ statis dengan React + Vite, bertema senja (krem hangat, amber, jingga, dan espresso gelap), dengan kopi sebagai minuman utama.

> **Status data:** tanggal soft opening, alamat, email, akun Instagram, domain `senjacafe.id`, menu, dan harga di proyek ini adalah **data contoh (placeholder)**. Ganti dengan informasi resmi sebelum dipublikasikan.

## Fitur

- **Hero sinematik** — lengkungan foto dua cangkir latte, matahari senja berlapis, stempel berputar, kartu signature, dan info tanggal soft opening.
- **Cerita, Signature, Ruang & Suasana** — section editorial dengan layout bento, marquee bergerak, dan animasi _reveal_ saat digulir.
- **Menu lengkap (modal)** — 3 signature unggulan + 4 kategori di dalam modal: tab Signature, Kopi, Non-Kopi, Pendamping (total 20 item). Mendukung navigasi keyboard (panah, `Tab`/`Shift+Tab` terkurung di dalam dialog, `Esc`), klik latar untuk menutup, dan fokus yang kembali ke tombol pemicu. Setiap item bisa langsung ditambahkan ke keranjang.
- **Keranjang & pemesanan ambil di kedai** — tambah item dari kartu signature maupun modal menu, lalu buka drawer keranjang dari tombol **Keranjang** di navbar (dengan lencana jumlah item). Di dalamnya: ubah jumlah (1–20 porsi per item), hapus item, subtotal otomatis, formulir Nama, WhatsApp, rencana pengambilan (Hari pembukaan / Setelah pembukaan), dan catatan opsional. Setelah dikirim, muncul struk bernomor pesanan (`SK-0001`, berurutan) yang bisa ditunjukkan saat mengambil. Keranjang dan riwayat pesanan tetap tersimpan setelah halaman dimuat ulang.
- **Hitung mundur langsung** — menuju Minggu, 17 Januari 2027 pukul 16.00 WIB. Setelah waktunya lewat, hitung mundur berhenti di nol dan menampilkan pesan bahwa pintu sudah terbuka.
- **Formulir antrean pembukaan** — validasi nama & email, pesan kesalahan berbahasa Indonesia, status sukses berupa "tiket undangan" bernomor antrean, deteksi email duplikat (tanpa membedakan huruf besar/kecil), dan data tersimpan di `localStorage` (`senja-kopi-waitlist`) sehingga tetap muncul setelah halaman dimuat ulang.
- **Kunjungan** — alamat, jam buka, jam emas, tautan Google Maps, dan peta ilustratif SVG lokal kawasan Kebayoran Baru (penanda lokasi, label jalan, tombol "Petunjuk arah" ke Google Maps). Tanpa iframe/API key, jadi tidak ada permintaan ke pihak ketiga, tidak ada kunci API, dan peta tetap tampil meski offline atau pemblokir pelacak aktif.
- **Footer** — tautan navigasi, kontak, _wordmark_ besar, dan tautan kembali ke atas.
- **SEO & sosial** — judul & deskripsi yang dioptimalkan, URL kanonik, Open Graph + Twitter Card dengan gambar bagikan `og-image.jpg` (1200×630), data terstruktur JSON-LD (`CafeOrCoffeeShop` + acara soft opening), `robots.txt`, `sitemap.xml`, dan `site.webmanifest` (bisa dipasang sebagai aplikasi di layar utama).
- **Responsif** — diuji dari lebar 320 px hingga 1920 px. Navigasi berubah menjadi menu layar penuh di layar ≤ 960 px; modal menu berubah menjadi tumpukan vertikal yang bisa digulir di layar ≤ 760 px; keranjang tampil sebagai panel samping di desktop dan layar penuh di ponsel.
- **Aksesibilitas & kenyamanan** — tautan "Lewati ke konten" yang langsung menuju `<main>`, atribut ARIA pada navigasi/tab/dialog/formulir, fokus terlihat, focus trap pada menu seluler, modal, dan keranjang (dengan fokus kembali ke pemicu), pengumuman perubahan keranjang untuk pembaca layar, dukungan `prefers-reduced-motion`, font di-_host_ lokal, dan _lazy loading_ gambar.

## Teknologi

| Bagian     | Pilihan                                                                 |
| ---------- | ----------------------------------------------------------------------- |
| Framework  | React 19 + Vite 8                                                       |
| Ikon       | `lucide-react`                                                          |
| Font       | Instrument Serif (display) & Plus Jakarta Sans Variable (body), lokal via `@fontsource` |
| Styling    | CSS kustom dengan variabel di `:root` (tanpa framework CSS)             |
| State      | React Context (`CartProvider` / `useCart`) + `localStorage`             |
| Gambar     | Foto Unsplash yang diunduh & dikompres ke WebP di `src/assets/`         |
| Pengujian  | `playwright-core` + Google Chrome (skrip opsional di `scripts/`)        |

## Menjalankan proyek

Prasyarat: Node.js 20+ dan npm.

```bash
npm install       # pasang dependensi
npm run dev       # server pengembangan (default http://localhost:5173)
npm run build     # build produksi ke folder dist/
npm run preview   # pratinjau hasil build
```

`vite.config.js` mengaktifkan `server.host: true`, sehingga server pengembangan juga bisa diakses dari perangkat lain di jaringan lokal.

### Deploy

Hasil `npm run build` adalah situs statis di `dist/` yang bisa diunggah ke layanan hosting statis mana pun (Netlify, Vercel, Cloudflare Pages, GitHub Pages, dsb.). Jika dipasang di subdirektori (mis. `username.github.io/senja-cafe/`), atur opsi `base` di `vite.config.js`.

Sebelum rilis, ganti domain contoh `https://senjacafe.id` di `index.html` (kanonik, Open Graph, JSON-LD), `public/robots.txt`, dan `public/sitemap.xml` dengan domain produksi, lalu perbarui tautan `SITE` di `src/data/site.js`.

## Struktur proyek

```text
senja-kopi/
├─ index.html                  # metadata, Open Graph/Twitter, JSON-LD, favicon, manifest
├─ public/
│  ├─ favicon.png              # ikon tab browser (logo Senja Cafe)
│  ├─ apple-touch-icon.png     # ikon untuk pintasan di layar utama perangkat Apple
│  ├─ icon-192.png, icon-512.png, icon-maskable-512.png  # ikon PWA (site.webmanifest)
│  ├─ og-image.jpg             # gambar bagikan media sosial 1200×630
│  ├─ site.webmanifest         # nama, warna tema, dan ikon saat dipasang sebagai aplikasi
│  ├─ robots.txt               # izin perayap + lokasi sitemap
│  └─ sitemap.xml              # peta situs untuk mesin pencari
├─ scripts/
│  ├─ shoot.mjs                # tangkapan layar per section (desktop/tablet/ponsel)
│  └─ interact.mjs             # pemeriksaan interaksi, aksesibilitas, responsif, keranjang
└─ src/
   ├─ main.jsx                 # titik masuk + impor font & CSS
   ├─ App.jsx                  # susunan section + CartProvider + CartDrawer
   ├─ assets/
   │  ├─ brand/                # logo Senja Cafe by Tya's Kitchen (ikon, judul, tagline PNG transparan)
   │  └─ *.webp                # 9 foto (hero, interior, roaster, menu, sunset)
   ├─ components/
   │  ├─ Navbar.jsx            # navbar sticky, active link, tombol keranjang, menu seluler
   │  ├─ Hero.jsx              # hero + kartu signature + stempel
   │  ├─ Marquee.jsx           # pita teks bergerak
   │  ├─ Story.jsx             # cerita & statistik
   │  ├─ MenuSection.jsx       # 3 kartu signature + tombol tambah + pemicu modal
   │  ├─ MenuModal.jsx         # modal menu lengkap (tab, focus trap, tambah item)
   │  ├─ AddToCartButton.jsx   # tombol tambah item reusable (kartu & modal)
   │  ├─ CartDrawer.jsx        # drawer keranjang, checkout, struk pesanan
   │  ├─ Experience.jsx        # bento ruang & suasana
   │  ├─ Opening.jsx           # hitung mundur + formulir antrean + tiket sukses
   │  ├─ Visit.jsx             # alamat, jam buka, kontak
   │  ├─ VisitMap.jsx          # peta ilustratif SVG + penanda + tombol petunjuk arah
   │  ├─ Footer.jsx            # footer & wordmark
   │  ├─ Reveal.jsx            # pembungkus animasi saat digulir
   │  ├─ Brand.jsx             # logo Senja Cafe by Tya's Kitchen (navbar & footer)
   │  ├─ Icons.jsx             # ikon SVG kustom
   ├─ context/
   │  └─ CartContext.jsx       # state keranjang, persistensi, pembuatan pesanan
   ├─ data/
   │  ├─ site.js               # tautan nav, tanggal pembukaan, kontak, alamat, opsi pengambilan
   │  └─ menu.js               # data signature & kategori menu modal (dengan id & harga)
   ├─ hooks/useCountdown.js    # logika hitung mundur
   ├─ utils/currency.js        # formatRupiah() → "Rp38.000"
   └─ styles/
      ├─ base.css              # token warna/font, reset, tombol, navbar, hero, marquee
      ├─ sections.css          # cerita, signature, modal menu
      ├─ closing.css           # ruang, pembukaan, formulir antrean
      ├─ visit-footer.css      # kunjungan, peta, footer
      ├─ responsive.css        # breakpoint tablet & menengah
      ├─ responsive-mobile.css # breakpoint ponsel & prefers-reduced-motion
      └─ cart.css              # keranjang, tombol tambah, checkout, struk
```

## Kustomisasi

| Ingin mengubah…                | Berkas                                                                                     |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| Tanggal & jam soft opening     | `OPENING_DATE`, `OPENING_DATE_LABEL`, `OPENING_TIME_LABEL`, `OPENING_TICKET_DATE` di `src/data/site.js` (hitung mundur memakai zona waktu `+07:00`) |
| Opsi rencana pengambilan       | `PICKUP_OPTIONS` di `src/data/site.js` (`title` untuk pilihan, `detail` untuk keterangan, `receipt` untuk baris di struk) |
| Alamat, email, Instagram, tautan peta | objek `SITE` di `src/data/site.js` (`address` untuk teks satu baris, `addressLines` untuk footer) |
| Jam buka & ringkasan footer    | `HOURS` dan `HOURS_SUMMARY` di `src/data/site.js`                                          |
| Menu, harga, deskripsi         | `src/data/menu.js` (`signatures` untuk kartu, `menuCategories` untuk modal)                |
| Item yang bisa masuk keranjang | setiap item wajib punya `id` unik dan `price` (dalam ribuan rupiah); `AddToCartButton` menghitung harga rupiah lewat `priceToRupiah()` |
| Batas jumlah per item          | `MAX_QTY` di `src/context/CartContext.jsx` (default 20)                                     |
| Awalan kode pesanan            | `SK-` di `placeOrder()` pada `src/context/CartContext.jsx`                                  |
| Logo & ikon                   | `src/components/Brand.jsx` (ukuran & susunan), `src/assets/brand/` (berkas logo), `public/favicon.png`, `public/apple-touch-icon.png`, `public/icon-*.png` |
| Nama & kontak brand            | objek `SITE` di `src/data/site.js` (`name`, `fullName`, `instagram`, `email`, `address`, `mapsUrl`) |
| SEO, Open Graph, JSON-LD       | `index.html` (judul, deskripsi, `https://senjacafe.id`, jam buka di JSON-LD); teks jam di JSON-LD perlu disamakan manual dengan `HOURS` bila berubah |
| Gambar bagikan media sosial    | `public/og-image.jpg` (1200×630) — ambil tangkapan layar hero 1200×630 lalu kompres ke JPEG |
| Palet warna & font             | variabel `:root` di bagian atas `src/styles/base.css`                                       |
| Foto                           | ganti berkas di `src/assets/` (nama sama) atau sesuaikan impor di komponen                 |
| Peta ilustratif                | `src/components/VisitMap.jsx` (SVG: blok kota, jalan, label, penanda); tautan arah memakai `SITE.mapsUrl` di `src/data/site.js` |
| Teks section                   | langsung di komponen terkait (`Hero.jsx`, `Story.jsx`, `Experience.jsx`, `Opening.jsx`, dst.) |

Catatan kecil:

- Kartu signature di bagian "Signature" dan modal menu memakai dua sumber data terpisah (`signatures` vs `menuCategories[0]`). Jika menambah menu signature, perbarui keduanya agar konsisten — termasuk `id` dan `price`-nya.
- Tombol "Buka di Google Maps" dan "Petunjuk arah" memakai `SITE.mapsUrl`. Untuk menandai titik lokasi asli, ganti dengan koordinat atau nama tempat yang sebenarnya. Peta di situs adalah ilustrasi, bukan peta berskala.
- Logo, favicon, ikon PWA, dan `og-image.jpg` dibuat dari logo resmi "SENJA CAFE — By Tya's Kitchen"; teks brand di seluruh situs (judul, meta, salinan, footer) memakai nama "Senja Cafe" / "Senja Cafe by Tya's Kitchen". Kunci `localStorage` (`senja-kopi-*`) dan awalan kode pesanan (`SK-`) sengaja dipertahankan agar data lama tetap terbaca.

## Catatan tentang keranjang & pemesanan

Fitur keranjang dan pemesanan juga merupakan **demo front-end tanpa backend**:

- Isi keranjang disimpan di `localStorage` dengan kunci `senja-kopi-cart` (array `{ id, name, price, qty }`), sehingga tidak hilang saat halaman dimuat ulang. Data yang rusak atau diubah manual dibersihkan dan digabung berdasarkan `id`.
- Pesanan yang berhasil dibuat disimpan di `localStorage` dengan kunci `senja-kopi-orders` (kode pesanan, nama, WhatsApp, rencana pengambilan, catatan, rincian item, jumlah, total, dan waktu dibuat).
- Kode pesanan dihitung dari jumlah pesanan yang sudah tersimpan di peramban tersebut (`SK-0001`, `SK-0002`, …), bukan dari basis data bersama.
- Setelah pesanan dibuat, keranjang dikosongkan dan struk ditampilkan. Tidak ada pembayaran online, email, atau pesan WhatsApp yang benar-benar dikirim; pembayaran dilakukan saat pengambilan di kedai.
- Rencana pengambilan "Hari pembukaan" mengacu pada soft opening (17 Januari 2027, 16.00 WIB) dan "Setelah pembukaan" mulai 18 Januari 2027. Sesuaikan `PICKUP_OPTIONS` bila jadwal berubah.
- Untuk penggunaan nyata, hubungkan `placeOrder()` di `CartDrawer.jsx`/`CartContext.jsx` ke API/DB, kirim notifikasi ke pelanggan dan kedai, lalu pindahkan validasi ke sisi server.
- Untuk menguji ulang dari awal, hapus kunci `senja-kopi-cart` dan `senja-kopi-orders` di Application → Local Storage.

## Catatan tentang formulir antrean

Formulir antrean juga **demo front-end tanpa backend**:

- Data pendaftar (nama, email, nomor antrean, waktu daftar) hanya disimpan di `localStorage` peramban pengguna dengan kunci `senja-kopi-waitlist`.
- Tidak ada email/notifikasi yang benar-benar dikirim, dan nomor antrean dihitung dari jumlah entri di peramban tersebut (mulai dari `001`), bukan dari basis data bersama.
- Untuk penggunaan nyata, hubungkan `handleSubmit` di `src/components/Opening.jsx` ke API/DB (mis. Supabase, Firebase, Formspree, atau endpoint sendiri) dan pindahkan validasi ke sisi server.
- Untuk menguji ulang dari awal, hapus kunci `senja-kopi-waitlist` di Application → Local Storage, atau klik "Daftar dengan email lain" pada kartu sukses.

## Skrip verifikasi (opsional)

Folder `scripts/` berisi pembantu pengujian visual dan interaksi memakai `playwright-core` dengan Google Chrome yang terpasang di komputer. Chrome **tidak** diunduh otomatis.

```bash
# dengan dev server berjalan di http://127.0.0.1:5173
node scripts/shoot.mjs 1440 900 desktop        # screenshot hero + tiap section (desktop)
node scripts/shoot.mjs 390 844 mobile          # screenshot ponsel
node scripts/shoot.mjs 768 1024 tablet         # screenshot tablet

node scripts/interact.mjs http://127.0.0.1:5173 desktop
node scripts/interact.mjs http://127.0.0.1:5173 mobile
node scripts/interact.mjs http://127.0.0.1:5173 cart       # keranjang & pemesanan (desktop)
node scripts/interact.mjs http://127.0.0.1:5173 cartmobile # keranjang di ponsel (390×844 & 320×640)
node scripts/interact.mjs http://127.0.0.1:5173 sweep      # 20 lebar layar: overflow & bentrok navbar
node scripts/interact.mjs http://127.0.0.1:5173 motion     # prefers-reduced-motion
```

- Jalankan tiap blok `interact.mjs` di proses terpisah (seperti di atas) agar stabil di mesin dengan memori terbatas.
- Total saat ini **150 pemeriksaan**: 43 desktop, 22 mobile, 49 cart, 13 cartmobile, 21 sweep, dan 2 motion.
- Tangkapan layar dan laporan JSON disimpan di folder sementara OS: `<tmp>/senja-shots` (bisa diubah lewat variabel lingkungan `SHOT_DIR`).
- Lokasi Chrome bisa diatur lewat `CHROME_PATH` bila tidak berada di `C:/Program Files/Google/Chrome/Application/chrome.exe`.
- Gunakan `http://127.0.0.1:5173` (bukan `localhost`) untuk menghindari bentrok dengan server lain yang mungkin berjalan di IPv6 `::1`.

Cakupan `interact.mjs`: tautan navigasi & penanda section aktif, animasi reveal, modal menu (peran ARIA, tab, panah keyboard, focus trap, `Esc`, klik latar, pemulihan fokus & scroll, pengguliran kategori panjang), hitung mundur yang berdetak, validasi & status sukses formulir antrean, deteksi email duplikat, menu seluler, modal pada ponsel, keranjang (tambah dari kartu & modal, lencana navbar, gabung item, ubah jumlah & batas, hapus, subtotal, persistensi setelah muat ulang, focus trap/`Esc`/pemulihan fokus, validasi checkout & fokus ke kolom bermasalah, struk & kode pesanan berurutan, keamanan teks nama, pengosongan keranjang, `localStorage`), tampilan keranjang ponsel tanpa overflow, overflow horizontal di 20 lebar layar (320–1920 px), serta mode gerak minimal.

## Aksesibilitas & performa

- Semua gambar memiliki `alt` deskriptif (dekoratif diberi `alt=""`), dimensi `width`/`height` tercantum untuk mengurangi pergeseran tata letak, dan gambar di bawah lipatan memakai `loading="lazy"`.
- Modal menu: `role="dialog"`, `aria-modal="true"`, `aria-labelledby`, tab dengan `role="tab"`/`aria-selected`/`aria-controls`, panel `role="tabpanel"`, dan `aria-label` harga dalam ribuan rupiah.
- Keranjang: drawer memakai `role="dialog"`, `aria-modal="true"`, `aria-labelledby="cart-title"`, focus trap, `Esc`, klik latar, fokus awal ke tombol tutup, dan pengembalian fokus ke pemicu. Tombol jumlah/hapus memiliki `aria-label`, status `aria-disabled` pada batas jumlah, dan perubahan penting diumumkan lewat _live region_ (`role="status"`, `aria-live="polite"`).
- Hitung mundur memakai `role="timer"` dengan `aria-label` yang diperbarui; angka visual diberi `aria-hidden` agar pembaca layar tidak membacakan setiap detik.
- Formulir: `<label>` eksplisit, `aria-invalid`, `aria-describedby` yang menunjuk pesan kesalahan, dan fokus otomatis ke kolom bermasalah pertama.
- `prefers-reduced-motion: reduce` menonaktifkan animasi, transisi, marquee, dan efek reveal.
- Font disajikan dari bundel sendiri (tanpa permintaan ke Google Fonts); Instrument Serif hanya memuat subset Latin, dan seluruh gambar, ikon, peta, serta font dimuat dari domain sendiri — **tidak ada permintaan pihak ketiga saat runtime**.
- Menu seluler memindahkan fokus ke tautan pertama saat dibuka, menjebak `Tab`/`Shift+Tab` di antara tombol menu dan tautan di dalamnya, menutup dengan `Esc`, lalu mengembalikan fokus ke tombol menu.
- Metadata lengkap: `lang="id"`, `theme-color`, kanonik, Open Graph/Twitter, JSON-LD, `noscript`, `robots.txt`, `sitemap.xml`, dan manifest PWA.

## Kredit

- Foto: [Unsplash](https://unsplash.com) (diunduh dan dikonversi ke WebP untuk keperluan demo).
- Font: [Instrument Serif](https://fonts.google.com/specimen/Instrument+Serif) & [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) via Fontsource (lisensi SIL Open Font License).
- Ikon: [Lucide](https://lucide.dev) (ISC License).
