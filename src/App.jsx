import React, { useEffect, useState } from "react";
import Search from "./components/search";
import BookCard from "./components/BookCard";
import { useDebounce } from "react-use";
import BookModal from "./components/BookModal";

const App = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [books, setBooks] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState("");
  const [topBooks, setTopBooks] = useState([]);
  const [selectedBook, setSelectedBook] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedBooks") || "[]");
    } catch {
      return [];
    }
  });

  const [savedCache, setSavedCache] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("savedBooksCache") || "{}");
    } catch {
      return {};
    }
  });

  const isSaved = (id) => savedIds.includes(id);

  const toggleSave = (book) => {
    setSavedIds((prev) => {
      const next = prev.includes(book.id)
        ? prev.filter((x) => x !== book.id)
        : [...prev, book.id];

      setSavedCache((prevCache) => {
        const nextCache = { ...prevCache };
        if (next.includes(book.id)) {
          nextCache[book.id] = {
            id: book.id,
            volumeInfo: {
              title: book.volumeInfo?.title,
              authors: book.volumeInfo?.authors,
              imageLinks: book.volumeInfo?.imageLinks,
              averageRating: book.volumeInfo?.averageRating,
            },
          };
        } else {
          delete nextCache[book.id];
        }
        localStorage.setItem("savedBooksCache", JSON.stringify(nextCache));
        return nextCache;
      });

      localStorage.setItem("savedBooks", JSON.stringify(next));
      return next;
    });
  };

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm]);

  useEffect(() => {
    const query = debouncedSearchTerm || "bestsellers";

    const fetchBooks = async () => {
      setIsLoading(true);
      try {
        const response = await fetch(
          `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=20`
        );
        const data = await response.json();
        setTimeout(() => {
          const items = data.items || [];
          setBooks(items);
          setIsLoading(false);
        });
      } catch (err) {
        console.error("Failed to fetch books:", err);
        setIsLoading(false);
      }
    };

    fetchBooks();
  }, [debouncedSearchTerm]);

  const isAppropriate = (book) => {
    const title = book.volumeInfo?.title?.toLowerCase() || "";
    const categories =
      book.volumeInfo?.categories?.join(" ").toLowerCase() || "";

    const forbiddenKeywords = [
      "romance",
      "love",
      "sex",
      "lgbt",
      "lesbian",
      "gay",
      "witch",
      "magic",
      "sorcery",
      "vampire",
      "erotica",
      "yaoi",
      "yuri",
    ];

    return !forbiddenKeywords.some(
      (keyword) => title.includes(keyword) || categories.includes(keyword)
    );
  };

  useEffect(() => {
    if (debouncedSearchTerm.trim() !== "") return;
    if (books.length === 0) return;

    const top = books
      .filter(
        (book) => book.volumeInfo?.averageRating && isAppropriate(book)
      )
      .sort(
        (a, b) =>
          b.volumeInfo.averageRating - a.volumeInfo.averageRating
      )
      .slice(0, 5);

    setTopBooks(top);
  }, [books]);

  return (
    <main>
      <div className="pattern" />
      <div className="wrapper">
        <header>
          <img
            src="/src/assets/logo.png"
            alt="logo"
            className="w-24 sm:w-32 md:w-50"
          />
          <h1>
            Find the right <span className="text-gradient">piece </span>
            for your learning path.
          </h1>
        </header>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

        {topBooks.length > 0 && !debouncedSearchTerm && (
          <section className="trending">
            <h2>Top 5 Rated Books</h2>
            <br />
            <div className="flex justify-center gap-6">
              {topBooks.map((book, index) => {
                const info = book.volumeInfo;
                return (
                  <div key={book.id} className="flex items-center gap-2">
                    <img
                      src={`/src/assets/numbers/${index + 1}.png`}
                      alt={`#${index + 1}`}
                      className="w-20 h-30 object-contain"
                    />
                    <img
                      src={info.imageLinks?.thumbnail || ""}
                      alt={info.title}
                      className="w-50 h-50 object-cover rounded-md shadow-md"
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <br />
        <br />

        <section className="all-books">
          <h2>All Books</h2>
          <ul>
            {books.map((book) => {
              const info = book.volumeInfo;
              return (
                <BookCard
                  key={book.id}
                  info={info}
                  onClick={() => {
                    setSelectedBook(book);
                    setIsModalOpen(true);
                  }}
                />
              );
            })}
          </ul>
        </section>

        {savedIds.length > 0 && (
          <section className="saved-books mt-10">
            <h2>Saved Books</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
              {savedIds.map((id) => {
                const cached = savedCache[id];
                const live = books.find((b) => b.id === id) || cached;
                if (!live) return null;

                const info = live.volumeInfo || {};
                return (
                  <BookCard
                    key={id}
                    info={info}
                    onClick={() => {
                      const bookForModal = live.id
                        ? live
                        : { id, volumeInfo: info };
                      setSelectedBook(bookForModal);
                      setIsModalOpen(true);
                    }}
                  />
                );
              })}
            </div>
          </section>
        )}
      </div>

      {isModalOpen && (
        <BookModal
          book={selectedBook}
          onClose={() => setIsModalOpen(false)}
          onSave={toggleSave}
          isSaved={selectedBook ? isSaved(selectedBook.id) : false}
        />
      )}
    </main>
  );
};

export default App;
