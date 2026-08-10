import { useParams, useNavigate } from 'react-router-dom';
import useFetch from '../hooks/useFetch';
import { API_KEY, BASE_URL, IMAGE_BASE_URL } from '../utils/tmdb';
import { useBookmark } from '../context/BookmarkContext';

function DetailPage({ type }) {
    const { id } = useParams();
    const navigate = useNavigate();

    const url = `${BASE_URL}/${type}/${id}?api_key=${API_KEY}`;
    const { data, loading, error } = useFetch(url);

    const { toggleBookmark, isBookmarked } = useBookmark();
    const bookmarked = data ? isBookmarked(data.id) : false;

    if (loading) {
        return (
            <div className="flex justify-center items-center py-20">
                <p className="text-gray-400 animate-pulse text-sm">Memuat detail konten...</p>
            </div>
        );
    }

    if (error || !data) {
        return (
            <div className="p-6 bg-red-950/50 border border-red-500/30 rounded-xl text-center my-8 max-w-md mx-auto">
                <p className="text-red-200 text-sm font-medium">Gagal memuat detail konten.</p>
                <button
                    type="button"
                    onClick={() => navigate(-1)}
                    className="mt-4 px-4 py-1.5 bg-gray-800 hover:bg-gray-700 text-white rounded-lg text-xs font-medium transition-colors cursor-pointer"
                >
                    Kembali
                </button>
            </div>
        );
    }

    const displayTitle = data.title || data.name || 'Tanpa Judul';
    const releaseYear = (data.release_date || data.first_air_date)?.slice(0, 4) || '—';
    const backdropUrl = data.backdrop_path ? `https://image.tmdb.org/t/p/w1280${data.backdrop_path}` : null;
    const rating = data.vote_average ? data.vote_average.toFixed(1) : 'N/A';

    const handleBookmarkClick = () => {
        toggleBookmark({ ...data, media_type: type });
    };

    return (
        <div className="space-y-6 pb-12">
            {/* Tombol Kembali Ringkas */}
            <button
                type="button"
                onClick={() => navigate(-1)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-gray-900 hover:bg-gray-800 text-gray-300 hover:text-white border border-gray-800 text-xs font-medium transition-colors cursor-pointer w-fit"
            >
                <svg
                    width="16"
                    height="16"
                    className="w-4 h-4 shrink-0 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" />
                </svg>
                <span>Kembali</span>
            </button>

            {/* Card Utama */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 border border-gray-800 shadow-xl">
                {backdropUrl && (
                    <div className="relative h-48 sm:h-64 md:h-80 w-full overflow-hidden">
                        <img
                            src={backdropUrl}
                            alt={displayTitle}
                            className="w-full h-full object-cover opacity-25"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/60 to-transparent" />
                    </div>
                )}

                <div className={`p-6 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 ${backdropUrl ? '-mt-20 sm:-mt-32' : ''}`}>

                    {/* Poster */}
                    <div className="md:col-span-4 lg:col-span-3 flex justify-center md:justify-start">
                        <div className="w-44 sm:w-52 md:w-full aspect-[2/3] rounded-xl overflow-hidden shadow-lg border border-gray-700/50 bg-gray-800 shrink-0">
                            {data.poster_path ? (
                                <img
                                    src={`${IMAGE_BASE_URL}${data.poster_path}`}
                                    alt={displayTitle}
                                    className="w-full h-full object-cover"
                                />
                            ) : (
                                <div className="flex items-center justify-center h-full text-gray-500 text-xs">
                                    Poster Tidak Tersedia
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Informasi & Detail */}
                    <div className="md:col-span-8 lg:col-span-9 space-y-4 flex flex-col justify-end">
                        <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2.5 py-0.5 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[11px] font-medium rounded-md">
                                    {type === 'movie' ? '🎬 Film' : '📺 Serial TV'}
                                </span>
                                <span className="text-gray-400 text-xs font-medium">
                                    {releaseYear}
                                </span>
                                {data.runtime ? (
                                    <span className="text-gray-400 text-xs font-medium">• {data.runtime}m</span>
                                ) : null}
                                {data.number_of_seasons ? (
                                    <span className="text-gray-400 text-xs font-medium">• {data.number_of_seasons} Musim</span>
                                ) : null}
                            </div>

                            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                                {displayTitle}
                            </h1>
                            {data.tagline && (
                                <p className="text-gray-400 italic text-xs">"{data.tagline}"</p>
                            )}
                        </div>

                        {/* Rating & Genre */}
                        <div className="flex flex-wrap items-center gap-2">
                            <div className="inline-flex items-center gap-1 px-2.5 py-1 bg-amber-500/10 border border-amber-500/20 rounded-md text-amber-400 font-semibold text-xs">
                                <span>★</span>
                                <span>{rating}</span>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                {data.genres?.map((genre) => (
                                    <span
                                        key={genre.id}
                                        className="px-2.5 py-0.5 bg-gray-800 text-gray-300 rounded-md text-xs border border-gray-700/50"
                                    >
                                        {genre.name}
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Sinopsis */}
                        <div className="space-y-1 pt-2 border-t border-gray-800">
                            <h2 className="text-sm font-semibold text-gray-200">Sinopsis</h2>
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                                {data.overview || 'Tidak ada deskripsi sinopsis yang tersedia.'}
                            </p>
                        </div>

                        {/* Tombol Bookmark Terkunci Ukurannya */}
                        <div className="pt-2">
                            <button
                                type="button"
                                onClick={handleBookmarkClick}
                                className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer w-fit ${bookmarked
                                        ? 'bg-amber-500 hover:bg-amber-600 text-gray-950'
                                        : 'bg-blue-600 hover:bg-blue-700 text-white'
                                    }`}
                            >
                                <svg
                                    width="16"
                                    height="16"
                                    className="w-4 h-4 shrink-0"
                                    fill={bookmarked ? 'currentColor' : 'none'}
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
                                    />
                                </svg>
                                <span>{bookmarked ? 'Ditandai' : 'Tambah ke Ditandai'}</span>
                            </button>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default DetailPage;