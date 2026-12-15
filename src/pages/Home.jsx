import { useState } from "react";
import BestsellerShelf from "../components/categories/BestsellerShelf";
import TopAuthors from "../components/categories/TopAuthors";
import TopReaders from "../components/categories/TopReaders";
import DigitalBookshelf from "../components/categories/DigitalBookshelf";
import LibraryCounterAnimation from "../components/categories/LibraryCounterAnimation";

import "./Home.css";

const books = [
  { id: 1, title: "Atomic Habits", author: "James Clear", cat: "Self Help", available: true, color: "#0B1F3A" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho", cat: "Fiction", available: true, color: "#8C5A2B" },
  { id: 3, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", cat: "Biography", available: false, color: "#2F5D62" },
  { id: 4, title: "Clean Code", author: "Robert C. Martin", cat: "Technology", available: true, color: "#5B2A3C" },
];

const popular = [
  { id: 5, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", cat: "Finance", available: true, color: "#3B4A6B" },
  { id: 6, title: "Ikigai", author: "Hector Garcia", cat: "Self Help", available: true, color: "#6B4F3A" },
  { id: 7, title: "Deep Work", author: "Cal Newport", cat: "Self Help", available: false, color: "#1F3B57" },
  { id: 8, title: "Sapiens", author: "Yuval Noah Harari", cat: "History", available: true, color: "#7A3E2B" },
];

const arrivals = [
  { id: 9, title: "Think Like a Monk", author: "Jay Shetty", cat: "Self Help", available: true, color: "#2C3E50" },
  { id: 10, title: "The Psychology of Money", author: "Morgan Housel", cat: "Finance", available: true, color: "#8A6D3B" },
  { id: 11, title: "Eloquent JavaScript", author: "Marijn Haverbeke", cat: "Technology", available: true, color: "#4A235A" },
  { id: 12, title: "Gitanjali", author: "Rabindranath Tagore", cat: "Poetry", available: false, color: "#1B4D3E" },
];

const categories = [
  { name: "Fiction", icon: "📖" },
  { name: "Technology", icon: "💻" },
  { name: "Science", icon: "🔬" },
  { name: "History", icon: "🏛️" },
  { name: "Self Help", icon: "🌱" },
  { name: "Biography", icon: "👤" },
];

const stats = [
  { value: "10,000+", label: "Books" },
  { value: "2,500+", label: "Members" },
  { value: "50+", label: "Categories" },
  { value: "1,200+", label: "Books Issued" },
];

function BookCard({ book }) {
  return (
    <div className="book-card">
      <div className="book-cover" style={{ background: book.color }}>
        <span>{book.title}</span>
      </div>
      <div className="book-info">
        <h4>{book.title}</h4>
        <p className="author">{book.author}</p>
        <p className="cat">{book.cat}</p>
        <span className={`status ${book.available ? "ok" : "no"}`}>
          {book.available ? "Available" : "Unavailable"}
        </span>
        <a href={`/books/${book.id}`} className="btn-small">View Details</a>
      </div>
    </div>
  );
}

function Section({ title, subtitle, books }) {
  return (
    <section className="section">
      <div className="section-head">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <a href="/books" className="view-all">View All →</a>
      </div>
      <div className="grid">
        {books.map((b) => (
          <BookCard key={b.id} book={b} />
        ))}
      </div>
    </section>
  );
}


export default function Home() {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) window.location.href = `/books?search=${encodeURIComponent(query)}`;
  };

  return (
    <div className="home">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="/" className="logo">📚 E-Library</a>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="/">Home</a>
          <a href="/books">Books</a>
          <a href="/categories">Categories</a>
          <a href="/about">About Us</a>
          <a href="/login" className="nav-login">Login</a>
          <a href="/register" className="nav-register">Register</a>
        </nav>
      </header>

      {/* HERO + SEARCH */}
      <section className="hero">
        <div className="hero-text">
          <span className="tag">⭐ Start your reading journey today</span>
          <h1>Where every page is a new <em>Adventure</em></h1>
          <p>
            Thousands of books from classics to contemporary. Search, borrow and
            read, all from your college library.
          </p>
          <form className="search-bar" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search by book name or author..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <button type="submit">Search Books</button>
          </form>
        </div>
        <div className="hero-art">
          <div className="stack s1">Fiction</div>
          <div className="stack s2">Science</div>
          <div className="stack s3">History</div>
          <div className="stack s4">Tech</div>
        </div>
      </section>

      {/* BOOK SECTIONS */}
      <Section title="Featured Books" subtitle="Hand-picked by our librarians" books={books} />
      <Section title="Popular Books" subtitle="Most borrowed this month" books={popular} />
      <Section title="New Arrivals" subtitle="Freshly added to the shelves" books={arrivals} />
      
      <LibraryCounterAnimation />
      
      {/* CATEGORIES */}
      <section className="section">
        <div className="section-head">
          <div>
            <h2>Browse by Category</h2>
            <p>Find books by your favourite topic</p>
          </div>
        </div>
        <div className="cat-grid">
          {categories.map((c) => (
            <a key={c.name} href={`/books?category=${c.name}`} className="cat-card">
              <span className="cat-icon">{c.icon}</span>
              <h4>{c.name}</h4>
            </a>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        {stats.map((s) => (
          <div key={s.label} className="stat">
            <h3>{s.value}</h3>
            <p>{s.label}</p>
          </div>
        ))}
      </section>

       
       <DigitalBookshelf />
       <BestsellerShelf/>
     

      {/* MEMBERSHIP CTA */}
      <section className="cta">
        <h2>Become a Library Member Today</h2>
        <p>Borrow books, track your history and get due-date reminders.</p>
        <a href="/register" className="cta-btn">Join Now</a>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-col">
          <h3>📚 E-Library</h3>
          <p>Your digital gateway to knowledge. Read more, learn more.</p>
        </div>
        <div className="footer-col">
          <h4>Quick Links</h4>
          <a href="/">Home</a>
          <a href="/books">Books</a>
          <a href="/about">About Us</a>
          <a href="/login">Login</a>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <p>📍 Your College Campus, City</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ library@example.com</p>
          <p>🕘 Mon - Sat: 9 AM - 6 PM</p>
        </div>
        <div className="footer-bottom">© 2026 E-Library. All rights reserved.</div>
      </footer>
    </div>
  );
}