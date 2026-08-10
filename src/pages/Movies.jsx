import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { API_KEY, BASE_URL } from '../utils/tmdb';
import ContentCard from '../components/ContentCard';
import GenreFilter from '../components/GenreFilter';

function Movies() {
    // TODO 1: State genre terpilih
    const [selectedGenre, setSelectedGenre] = useState(null);

    // TODO 2: Fetch daftar genre khusus film
    const { data: genreData } = useFetch(
        `${BASE_URL}/genre/movie/list?api_key=${API_KEY}`
    );

    // TODO 3: URL dinamis berdasarkan genre
    const moviesUrl = selectedGenre
        ? `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_genres=${selectedGenre}`
        : `${BASE_URL}/movie/popular?api_key=${API_KEY}`;

    // TODO 4: Fetch data film
    const { data, loading, error } = useFetch(moviesUrl);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-black">🎬 Film</h1>

            {/* TODO 5: Filter Genre */}
            <GenreFilter
                genres={genreData?.genres || []}
                selectedGenre={selectedGenre}
                onSelectGenre={setSelectedGenre}
            />

            {/* State Loading & Error */}
            {loading && (
                <div className="flex justify-center items-center py-12">
                    <p className="text-gray-400 animate-pulse">Memuat daftar film...</p>
                </div>
            )}

            {error && (
                <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
                    Gagal memuat film: {error}
                </div>
            )}

            {/* Render Grid & Inject media_type: 'movie' secara manual */}
            {!loading && !error && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {data?.results?.map((movie) => (
                        <ContentCard
                            key={movie.id}
                            item={{ ...movie, media_type: 'movie' }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Movies;