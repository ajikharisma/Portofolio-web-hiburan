import { createContext, useContext, useState, useEffect } from "react";

const BookmarkContext = createContext();

export function BookmarkProvider({ children }) {
    // TODO 1: State bookmarks dengan inisialisasi dari localStorage
    const [bookmarks, setBookmarks] = useState(() => {
        const saved = localStorage.getItem('bookmarks');
        return saved ? JSON.parse(saved) : [];
    });

    // TODO 2: Sync ke localStorage setiap kali state bookmarks berubah
    useEffect(() => {
        localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    }, [bookmarks]);

    // TODO 3: Function toggleBookmark (tambah/hapus)
    const toggleBookmark = (item) => {
        setBookmarks((prev) => {
            const isExist = prev.some((b) => b.id === item.id);
            if (isExist) {
                return prev.filter((b) => b.id !== item.id);
            } else{
                return [...prev, item];
            }
        });
    };

    // TODO 4: Function isBookmarked
    const isBookmarked = (id) => {
        return bookmarks.some((b) => b.id === id);
    };

    // TODO 5: Value provider
    return(
        <BookmarkContext.Provider value={{ bookmarks, toggleBookmark, isBookmarked }}>
            {children}
        </BookmarkContext.Provider>
    );
}

export function useBookmark(){
    return useContext(BookmarkContext);
}