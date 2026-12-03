import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import "./Home.css";
import "./Books.css";
import WhyChooseUs from "../components/categories/WhyChooseUs";
import OpenBookStats from "../components/categories/OpenBookStats";

const allBooks = [
  { id: 1, title: "Atomic Habits", author: "James Clear", cat: "Self Help", available: true, color: "#0B1F3A" },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho", cat: "Fiction", available: true, color: "#8C5A2B" },
  { id: 3, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", cat: "Biography", available: false, color: "#2F5D62" },
  { id: 4, title: "Clean Code", author: "Robert C. Martin", cat: "Technology", available: true, color: "#5B2A3C" },
  { id: 5, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", cat: "Finance", available: true, color: "#3B4A6B" },
  { id: 6, title: "Ikigai", author: "Hector Garcia", cat: "Self Help", available: true, color: "#6B4F3A" },
  { id: 7, title: "Deep Work", author: "Cal Newport", cat: "Self Help", available: false, color: "#1F3B57" },
  { id: 8, title: "Sapiens", author: "Yuval Noah Harari", cat: "History", available: true, color: "#7A3E2B" },
  { id: 9, title: "Think Like a Monk", author: "Jay Shetty", cat: "Self Help", available: true, color: "#2C3E50" },
  { id: 10, title: "The Psychology of Money", author: "Morgan Housel", cat: "Finance", available: true, color: "#8A6D3B" },
  { id: 11, title: "Eloquent JavaScript", author: "Marijn Haverbeke", cat: "Technology", available: true, color: "#4A235A" },
  { id: 12, title: "Gitanjali", author: "Rabindranath Tagore", cat: "Poetry", available: false, color: "#1B4D3E" },
  { id: 13, title: "A Brief History of Time", author: "Stephen Hawking", cat: "Science", available: true, color: "#12355B" },
  { id: 14, title: "The Pragmatic Programmer", author: "Andrew Hunt", cat: "Technology", available: true, color: "#6A3D2A" },
  { id: 15, title: "Discovery of India", author: "Jawaharlal Nehru", cat: "History", available: true, color: "#2F5D62" },
  { id: 16, title: "Cosmos", author: "Carl Sagan", cat: "Science", available: false, color: "#3C2A5E" },
];

const categoryList = ["All", ...new Set(allBooks.map((b) => b.cat))];
const PER_PAGE = 8;

const trending = [1, 8, 4, 10].map((id) => allBooks.find((b) => b.id === id));

const steps = [
  { icon: "🔍", title: "Search a Book", text: "Find your book by name, author or category." },
  { icon: "📝", title: "Send Request", text: "Login and request the book online in one click." },
  { icon: "📦", title: "Collect It", text: "Pick up the approved book from the library desk." },
  { icon: "🔁", title: "Return On Time", text: "Return within 14 days to avoid any late fine." },
];

const faqs = [
  { q: "Ek time par kitni books issue ho sakti hain?", a: "Ek student ek time par maximum 3 books issue kar sakta hai." },
  { q: "Book kitne din ke liye milti hai?", a: "Har book 14 din ke liye issue hoti hai. Zarurat ho to ek baar renew kar sakte ho." },
  { q: "Late return par fine kitna lagta hai?", a: "Due date ke baad har din ke liye ₹2 fine lagta hai." },
  { q: "Book unavailable ho to kya karein?", a: "Neeche 'Request a Book' form bharo, librarian jaldi book add karne ki koshish karega." },
  { q: "Membership ke liye kya chahiye?", a: "College ID ke saath Register karo, approval ke baad aap book issue kar sakte ho." },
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

export default function Books() {
  const [params] = useSearchParams();
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState(params.get("search") || "");
  const [category, setCategory] = useState(params.get("category") || "All");
  const [availability, setAvailability] = useState("all");
  const [reqForm, setReqForm] = useState({ title: "", author: "", email: "" });
  const [reqSent, setReqSent] = useState(false);

 const handleRequest = (e) => {
  e.preventDefault();
  // TODO: yahan backend API call aayegi (requests route)
  console.log("Book request:", reqForm);
  setReqSent(true);
  setReqForm({ title: "", author: "", email: "" });
  setTimeout(() => setReqSent(false), 4000);
 };
  const [sort, setSort] = useState("default");
  const [page, setPage] = useState(1);

  const [openFaq, setOpenFaq] = useState(0); 

  // filter change hone par page 1 par jao
  useEffect(() => { setPage(1); }, [query, category, availability, sort]);

  const filtered = useMemo(() => {
    let list = allBooks.filter((b) => {
      const q = query.trim().toLowerCase();
      const matchQ = !q || b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q);
      const matchC = category === "All" || b.cat === category;
      const matchA =
        availability === "all" ||
        (availability === "available" && b.available) ||
        (availability === "unavailable" && !b.available);
      return matchQ && matchC && matchA;
    });
    if (sort === "az") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") list = [...list].sort((a, b) => b.title.localeCompare(a.title));
    return list;
  }, [query, category, availability, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const visible = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const clearFilters = () => {
    setQuery("");
    setCategory("All");
    setAvailability("all");
    setSort("default");
  };

  return (
    <div className="home">
      {/* NAVBAR */}
      <header className="navbar">
        <a href="/" className="logo">📚 E-Library</a>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="/">Home</a>
          <a href="/books" className="active-link">Books</a>
          <a href="/categories">Categories</a>
          <a href="/about">About Us</a>
          <a href="/login" className="nav-login">Login</a>
          <a href="/register" className="nav-register">Register</a>
        </nav>
      </header>

      {/* PAGE HERO */}
      <section className="books-hero">
        <h1>Explore Our <em>Collection</em></h1>
        <p>Search, filter and find your next favourite read.</p>
      </section>

      {/* FILTER BAR */}
      <section className="books-section">
        <div className="filter-bar">
          <input
            type="text"
            className="filter-search"
            placeholder="Search by book name or author..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categoryList.map((c) => (
              <option key={c} value={c}>{c === "All" ? "All Categories" : c}</option>
            ))}
          </select>
          <select value={availability} onChange={(e) => setAvailability(e.target.value)}>
            <option value="all">All Status</option>
            <option value="available">Available</option>
            <option value="unavailable">Unavailable</option>
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="az">Title A → Z</option>
            <option value="za">Title Z → A</option>
          </select>
        </div>

        <p className="result-count">
          Showing <strong>{visible.length}</strong> of <strong>{filtered.length}</strong> books
        </p>

        {/* GRID */}
        {visible.length > 0 ? (
          <div className="books-grid">
            {visible.map((b) => (
              <BookCard key={b.id} book={b} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <span>📭</span>
            <h3>No books found</h3>
            <p>Try a different name, author or category.</p>
            <button onClick={clearFilters}>Clear Filters</button>
          </div>
        )}

        {/* PAGINATION */}
        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={page === 1} onClick={() => setPage(page - 1)}>← Prev</button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                className={page === i + 1 ? "active" : ""}
                onClick={() => setPage(i + 1)}
              >
                {i + 1}
              </button>
            ))}
            <button disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next →</button>
          </div>
        )}
      </section>
   
      <WhyChooseUs />
      
      {/* HOW TO BORROW */}
      <section className="howto">
        <div className="howto-inner">
          <div className="howto-head">
            <h2>How to Borrow a Book</h2>
            <p>Get your favourite book in 4 simple steps</p>
          </div>
          <div className="howto-grid">
            {steps.map((s, i) => (
              <div key={s.title} className="step-card">
                <span className="step-num">{i + 1}</span>
                <div className="step-icon">{s.icon}</div>
                <h4>{s.title}</h4>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
          <div className="howto-cta">
            <a href="/register" className="howto-btn">Join Now & Start Borrowing</a>
          </div>
        </div>
      </section>

     {/* TRENDING */}
      <section className="trending">
        <div className="trending-inner">
          <div className="trend-head">
            <h2>🔥 Trending This Week</h2>
            <p>Most borrowed by students right now</p>
          </div>
          <div className="trend-grid">
            {trending.map((b, i) => (
              <a key={b.id} href={`/books/${b.id}`} className="trend-card">
                <span className="rank">#{i + 1}</span>
                <div className="trend-cover" style={{ background: b.color }}>
                  {b.title}
                </div>
                <div className="trend-info">
                  <h4>{b.title}</h4>
                  <p>{b.author}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
      
      <OpenBookStats />
      {/* FAQ */}
      <section className="faq">
        <div className="faq-inner">
          <div className="faq-head">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common library questions</p>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div key={f.q} className={`faq-item ${openFaq === i ? "open" : ""}`}>
                <button
                  className="faq-q"
                  onClick={() => setOpenFaq(openFaq === i ? -1 : i)}
                >
                  <span>{f.q}</span>
                  <span className="faq-icon">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <p className="faq-a">{f.a}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REQUEST A BOOK */}
      <section className="request">
        <div className="request-inner">
          <div className="request-text">
            <h2>Can't find your book?</h2>
            <p>
              Tell us which book you need and our librarian will try to add it
              to the collection.
            </p>
          </div>
          <form className="request-form" onSubmit={handleRequest}>
            <input
              type="text"
              placeholder="Book name"
              required
              value={reqForm.title}
              onChange={(e) => setReqForm({ ...reqForm, title: e.target.value })}
            />
            <input
              type="text"
              placeholder="Author name"
              value={reqForm.author}
              onChange={(e) => setReqForm({ ...reqForm, author: e.target.value })}
            />
            <input
              type="email"
              placeholder="Your email"
              required
              value={reqForm.email}
              onChange={(e) => setReqForm({ ...reqForm, email: e.target.value })}
            />
            <button type="submit">Request Book</button>
            {reqSent && <p className="req-success">✅ Request sent! We'll contact you soon.</p>}
          </form>
        </div>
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