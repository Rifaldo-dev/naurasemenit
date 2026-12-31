# Naura Semenit — website personal Naura

Rumah Naura di internet: blog aktivitas + semua episode cerita animasi semenit
[@naurasemenit](https://www.instagram.com/naurasemenit/). Situs statis murni
HTML + CSS + JavaScript + Markdown. Tanpa framework, tanpa build step, tanpa
file gambar biner — semua visual digambar dengan CSS/SVG.

## Struktur folder

```
index.html          halaman utama (hero, blog, episode, tentang)
assets/style.css    gaya visual balok mainan Naura
assets/app.js       memuat postingan Markdown, filter, pembaca postingan
posts/*.md          satu file Markdown per postingan blog
posts/index.json    daftar file postingan yang dimuat website
.nojekyll           agar GitHub Pages menyajikan file apa adanya
```

## Cara tambah postingan baru

1. Buat file baru di `posts/`, namanya `YYYY-MM-DD-judul-singkat.md`,
   misalnya `posts/2027-01-01-cerita-baru.md`.
2. Isi dengan frontmatter + isi blog suara orang pertama Naura:

   ```markdown
   ---
   title: Judul postingan
   date: 2027-01-01
   tag: Cerita
   reel: https://www.instagram.com/reel/XXXX/
   excerpt: Satu-dua kalimat ringkasan untuk kartu blog.
   ---

   Isi postingan di sini. Boleh **tebal**, *miring*,
   [tautan](https://contoh.com), dan daftar:

   - poin satu
   - poin dua
   ```

   - `tag` pilih salah satu: `Cerita`, `Horor`, `Sihir`, `Di Balik Layar`
     (chip filter di website mengikuti daftar ini).
   - `reel` boleh dikosongkan/dihapus kalau postingan tidak punya video.
   - `excerpt` boleh dikosongkan; website mengambil potongan awal isi.
3. Tambahkan nama file-nya ke `posts/index.json` (paling atas untuk yang
   terbaru — website juga mengurutkan berdasarkan `date`).
4. Commit + push. Selesai, postingan langsung muncul di blog.

Episode baru di grid "Semua episode" ditambah manual di `index.html`
(salin satu blok `<article class="episode-card">`, ganti poster SVG, judul,
hook, dan tautan Reel-nya).

## Cara mengaktifkan GitHub Pages

1. Push isi folder ini ke branch `main` repo `Rifaldo-dev/naurasemenit`.
2. Di GitHub buka repo → **Settings** → **Pages**.
3. Bagian **Build and deployment** → Source: **Deploy from a branch**.
4. Branch: `main`, folder: `/ (root)`. Klik **Save**.
5. Tunggu ±1 menit, website tayang di
   `https://rifaldo-dev.github.io/naurasemenit/`.
6. Pasang URL itu di bio Instagram @naurasemenit.

Catatan: blog memuat file Markdown lewat `fetch`, jadi website harus dibuka
lewat HTTP(S) (GitHub Pages atau server lokal), bukan file `index.html`
langsung dari disk.

## Menjalankan lokal

```bash
cd naura-website
python3 -m http.server 8000
# buka http://localhost:8000
```

Tokoh dan cerita orisinal. "Blocky" hanya soal proporsi balok mainan —
tidak ada nama, logo, atau aset Roblox di sini.
