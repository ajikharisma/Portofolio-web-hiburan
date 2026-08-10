import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookmarkProvider } from './context/BookmarkContext';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Movies from './pages/Movies';
import TV from './pages/TVShows';
import Bookmarked from './pages/Bookmarked';
import SearchResults from './pages/SearchResults';
import DetailPage from './pages/DetailPage';

function App() {
  return (
    <BookmarkProvider>
      <Router>
        <div className="min-h-screen bg-gray-950 text-gray-100 font-sans antialiased">
          <Navbar />

          <main className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/tv" element={<TV />} />
              <Route path="/bookmarked" element={<Bookmarked />} />
              <Route path="/search" element={<SearchResults />} />

              {/* Route Detail untuk Movie & TV */}
              <Route path="/movie/:id" element={<DetailPage type="movie" />} />
              <Route path="/tv/:id" element={<DetailPage type="tv" />} />
            </Routes>
          </main>
        </div>
      </Router>
    </BookmarkProvider>
  );
}

export default App;