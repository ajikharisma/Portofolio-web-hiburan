import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function Navbar() {
    const [query, setQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (!query.trim()) return;
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    };

    return (
        <header className="sticky top-0 z-50 backdrop-blur-md bg-gray-950/80 border-b border-gray-800/60 transition-all">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">

                {/* Logo & Menu Navigasi */}
                <div className="flex items-center gap-8">
                    <NavLink to="/" className="text-xl font-bold bg-gradient-to-r from-blue-500 to-indigo-400 bg-clip-text text-transparent">
                        CineStream
                    </NavLink>

                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <NavLink
                            to="/"
                            className={({ isActive }) => isActive ? "text-blue-400 font-semibold" : "text-gray-400 hover:text-white transition-colors"}
                        >
                            Beranda
                        </NavLink>
                        <NavLink
                            to="/movies"
                            className={({ isActive }) => isActive ? "text-blue-400 font-semibold" : "text-gray-400 hover:text-white transition-colors"}
                        >
                            Film
                        </NavLink>
                        <NavLink
                            to="/tv"
                            className={({ isActive }) => isActive ? "text-blue-400 font-semibold" : "text-gray-400 hover:text-white transition-colors"}
                        >
                            Serial TV
                        </NavLink>
                        <NavLink
                            to="/bookmarked"
                            className={({ isActive }) => isActive ? "text-blue-400 font-semibold" : "text-gray-400 hover:text-white transition-colors"}
                        >
                            Ditandai
                        </NavLink>
                    </nav>
                </div>

                {/* Input Search Modern dengan Ikon */}
                <form onSubmit={handleSearch} className="relative flex-1 max-w-xs">
                    <input
                        type="text"
                        placeholder="Cari film atau serial..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="w-full bg-gray-900/90 text-sm text-white placeholder-gray-400 pl-10 pr-4 py-2 rounded-full border border-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                    <svg className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </form>

            </div>
        </header>
    );
}

export default Navbar;