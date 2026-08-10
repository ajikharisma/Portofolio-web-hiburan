import { useState } from 'react';
import useFetch from '../hooks/useFetch';
import { API_KEY, BASE_URL } from '../utils/tmdb';
import ContentCard from '../components/ContentCard';
import GenreFilter from '../components/GenreFilter';

function TVShows() {
    // State genre terpilih
    const [selectedGenre, setSelectedGenre] = useState(null);

    // Fetch daftar genre khusus Serial TV
    const { data: genreData } = useFetch(
        `${BASE_URL}/genre/tv/list?api_key=${API_KEY}`
    );

    // URL dinamis berdasarkan genre khusus TV
    const tvUrl = selectedGenre
        ? `${BASE_URL}/discover/tv?api_key=${API_KEY}&with_genres=${selectedGenre}`
        : `${BASE_URL}/tv/popular?api_key=${API_KEY}`;

    // Fetch data Serial TV
    const { data, loading, error } = useFetch(tvUrl);

    return (
        <div className="space-y-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-black">📺 Serial TV</h1>

            {/* Filter Genre */}
            <GenreFilter
                genres={genreData?.genres || []}
                selectedGenre={selectedGenre}
                onSelectGenre={setSelectedGenre}
            />

            {/* State Loading & Error */}
            {loading && (
                <div className="flex justify-center items-center py-12">
                    <p className="text-gray-400 animate-pulse">Memuat serial TV...</p>
                </div>
            )}

            {error && (
                <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
                    Gagal memuat serial TV: {error}
                </div>
            )}

            {/* Render Grid & Inject media_type: 'tv' secara manual */}
            {!loading && !error && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {data?.results?.map((tv) => (
                        <ContentCard
                            key={tv.id}
                            item={{ ...tv, media_type: 'tv' }}
                        />
                    ))}
                </div>
            )}
        </div>
    );
}

export default TVShows;