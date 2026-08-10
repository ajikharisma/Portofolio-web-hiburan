import { useBookmark } from '../context/BookmarkContext';
import ContentCard from '../components/ContentCard';

function Bookmarked() {
    // Mengambil daftar bookmark dari context
    const { bookmarks } = useBookmark();

    return (
        <div className="space-y-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-black">
                🔖 Daftar Ditandai
            </h1>

            {/* State Jika Belum Ada Film/TV yang Ditandai */}
            {bookmarks.length === 0 ? (
                <div className="text-center py-16 text-gray-400 bg-gray-800/50 rounded-lg border border-gray-700">
                    <p className="text-lg font-medium mb-2">Belum ada konten yang ditandai</p>
                    <p className="text-sm text-gray-500">
                        Jelajahi film atau serial TV dan klik ikon penanda (bookmark) untuk menyimpannya di sini.
                    </p>
                </div>
            ) : (
                /* Render Grid Item yang Ditandai */
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                    {bookmarks.map((item) => (
                        <ContentCard key={item.id} item={item} />
                    ))}
                </div>
            )}
        </div>
    );
}

// Pastikan baris ini ada agar tidak terjadi error default export
export default Bookmarked;