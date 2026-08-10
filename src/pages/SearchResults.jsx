import { useSearchParams } from "react-router-dom";
import useFetch from '../hooks/useFetch';
import { API_KEY, BASE_URL } from '../utils/tmdb';
import ContentCard from '../components/ContentCard';

function SearchResults() {
    // TODO 1: Ambil query parameter 'q' dari  URL (?q=batman)
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';

    // TODO 2: Bikin URL fetch ke endpoint search/multi TMBD
    const url = query
        ? `${BASE_URL}/search/multi?api_key=${API_KEY}&query=${encodeURIComponent(query)}`
        : null;
    
    // TODO 3: Panggil custom hook useFetch
    const { data, loading, error } = useFetch(url);

    // TODO 4&5: Filter data agar hanya mengambil 'movie' atau 'TV'
    const filteredResults = data?.results?.filter(
        (item) => item.media_type === 'movie' || item.media_type === 'tv'
    ) || [];

    return (
        <div className="space-y-6">
            {/* Heading */}
            <h1 className="text-2xl font-bold text-black">
                Hasil pencarian untuk: <span className="text-blue-400">{query}</span>
            </h1>

            {/* State Loading */}
            {loading && (
                <div className="flex justify-center items-center py-12">
                    <p className="text-gray-400 animate-pulse">Memuat hasil pencarian...</p>
                </div>
            )}

            {/* State error */}
            {error && (
                <div className="p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200">
                    Gagal mengambil data: {error}
                </div>
            )}

            {/* State jika hasil kosong */}
            {!loading && !error && filteredResults.length === 0 && (
                <div className="text-center py-12 text-gray-400">
                    <p>Tidak ada film atau serial TV yang ditemukan untuk "{query}".</p>
                </div>
            )}

            {/* TODO 6: Render grid hasil */}
            {!loading && !error && filteredResults.length > 0 && (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {filteredResults.map((item) => (
                        <ContentCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default SearchResults;