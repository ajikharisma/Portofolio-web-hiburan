import useFetch from '../hooks/useFetch';
import { API_KEY, BASE_URL } from '../utils/tmdb';
import ContentCard from '../components/ContentCard';

function Home(){
    // TODO 1: Fetch trending gabungan (movie+tv) minggu ini
    const { data, loading, error } = useFetch(
        `${BASE_URL}/trending/all/week?api_key=${API_KEY}`
    );

    return(
        <div className='space-y-6'>
            <h1 className='text-2xl sm:text-3xl font-bold text-red-700'>
                🔥 Trending Minggu Ini
            </h1>

            {/* TODO 2: Handle loading & error */}
            {loading && (
                <div className='flex justify-center items-center py-12'>
                    <p className='text-gray-400 animate-pulse'>Memuat data trending...</p>
                </div>
            )}

            {error && (
                <div className='p-4 bg-red-900/50 border border-red-500 rounded-lg text-red-200'>
                    Gagal memuat data: {error}
                </div>
            )}

            {/* TODO 3: Render Grid */}
            {!loading && !error && (
                <div className='grid gird-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4'>
                    {data?.results?.map((item) => (
                        <ContentCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default Home;