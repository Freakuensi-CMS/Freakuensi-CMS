# CMS Frekuensi (panel admin)

Aplikasi Vite statis. Tidak punya server dan tidak menyimpan data: semua lewat API di folder `Backend`
(`/api/...` dan `/files/...`), jadi data yang diedit di sini langsung tersimpan di database dan tampil di Landing.

## Lokal
```
# terminal 1: cd ../Backend && npm run dev     (backend di :4000)
# terminal 2:
npm install
npm run dev                                    # http://localhost:5173
```

## Deploy
Build: `npm run build` → hasil di `dist/`. Root project: folder `CMS`.

**Vercel** — `vercel.json` meneruskan `/api` dan `/files` ke backend. Ganti alamat tujuan di file itu kalau domain backend berubah.

**Cloudflare Pages** — framework Vite, build command `npm run build`, output `dist`.
Tambah variabel `BACKEND_URL` (mis. `https://freakuensidb.vercel.app`). Proxy dikerjakan `functions/_middleware.js`.
