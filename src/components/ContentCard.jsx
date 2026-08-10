import { IMAGE_BASE_URL } from '../utils/tmdb';
import { useBookmark } from '../context/BookmarkContext';

function ContentCard({ item }) {
    const displayTitle = item.title || item.name || 'Tanpa Judul';
    const mediaType = item.media_type || (item.title ? 'movie' : 'tv');

    // Mengambil state dan fungsi dari Context
    const { toggleBookmark, isBookmarked } = useBookmark();
    const bookmarked = isBookmarked(item.id);

    const handleBookmarkClick = (e) => {
        e.preventDefault();
        e.stopPropagation(); // Mencegah event bubbling jika card dibungkus <Link>
        toggleBookmark(item);
    };

    return (
        <div className="group relative bg-gray-800 rounded-lg overflow-hidden shadow-md hover:scale-105 transition-transform duration-200 flex flex-col justify-between">

            {/* Container Poster */}
            <div className="relative aspect-[2/3] w-full bg-gray-700 flex items-center justify-center overflow-hidden">
                {item.poster_path ? (
                    <img
                        src={`${IMAGE_BASE_URL}${item.poster_path}`}
                        alt={displayTitle}
                        className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex flex-col items-center justify-center p-4 text-center text-gray-400">
                        <span className="text-3xl mb-1">🎬</span>
                        <span className="text-xs">Poster Tidak Tersedia</span>
                    </div>
                )}

                {/* Badge Media Type */}
                <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-md text-white text-[10px] sm:text-xs font-medium px-2 py-0.5 rounded">
                    {mediaType === 'movie' ? '🎬 Film' : '📺 Serial TV'}
                </div>

                {/* Tombol Bookmark */}
                <button
                    type="button"
                    onClick={handleBookmarkClick}
                    className={`absolute top-2 right-2 p-1.5 rounded-full transition-all duration-200 ${bookmarked
                            ? 'bg-amber-500 text-black shadow-lg scale-110'
                            : 'bg-black/60 hover:bg-black/90 text-white'
                        }`}
                    title={bookmarked ? 'Hapus dari Ditandai' : 'Tambah ke Ditandai'}
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4 sm:h-5 sm:w-5"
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
                </button>
            </div>

            {/* Info Judul */}
            <div className="p-3">
                <h3
                    className="text-xs sm:text-sm font-semibold text-white line-clamp-2"
                    title={displayTitle}
                >
                    {displayTitle}
                </h3>
            </div>
        </div>
    );
}

export default ContentCard;