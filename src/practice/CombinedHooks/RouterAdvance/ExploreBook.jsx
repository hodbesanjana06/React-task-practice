
import { useState } from "react";
import { Link } from "react-router-dom";

function ExploreBook() {

  const books = [
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self-help",
      description: "A practical guide to building good habits and breaking bad ones.",
      cover: "https://covers.openlibrary.org/b/isbn/9780735211292-L.jpg"
    },
    {
      id: 2,
      title: "The Alchemist",
      author: "Paulo Coelho",
      genre: "Fiction",
      description: "A journey about following your dreams and discovering your destiny.",
      cover: "https://covers.openlibrary.org/b/isbn/9780061122415-L.jpg"
    },
    {
      id: 3,
      title: "Rich Dad Poor Dad",
      author: "Robert Kiyosaki",
      genre: "Finance",
      description: "Learn important lessons about money, investing and financial freedom.",
      cover: "https://covers.openlibrary.org/b/isbn/9781612680194-L.jpg"
    },
    {
      id: 4,
      title: "Deep Work",
      author: "Cal Newport",
      genre: "Productivity",
      description: "Learn how to focus deeply and improve your productivity.",
      cover: "https://covers.openlibrary.org/b/isbn/9781455586691-L.jpg"
    },
    {
      id: 5,
      title: "Ikigai",
      author: "Hector Garcia",
      genre: "Self-help",
      description: "Discover the Japanese philosophy of finding purpose in life.",
      cover: "https://covers.openlibrary.org/b/isbn/9780143130727-L.jpg"
    },
    {
      id: 6,
      title: "The Psychology of Money",
      author: "Morgan Housel",
      genre: "Finance",
      description: "Understand how people think about money and financial decisions.",
      cover: "https://covers.openlibrary.org/b/isbn/9780857197689-L.jpg"
    }
  ];

  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sort, setSort] = useState("default");

  const filteredBooks = books
    .filter((book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase())
    )
    .filter((book) =>
      genre === "All" || book.genre === genre
    )
    .sort((a, b) => {
      if (sort === "az") {
        return a.title.localeCompare(b.title);
      }

      if (sort === "za") {
        return b.title.localeCompare(a.title);
      }

      return 0;
    });

  return (
    <div className="explore-container">

      <div className="explore-header">
        <h1>Explore Books</h1>
        <p>Discover your next favourite book.</p>
        <span>Total Books: {filteredBooks.length}</span>
      </div>

      <div className="book-filters">

        <input
          type="text"
          placeholder="Search by title or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        >
          <option value="All">All Genres</option>
          <option value="Fiction">Fiction</option>
          <option value="Self-help">Self-help</option>
          <option value="Finance">Finance</option>
          <option value="Productivity">Productivity</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="default">Default Sorting</option>
          <option value="az">A to Z</option>
          <option value="za">Z to A</option>
        </select>

      </div>

      <div className="books-grid">

        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (

            <div className="book-card" key={book.id}>

              <img
                src={book.cover}
                alt={book.title}
                className="book-cover"
              />

              <div className="book-info">
                <span className="book-genre">{book.genre}</span>

                <h3>{book.title}</h3>

                <p className="book-author">
                  By {book.author}
                </p>

                <p className="book-description">
                  {book.description}
                </p>

                <Link
                  to={`/books/${book.id}`}
                  className="view-details-btn"
                >
                  View Details
                </Link>
              </div>

            </div>

          ))
        ) : (
          <div className="no-books">
            <h3>No Books Found!</h3>
            <p>Try changing your search or genre.</p>
          </div>
        )}

      </div>

    </div>
  );
}

export default ExploreBook;
