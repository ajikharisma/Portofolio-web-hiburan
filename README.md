# 🎬 StreamVault

Aplikasi web untuk menjelajahi film dan serial TV — lengkap dengan pencarian global, detail konten, filter berdasarkan genre, dan fitur simpan tontonan favorit.

> 🔗 **Live Demo:** [belum di deploy]
> 📸 **Screenshot:** [![alt text](image.png)]

## ✨ Fitur

- 🧭 **Navigasi** antar halaman Beranda, Film, Serial TV, dan Ditandai
- 🔖 **Tandai (bookmark)** film maupun serial TV, tersimpan otomatis meski browser ditutup
- 🔍 **Pencarian global** — bisa dicari dari halaman manapun, hasil punya URL sendiri (`/search?q=...`)
- 🖼️ **Thumbnail poster** untuk setiap konten
- 🎛️ **Filter berdasarkan genre**, tersedia terpisah untuk halaman Film dan Serial TV
- 📄 **Halaman detail** — sinopsis, rating, genre, tahun rilis, durasi/jumlah musim
- 📱 **Responsive design**

## 🛠️ Tech Stack

| Kategori | Teknologi |
|---|---|
| Library | React 19 |
| Routing | React Router DOM |
| Styling | Tailwind CSS v4 |
| Animasi | Framer Motion |
| Build tool | Vite |
| Data | [TMDB (The Movie Database) API](https://www.themoviedb.org/documentation/api) |

## 🧠 Konsep React yang Diterapkan

- **Custom Hooks** — `useFetch` untuk logic fetching data yang reusable
- **Context API + `localStorage`** — daftar bookmark tetap tersimpan meski halaman di-refresh
- **URL Query Parameters** (`useSearchParams`) — hasil pencarian punya URL sendiri, bukan disimpan di state biasa
- **Dynamic Routing** — halaman detail terpisah untuk film (`/movie/:id`) dan serial TV (`/tv/:id`)
- **Data Normalization** — menyamakan perbedaan struktur data API antara film (field `title`) dan serial TV (field `name`)
- **Reusable Component** — `ContentCard` dipakai ulang di seluruh halaman (Beranda, Film, Serial TV, Pencarian, Ditandai)

## 📁 Struktur Folder

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── ContentCard.jsx
│   └── GenreFilter.jsx
├── pages/
│   ├── Home.jsx
│   ├── Movies.jsx
│   ├── TVShows.jsx
│   ├── SearchResults.jsx
│   ├── DetailPage.jsx
│   └── Bookmarked.jsx
├── context/
│   └── BookmarkContext.jsx
├── hooks/
│   └── useFetch.jsx
├── utils/
│   └── tmdb.js
└── App.jsx
```

## 🚀 Menjalankan Project Secara Lokal

```bash
# Clone repository
git clone [url-repo-kamu]
cd streamvault

# Install dependency
npm install
```

Buat file `.env` di root project, isi dengan API key TMDB kamu sendiri:
```
VITE_TMDB_API_KEY=api_key_kamu
```
> Dapatkan API key gratis di [themoviedb.org](https://www.themoviedb.org/settings/api) (pilih tipe **Developer**).

```bash
# Jalankan development server
npm run dev
```

Buka `http://localhost:5173` di browser.

## 📌 Rencana Pengembangan

- [ ] Halaman detail cast/pemeran
- [ ] Rekomendasi konten serupa di halaman detail
- [ ] Trailer/video preview

## 🙏 Atribusi

Data dan gambar disediakan oleh [The Movie Database (TMDB)](https://www.themoviedb.org/). Project ini tidak diendorse atau disertifikasi oleh TMDB.

## 👤 Dibuat oleh

[Aji Kharisma Atmaja]