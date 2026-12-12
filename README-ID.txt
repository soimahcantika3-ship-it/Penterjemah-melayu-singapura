PENTERJEMAH MELAYU SINGAPURA — PANDUAN RINGKAS

ISI ZIP
- public/index.html, style.css, app.js: paparan laman web.
- server.js: pelayan yang memanggil AI.
- package.json: kebergantungan Node.js.
- .env.example: contoh tetapan rahsia API.

PENTING
Laman ini belum terus berfungsi dengan AI hanya dengan membuka index.html di Acode.
Ia memerlukan pelayan Node.js yang boleh dihoskan secara online dan kunci API.
Jangan masukkan kunci API ke dalam app.js atau fail yang boleh dilihat pelawat.
Kunci API mesti disimpan sebagai pemboleh ubah persekitaran di pelayan.

CARA MENJALANKAN DI KOMPUTER / HOSTING NODE.JS
1. Pasang Node.js.
2. Buka terminal dalam folder projek.
3. Jalankan: npm install
4. Salin .env.example menjadi .env.
5. Isi OPENAI_API_KEY dalam .env dengan kunci API anda.
6. Jalankan: npm start
7. Buka http://localhost:3000

UNTUK JADIKAN WEBSITE ONLINE
Muat naik keseluruhan folder projek ke hosting yang menyokong Node.js.
Tetapkan pemboleh ubah persekitaran OPENAI_API_KEY dan PORT pada hosting.
Selepas website online menggunakan HTTPS, buka melalui Chrome Android.
Pilih menu tiga titik > Tambahkan ke skrin utama / Install app.

KOS
Penggunaan AI melalui API mungkin dikenakan caj mengikut penggunaan dan akaun API.
ChatGPT dan OpenAI API ialah perkhidmatan berasingan; langganan ChatGPT tidak semestinya merangkumi kredit API.

KESELAMATAN
Jangan kongsi kunci API dengan sesiapa.
Jangan letak kunci API dalam HTML, CSS atau JavaScript bahagian public.
Untuk penggunaan awam, tambah had penggunaan/rate limit dan perlindungan spam sebelum dilancarkan.

Nota bahasa:
Melayu Singapura mempunyai variasi mengikut penutur dan situasi. Hasil AI ialah cadangan terjemahan; semak semula sebelum digunakan untuk urusan rasmi.
