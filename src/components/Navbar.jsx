import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom';

function Navbar(){
    // Todo 1: State untuk input pencarian
    const [query, setQuery] = useState('');

    // Todo 2: Hook useNavigate untuk berpindah halaman
    const navigate = useNavigate();

    // Todo 3: Handler saat form search di submit 
    const handleSearch = (e) => {
        e.preventDefault();
        if (!query.trim()) return;

        // Arahkan ke halaman search beserta query parameter
        navigate (`/search?q=${encodeURIComponent(query.trim())}`);
    };

    return (
        <nav className="flex items-center gap-6 p-4 bg-gray-900 text-white">
            {/* Navigasi Menu */}
            <Link to="/" className="hover:text-gray-300 transition-colors">Beranda</Link>
            <Link to="/movies" className="hover:text-gray-300 transition-colors">Film</Link>
            <Link to="/tv" className="hover:text-gray-300 transition-colors">Serial TV</Link>
            <Link to="/bookmarked" className="hover:text-gray-300 transition-colors">Ditandai</Link>

            {/* Form Search Global */}
            <form onSubmit={handleSearch} className="ml-auto flex gap-2">
                <input
                    type="text"
                    placeholder="Cari Film atau Serial TV..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="px-3 py-1.5 text-sm rounded border border-gray-700 bg-gray-800 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded font-medium hover:bg-blue-700 transition-colors"
                >
                    Cari
                </button>
            </form>
        </nav>
    );
}

export default Navbar;