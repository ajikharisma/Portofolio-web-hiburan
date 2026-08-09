// Configuration file for TMDB API

export const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
export const BASE_URL = 'https://api.themoviedb.org/3';

// Base URL khusus untuk gambar poster/thumbnail (ukuran w500)
// Contoh penggunaan: `${IMAGE_BASE_URL}${movie.poster_path}`
export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';