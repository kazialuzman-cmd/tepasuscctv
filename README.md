```markdown
# tepasuscctv - static site

Instruksi cepat (deploy via GitHub -> Netlify)

1. Struktur file (root):
   - index.html
   - about.html
   - services.html
   - contact.html
   - header.html
   - footer.html
   - sitemap.xml
   - robots.txt
   - netlify.toml
   - assets/css/styles.css
   - assets/js/scripts.js
   - assets/img/* (logo, og-image, gallery images)

2. Ganti gambar & kontak
   - Taruh logo.png, og-image.jpg, gal1.jpg..gal4.jpg di /assets/img/
   - Perbarui nomor WA/email jika perlu.

3. Commit & push ke GitHub
```bash
git init
git add .
git commit -m "Initial commit: static site for tepasuscctv"
# Ganti USERNAME dan REPO dengan akun/repo Anda
git remote add origin git@github.com:USERNAME/REPO.git
git branch -M main
git push -u origin main
```

4. Deploy ke Netlify (connect GitHub)
- Login ke https://app.netlify.com → New site from Git → Connect to GitHub → pilih repo → Deploy.
- Build command: (kosong) — Publish directory: . 

5. Tambah custom domain
- Site settings → Domain management → Add custom domain → masukkan tepasuscctv.co.id
- Pilih Netlify DNS (direkomendasikan) atau ikuti instruksi record untuk registrar Anda.
- Setelah DNS terpasang, aktifkan "Enforce HTTPS" di Netlify.

6. Netlify Forms
- Contact form sudah memakai data-netlify="true". Submisi pertama akan muncul di Netlify Dashboard → Forms.

7. Google Search Console
- Pastikan sitemap.xml tersedia: https://tepasuscctv.co.id/sitemap.xml
- Tambah property di GSC → Submit sitemap → Request indexing homepage.

Butuh bantuan lebih lanjut?
- Jika mau, kirimkan username GitHub + nama repo (atau beri akses) supaya saya pandu langkah push atau cek config Netlify.
- Jika Anda gunakan registrar spesifik, saya bisa bantu langkah DNS pada provider tersebut (contoh: Niagahoster, Cloudflare, Namecheap).
```