import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./CategoryExplorer.css";

const DEFAULTS = [
  {
    name: "Technology",
    icon: "💻",
    color: "#0b5ea8",
    count: 210,
    desc: "Top books on coding, AI, web development, and computer science.",
    books: ["Clean Code", "Eloquent JS", "Pragmatic Dev"],
  },
  {
    name: "Fiction",
    icon: "📖",
    color: "#b3261e",
    count: 300,
    desc: "Top fiction books that will transport you to different worlds.",
    books: ["The Alchemist", "1984", "Gitanjali"],
  },
  {
    name: "Science",
    icon: "🔬",
    color: "#3b4cca",
    count: 120,
    desc: "Explore the core concepts of physics, chemistry, and biology in simple language.",
    books: ["Cosmos", "Brief History", "The Gene"],
  },
  {
    name: "History",
    icon: "🏛️",
    color: "#c2410c",
    count: 85,
    desc: "A journey from ancient civilizations to the modern era.",
    books: ["Discovery of India", "Sapiens", "Guns, Germs"],
  },
  {
    name: "Business",
    icon: "💼",
    color: "#0f766e",
    count: 64,
    desc: "Practical lessons on startups, finance, and leadership.",
    books: ["Zero to One", "Rich Dad", "Atomic Habits"],
  },
];

const INTERVAL = 5000;

function useCountUp(target, duration = 900) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    let start;
    const step = (t) => {
      if (!start) start = t;
      const p = Math.min((t - start) / duration, 1);
      setVal(Math.round(target * p));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return val;
}

export default function CategoryExplorer({ categories }) {
  const list = categories && categories.length ? categories : DEFAULTS;
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const cat = list[active] || list[0];
  const count = useCountUp(cat.count || 0);

  useEffect(() => {
    if (paused) return;
    const id = setTimeout(
      () => setActive((a) => (a + 1) % list.length),
      INTERVAL
    );
    return () => clearTimeout(id);
  }, [active, paused, list.length]);

  const books = cat.books && cat.books.length ? cat.books : ["Book 1", "Book 2", "Book 3"];

  return (
    <section
      className="cx"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="cx-head">
        <h2>Explore by Category</h2>
        <p>Choose a category and browse our top-rated books</p>
      </div>

      <div className="cx-body">
        <ul className="cx-tabs">
          {list.map((c, i) => (
            <li key={c._id || c.name}>
              <button
                className={`cx-tab ${i === active ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="cx-tab-icon">{c.icon || "📖"}</span>
                <span className="cx-tab-name">{c.name}</span>
                <span className="cx-tab-count">{c.count ?? ""}</span>
                {i === active && !paused && (
                  <span className="cx-tab-bar" key={active} />
                )}
              </button>
            </li>
          ))}
        </ul>

        <div className="cx-panel" style={{ "--cc": cat.color || "#1b2a49" }}>
          <div className="cx-panel-inner" key={active}>
            <div className="cx-info">
              <span className="cx-big-icon">{cat.icon || "📖"}</span>
              <h3>{cat.name}</h3>
              <p>{cat.desc || "Is category ki best books explore karo."}</p>
              <div className="cx-count">
                <strong>{count}</strong>
                <span>books available</span>
              </div>
              <Link
                to={`/books?category=${encodeURIComponent(cat.name)}`}
                className="cx-btn"
              >
                Browse {cat.name} →
              </Link>
            </div>

            <div className="cx-books">
              {books.slice(0, 3).map((b, i) => {
                const title = typeof b === "string" ? b : b.title;
                return (
                  <div
                    key={title + i}
                    className="cx-cover"
                    style={{
                      "--r": `${(i - 1) * 12}deg`,
                      "--x": `${(i - 1) * 78}px`,
                      "--y": `${i === 1 ? -14 : 8}px`,
                      "--delay": `${i * 0.12}s`,
                    }}
                  >
                    <span className="cx-cover-line" />
                    <span className="cx-cover-title">{title}</span>
                    <span className="cx-cover-icon">{cat.icon || "📖"}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}