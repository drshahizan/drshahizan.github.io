# Agentic AI dalam P&P · Hari Agentic AI UTM

Laman bengkel untuk pensyarah UTM semua fakulti: **Membina dan Menguji Ejen Bantuan Pengajaran & Pembelajaran (P&P)**
30 Disember 2026 · 2.30 – 4.00 petang · Dewan Al-Ghazali, Pusat Islam UTM

## Struktur folder
```
agentic-pnp/
├── mula/index.html       Mula Di Sini: satu laluan untuk sesi (alamat pendek /mula/)
├── index.html            Laman utama (poster, objektif, penceramah, soalan lazim)
├── 404.html              Halaman ralat + pengalihan pautan lama (contoh kod QR dalam slaid)
├── style.css, custom.css, script.js
├── bengkel/              Tentang sesi
│   ├── tentatif.html
│   ├── generatif-vs-agentic.html
│   ├── alat-ai.html
│   └── etika.html
├── latihan/              Latihan bengkel
│   ├── index.html        Hab latihan
│   ├── permulaan-gemini-workspace.html
│   └── 0-persediaan.html … 7-dashboard-clo.html
├── permainan/            7 permainan interaktif (index.html = hab)
├── panduan/              Panduan 1–6 klik demi klik + kad-rujukan.html (index.html = hab)
├── sumber/               index.html = hab Sumber
│   ├── bank-idea.html    Bank Idea Agentic P&P (88 aktiviti, 11 fasa termasuk UTM e-Learning)
│   ├── prompt.html       Pusat Prompt
│   ├── slaid.html        Paparan slaid (50)
│   ├── glosari.html
│   ├── selepas-bengkel.html  Bahan sesi + Pelan 30 Hari
│   ├── kajian-kes.html   Kajian Kes: 11 laman sebenar
│   ├── infografik.html   Galeri 23 infografik
│   ├── data-latihan.html Pusat Data Latihan (dataset rekaan + kunci jawapan)
│   ├── galeri-ejen.html  Galeri Ejen Peserta
│   ├── hubungi.html      Hubungi & Sokongan
│   └── log-kemas-kini.html
└── assets/
    ├── data/             Data REKAAN: CSV, workspace/, latihan/, elearning/ (fail contoh import Moodle)
    ├── downloads/        Slaid PPTX/PDF, Pek_Bengkel_Agentic_PnP.pdf, Pek_Data_Latihan.zip
    ├── images/  slides/  infografik/ (23 infografik: penuh, w1200, w600)
    └── js/               permainan.js, halaman.js, jadual.js (jadual sesi untuk jalur 'Kini'), qrcode.js (MIT), tetapan.js, galeri.js
```

## Kemas kini tanpa membina semula
| Fail | Untuk apa |
|---|---|
| `assets/js/tetapan.js` | Pautan borang Galeri, rakaman sesi, emel, kumpulan komuniti, dan ID Google Analytics (pilihan). Kosong = "Akan dimaklumkan". |
| `assets/js/galeri.js` | Senarai ejen dalam Galeri Ejen Peserta. Salin satu blok `{ ... }` untuk menambah ejen. |
| `sumber/log-kemas-kini.html` | Rekod perubahan laman. |

Pautan lama (contoh `latihan-2-pembantu-kursus.html`) dihalakan secara automatik ke lokasi baharu melalui `404.html`.

## Penerbitan di GitHub Pages
Salin folder ini ke repositori `drshahizan.github.io` sebagai `agentic-pnp/`, kemudian commit dan push.
Laman akan tersedia di https://drshahizan.github.io/agentic-pnp/

Jika nama folder lain digunakan, kemas kini `BASE` dalam meta tag (canonical, og:url), `sitemap.xml` dan `robots.txt`.

Reka bentuk menggunakan `style.css` yang sama dengan laman `bdc/`, ditambah `custom.css`.
