# Committee Portal — AiScholar Conferences 2027

Laman jemputan jawatankuasa untuk IoTCEAI 2027 (Nanjing), ICBIS 2027 (Shanghai) dan ICAIFE 2027 (Tokyo). Staf akademik mengisi maklumat sendiri; data disimpan dalam Google Sheet.

## Peraturan kelayakan
| Jawatan | Syarat |
|---|---|
| General Chair | Professor sahaja |
| Publication Chair / Publication & Editor Chair / Technical Program Chair | Associate Professor ke atas |
| Technical Program Committee Member | Professor, Associate Professor atau Dr |

Peraturan disemak dua kali: di borang (pilihan yang tidak layak dikelabukan) dan di Apps Script (server).

## Struktur
```
index.html              Laman utama
iotceai-2027.html       Halaman IoTCEAI 2027
icbis-2027.html         Halaman ICBIS 2027
icaife-2027.html        Halaman ICAIFE 2027
positions.html          Jawatan & jadual kelayakan
apply.html              Borang permohonan
faq.html                Soalan lazim
config.js               SEMUA tetapan: conference, track, kuota, syarat, nama footer, visitor badge, SCRIPT_URL
assets/css/style.css    Reka bentuk (navy & emas)
assets/js/layout.js     Header & footer dikongsi oleh semua halaman
assets/js/cards.js      Kad conference & senarai kerusi
assets/js/home.js       Logik laman utama
assets/js/conference.js Logik halaman conference
assets/js/apply.js      Logik borang
apps-script/Code.gs     Backend Google Sheets (tidak perlu dimuat naik ke GitHub)
```

Tambah conference baru: tambah objek dalam `config.js` (termasuk `page`), salin `icbis-2027.html` kepada nama baru dan tukar `data-page` serta `data-conf`, kemudian kemas kini `CONFERENCES` dalam Code.gs.

## Langkah 1 — Google Sheet (backend)
1. Buat Google Sheet baru, contohnya "Committee Applications 2027".
2. **Extensions → Apps Script**, padam kod sedia ada, tampal isi `apps-script/Code.gs`, kemudian Save.
3. Pilih fungsi `setup` → **Run** → benarkan akses (Authorize).
4. **Deploy → New deployment → Web app**
   - Execute as: **Me**
   - Who has access: **Anyone**
5. Salin URL yang berakhir dengan `/exec`.

## Langkah 2 — GitHub Pages
1. Buat repo baru di GitHub (contoh: `committee-portal`), jenis Public.
2. Buka `config.js` dan tampal URL tadi: `SCRIPT_URL: "https://script.google.com/macros/s/…/exec"`
3. Upload semua fail (kecuali folder `apps-script` jika mahu) ke repo: **Add file → Upload files**.
4. **Settings → Pages → Source: Deploy from a branch → main / (root)** → Save.
5. Laman akan aktif dalam 1–2 minit di `https://<username>.github.io/committee-portal/`.

## Buka / tutup conference
Dalam `config.js`, setiap conference ada `status: "open"` atau `status: "closed"`.
- **open**: muncul di menu, laman utama dan borang.
- **closed**: halamannya kekal (pautan lama tidak rosak) tetapi berlabel "Applications closed", tiada butang Apply, dan tidak muncul dalam borang.

Tutup juga di server: dalam `Code.gs`, tambah `closed: true` pada conference itu dalam `CONFERENCES`, kemudian deploy **New version**.

## Mengurus permohonan
- Semua permohonan masuk ke tab **Applications** dengan status `Pending`.
- Tukar Status kepada **Approved / Rejected / Reserve**. Hanya `Approved` dikira dalam "x of y open" di laman web.
- Foto disimpan dalam folder Drive **Committee Portal Photos**.
- Menu **Committee → Export AiScholar format** menghasilkan tab `Export ICBIS2027` / `Export ICAIFE2027` dalam susun atur templat AiScholar → **File → Download → Microsoft Excel**.
- Notifikasi email: isi `NOTIFY_EMAIL` dalam Code.gs.

## Tambah conference baru
1. `config.js`: tambah objek dalam `conferences` (id, nama, tarikh, track, positions).
2. `Code.gs`: tambah entri sama dalam `CONFERENCES`, kemudian **Deploy → Manage deployments → Edit → New version**.

> Setiap kali Code.gs diubah, mesti deploy **versi baru**. Jika tidak, perubahan tidak akan berkuat kuasa.
