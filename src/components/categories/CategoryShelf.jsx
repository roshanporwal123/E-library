import { useState } from "react";
import { Link } from "react-router-dom";

const shelf = [
  { name: "Computer Science", icon: "💻", color: "#1F3A5F", h: 210 },
  { name: "Mathematics", icon: "📐", color: "#7A3E1D", h: 180 },
  { name: "Physics", icon: "⚛️", color: "#2F5D62", h: 225 },
  { name: "Chemistry", icon: "🧪", color: "#4A235A", h: 195 },
  { name: "Literature", icon: "📖", color: "#8A6D1D", h: 215 },
  { name: "History", icon: "🏛️", color: "#6A3D2A", h: 185 },
  { name: "Business", icon: "💼", color: "#12355B", h: 220 },
  { name: "Science Fiction", icon: "🚀", color: "#1B4D3E", h: 200 },
  { name: "Philosophy", icon: "🧠", color: "#5B2A3C", h: 190 },
  { name: "Art", icon: "🎨", color: "#7A5A1D", h: 212 },
];

const slug = (n) => n.toLowerCase().replace(/\s+/g, "-");

export default function CategoryShelf() {
  const [active, setActive] = useState(null);
  const current = active !== null ? shelf[active] : null;

  return (
    <section className="cs-section">
      <h2 className="cs-title">📚 Explore the Shelf</h2>
      <p className="cs-sub">Hover over a book to discover its category.</p>

      <div className="cs-scroll">
        <div className="cs-shelf">
          {shelf.map((c, i) => (
            <Link
              key={c.name}
              to={`/categories/${slug(c.name)}`}
              className={`cs-book ${active === i ? "active" : ""}`}
              style={{
                "--h": `${c.h}px`,
                "--c": c.color,
                "--d": `${i * 0.09}s`,
              }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            >
              <span className="cs-emoji">{c.icon}</span>
              <span className="cs-name">{c.name}</span>
            </Link>
          ))}
        </div>
        <div className="cs-plank" />
      </div>

      <div className="cs-caption">
        {current ? (
          <span key={current.name} className="cs-pop">
            {current.icon} {current.name} <em>→ Click to explore</em>
          </span>
        ) : (
          <span className="cs-hint">Pick a book from the shelf 👆</span>
        )}
      </div>

      <style>{`
        .cs-section {
          margin-top: 60px; padding: 36px 28px 28px;
          background: #fff; border: 1px solid #e3d7bd;
          border-radius: 24px; text-align: center; color: #1b2a4e;
          box-shadow: 0 6px 20px rgba(15,31,61,.08);
        }
        .cs-title { font-family: 'Playfair Display', serif; font-size: 28px; margin: 0 0 6px; }
        .cs-sub { color: #6b7280; font-size: 14px; margin: 0 0 28px; }

        .cs-scroll { overflow-x: auto; padding-top: 30px; }
        .cs-shelf {
          display: flex; align-items: flex-end; justify-content: center;
          gap: 6px; min-width: max-content; padding: 0 12px;
        }

        .cs-book {
          position: relative; width: 56px; height: var(--h);
          background: linear-gradient(90deg, rgba(0,0,0,.22), transparent 25%, transparent 75%, rgba(255,255,255,.12)), var(--c);
          border-radius: 4px 4px 0 0; text-decoration: none; color: #fff;
          display: flex; flex-direction: column; align-items: center;
          justify-content: space-between; padding: 12px 0;
          transform-origin: bottom center;
          animation: cs-rise .7s cubic-bezier(.2,.9,.3,1.2) both;
          animation-delay: var(--d);
          transition: transform .35s ease, box-shadow .35s ease, margin .35s ease;
          box-shadow: 2px 0 6px rgba(0,0,0,.2);
        }
        .cs-book::before {
          content: ""; position: absolute; top: 28px; left: 0; right: 0;
          height: 3px; background: rgba(255,255,255,.35);
        }
        .cs-emoji { font-size: 20px; transition: transform .35s; }
        .cs-name {
          writing-mode: vertical-rl; transform: rotate(180deg);
          font-family: 'Playfair Display', serif; font-weight: 700;
          font-size: 13px; letter-spacing: .5px; white-space: nowrap;
          flex: 1; display: flex; align-items: center; margin: 14px 0;
        }

        .cs-book:hover, .cs-book.active {
          transform: translateY(-22px) rotate(-3deg);
          box-shadow: 8px 14px 18px rgba(0,0,0,.3);
          margin: 0 8px;
        }
        .cs-book:hover .cs-emoji { transform: scale(1.3) rotate(10deg); }

        .cs-plank {
          height: 14px; margin-top: -1px; border-radius: 0 0 8px 8px;
          background: linear-gradient(#a67c52, #7a5a3a);
          box-shadow: 0 8px 14px rgba(0,0,0,.2);
          min-width: max-content;
        }

        .cs-caption { height: 32px; margin-top: 22px; font-size: 17px; font-weight: 600; }
        .cs-caption em { font-style: normal; color: #8a6d1d; font-size: 13px; margin-left: 6px; }
        .cs-hint { color: #9ca3af; font-size: 14px; font-weight: 400; }
        .cs-pop { display: inline-block; animation: cs-fade .3s ease; }

        @keyframes cs-rise {
          from { transform: scaleY(0); opacity: 0; }
          to   { transform: scaleY(1); opacity: 1; }
        }
        @keyframes cs-fade {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 700px) {
          .cs-section { padding: 28px 14px 22px; }
          .cs-book { width: 48px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cs-book, .cs-pop { animation: none; }
        }
      `}</style>
    </section>
  );
}