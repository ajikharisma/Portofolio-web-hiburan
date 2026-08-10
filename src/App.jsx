import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { BookmarkProvider } from './context/BookmarkContext';
import Navbar from './components/Navbar';

import Home from './pages/Home';
import Movies from './pages/Movies';
import TV from './pages/TVShows';
import Bookmarked from './pages/Bookmarked';
import SearchResults from './pages/SearchResults';

function App() {
  return (
    <BookmarkProvider>
      <Router>
        <Navbar />

        <main className="p-6 max-w-7xl mx-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movies" element={<Movies />} />
            <Route path="/tv" element={<TV />} />
            <Route path="/bookmarked" element={<Bookmarked />} />
            <Route path="/search" element={<SearchResults />} />
          </Routes>
        </main>
      </Router>
    </BookmarkProvider>
  );
}

export default App;