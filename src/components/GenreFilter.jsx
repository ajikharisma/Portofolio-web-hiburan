function GenreFilter({ genres, selectedGenre, onSelectGenre }) {
    return (
        <div className="flex flex-wrap gap-2 py-2 overflow-x-auto no-scrollbar">
            {/* Tombol "Semua" */}
            <button
                type="button"
                onClick={() => onSelectGenre(null)}
                className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${selectedGenre === null
                        ? 'bg-blue-600 text-white shadow-md scale-105'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
            >
                Semua
            </button>

            {/* List Genre */}
            {genres.map((genre) => {
                const isActive = selectedGenre === genre.id;
                return (
                    <button
                        key={genre.id}
                        type="button"
                        onClick={() => onSelectGenre(genre.id)}
                        className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${isActive
                                ? 'bg-blue-600 text-white shadow-md scale-105'
                                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                            }`}
                    >
                        {genre.name}
                    </button>
                );
            })}
        </div>
    );
}

export default GenreFilter;