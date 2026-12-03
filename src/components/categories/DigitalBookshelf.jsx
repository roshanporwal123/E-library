import { useEffect, useState } from "react";
import "./DigitalBookshelf.css";

const SHELVES = [
  [
    { title: "Ikigai", author: "Francesc Miralles", cat: "Self Help", rating: 4.4, pages: 208, color: "#1f3a93", h: 190, w: 46 },
    { title: "Outliers", author: "Malcolm Gladwell", cat: "Psychology", rating: 4.5, pages: 336, color: "#b9791a", h: 215, w: 52 },
    { title: "Python Crash Course", author: "Eric Matthes", cat: "Technology", rating: 4.7, pages: 544, color: "#7b2cbf", h: 200, w: 58 },
    { title: "Train to Pakistan", author: "Khushwant Singh", cat: "Fiction", rating: 4.6, pages: 181, color: "#2d6a4f", h: 180, w: 40 },
    { title: "Steve Jobs", author: "Walter Isaacson", cat: "Biography", rating: 4.6, pages: 656, color: "#b5451b", h: 225, w: 50 },
    { title: "The Diary of a Young Girl", author: "Anne Frank", cat: "Biography", rating: 4.7, pages: 283, color: "#0f766e", h: 195, w: 44 },
  ],
  [
    { title: "India After Gandhi", author: "Ramachandra Guha", cat: "History", rating: 4.6, pages: 900, color: "#c9184a", h: 205, w: 46 },
    { title: "Design Patterns", author: "Erich Gamma", cat: "Technology", rating: 4.6, pages: 395, color: "#334155", h: 220, w: 60 },
    { title: "The Selfish Gene", author: "Richard Dawkins", cat: "Science", rating: 4.5, pages: 360, color: "#9a3412", h: 210, w: 56 },
    { title: "Zero to One", author: "Peter Thiel", cat: "Business", rating: 4.5, pages: 224, color: "#4c6ef5", h: 185, w: 44 },
    { title: "The Little Prince", author: "Antoine de Saint-Exupéry", cat: "Fiction", rating: 4.8, pages: 96, color: "#d97706", h: 200, w: 42 },
    { title: "Discover Your Destiny", author: "Robin Sharma", cat: "Self Help", rating: 4.3, pages: 240, color: "#6d28d9", h: 215, w: 48 },
  ],
];

const ALL = SHELVES.flat();

export default function DigitalBookshelf() {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);

  // gently cycle through books until the user interacts
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((p) => (p + 1) % ALL.length), 3200);
    return () => clearInterval(t);
  }, [auto]);

  const pick = (i) => {
    setAuto(false);
    setActive(i);
  };

  const b = ALL[active];
  let index = -1;

  return (
    <section className="bs">
      <div className="bs-bg">
        <div className="bs-beam" />
        {Array.from({ length: 22 }).map((_, i) => (
          <span
            key={i}
            className="bs-dust"
            style={{
              left: `${(i * 4.7 + 2) % 100}%`,
              animationDuration: `${8 + (i % 6) * 3}s`,
              animationDelay: `${-i * 1.1}s`,
            }}
          />
        ))}
      </div>

      <div className="bs-head">
        <span className="bs-tag">📚 Digital Bookshelf</span>
        <h2>Browse Our Collection, Shelf by Shelf</h2>
        <p>Hover over a book to pull it out, or click to see its details.</p>
      </div>

      <div className="bs-case">
        {SHELVES.map((row, r) => (
          <div className="bs-shelf" key={r}>
            <div className="bs-row">
              {row.map((book) => {
                index += 1;
                const i = index;
                return (
                  <button
                    key={book.title}
                    className={`bs-book ${active === i ? "on" : ""}`}
                    style={{ "--c": book.color, height: book.h, width: book.w }}
                    onMouseEnter={() => pick(i)}
                    onClick={() => pick(i)}
                    aria-label={book.title}
                  >
                    <span className="bs-band top" />
                    <span className="bs-title">{book.title}</span>
                    <span className="bs-band bottom" />
                  </button>
                );
              })}
            </div>
            <div className="bs-board" />
          </div>
        ))}
      </div>

      <div className="bs-detail" key={active}>
        <div className="bs-stage">
          <div className="bs-cover" style={{ "--c": b.color }}>
            <span className="bs-cover-spine" />
            <span className="bs-cover-title">{b.title}</span>
            <span className="bs-cover-author">{b.author}</span>
          </div>
          <div className="bs-ground" />
        </div>

        <div className="bs-info">
          <span className="bs-cat">{b.cat}</span>
          <h3>{b.title}</h3>
          <p className="bs-author">by {b.author}</p>

          <div className="bs-meta">
            <div>
              <b>{b.rating}</b>
              <small>Rating</small>
            </div>
            <div>
              <b>{b.pages}</b>
              <small>Pages</small>
            </div>
            <div>
              <b>In Stock</b>
              <small>Availability</small>
            </div>
          </div>

          <div className="bs-stars">
            {"★".repeat(Math.round(b.rating))}
            <span>{"★".repeat(5 - Math.round(b.rating))}</span>
          </div>

          <a href="/books" className="bs-btn">
            View Details →
          </a>
        </div>
      </div>
    </section>
  );
}