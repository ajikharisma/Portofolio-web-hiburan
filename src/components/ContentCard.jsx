import { Link } from 'react-router-dom';
import { IMAGE_BASE_URL } from '../utils/tmdb';
import { useBookmark } from '../context/BookmarkContext';

function ContentCard({ item }) {
    const displayTitle = item.title || item.name || 'Tanpa Judul';
    const mediaType = item.media_type || (item.title ? 'movie' : 'tv');
    const releaseYear = (item.release_date || item.first_air_date)?.slice(0, 4) || '—';
    const rating = item.vote_average ? item.vote_average.toFixed(1) : null;

    const { toggleBookmark, isBookmarked } = useBookmark();
    const bookmarked = isBookmarked(item.id);

    // Jalur URL menuju halaman detail
    const detailPath = mediaType === 'movie' ? `/movie/${item.id}` : `/tv/${item.id}`;

    const handleBookmarkClick = (e) => {
        e.preventDefault();
        e.stopPropagation(); // Mencegah pindah halaman saat menekan tombol bookmark
        toggleBookmark(item);
    };

    return (
        <Link
            to={detailPath}
            className="group relative bg-gray-900 rounded-xl overflow-hidden border border-gray-800/80 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all duration-300 flex flex-col justify-between hover:-translate-y-1 block"
        >
            {/* Container Poster */}
            <div className="relative aspect-[2/3] w-full bg-gray-800 overflow-hidden">
                {item.poster_path ? (
                    <img
                        src={`${IMAGE_BASE_URL}${item.poster_path}`}
                        alt={displayTitle}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center h-full p-4 text-center text-gray-500">
                        <span className="text-4xl mb-2">🎬</span>
                        <span className="text-xs">Poster Tidak Tersedia</span>
                    </div>
                )}

                {/* Overlay Gradasi Gelap */}
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Badges (Rating & Type) */}
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-1 pointer-events-none">
                    {rating && (
                        <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded-md text-[11px] font-semibold text-amber-400 border border-amber-400/20">
                            ★ {rating}
                        </div>
                    )}

                    <div className="bg-black/60 backdrop-blur-md text-gray-200 text-[10px] font-medium px-2 py-0.5 rounded-md border border-white/10 ml-auto">
                        {mediaType === 'movie' ? 'Film' : 'TV'}
                    </div>
                </div>

                {/* Tombol Bookmark */}
                <button
                    type="button"
                    onClick={handleBookmarkClick}
                    className={`absolute bottom-2.5 right-2.5 p-2 rounded-full backdrop-blur-md transition-all duration-200 z-10 ${bookmarked
                            ? 'bg-amber-500 text-gray-950 shadow-md scale-100'
                            : 'bg-black/50 hover:bg-black/80 text-white border border-white/20 opacity-0 group-hover:opacity-100'
                        }`}
                    title={bookmarked ? 'Hapus dari Ditandai' : 'Tambah ke Ditandai'}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill={bookmarked ? 'currentColor' : 'none'} viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                </button>
            </div>

            {/* Info Judul & Tahun */}
            <div className="p-3 bg-gray-900">
                <h3 className="text-xs sm:text-sm font-semibold text-gray-100 group-hover:text-blue-400 transition-colors line-clamp-1" title={displayTitle}>
                    {displayTitle}
                </h3>
                <p className="text-[11px] text-gray-500 mt-0.5 font-medium">
                    {releaseYear}
                </p>
            </div>
        </Link>
    );
}

export default ContentCard;