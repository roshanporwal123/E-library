import { useState } from "react";
import { Link } from "react-router-dom";

const moods = [
  { key: "motivated", label: "Motivated", emoji: "🔥" },
  { key: "curious", label: "Curious", emoji: "🧠" },
  { key: "relaxed", label: "Relaxed", emoji: "🌿" },
  { key: "coding", label: "Want to Code", emoji: "💻" },
  { key: "inspired", label: "Need Inspiration", emoji: "✨" },
];

const books = {
  motivated: [
    { id: 1, title: "Atomic Habits", author: "James Clear", color: "#7A3E1D" },
    { id: 2, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", color: "#2F5D62" },
    { id: 3, title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", color: "#4A235A" },
  ],
  curious: [
    { id: 4, title: "A Brief History of Time", author: "Stephen Hawking", color: "#12355B" },
    { id: 5, title: "Sapiens", author: "Yuval Noah Harari", color: "#6A3D2A" },
    { id: 6, title: "Discovery of India", author: "Jawaharlal Nehru", color: "#2F5D62" },
  ],
  relaxed: [
    { id: 7, title: "Gitanjali", author: "Rabindranath Tagore", color: "#1B4D3E" },
    { id: 8, title: "The Alchemist", author: "Paulo Coelho", color: "#8A6D1D" },
    { id: 9, title: "Ikigai", author: "Hector Garcia", color: "#1B4D3E" },
  ],
  coding: [
    { id: 10, title: "Eloquent JavaScript", author: "Marijn Haverbeke", color: "#4A235A" },
    { id: 11, title: "Clean Code", author: "Robert C. Martin", color: "#1F3A5F" },
    { id: 12, title: "The Pragmatic Programmer", author: "Andrew Hunt", color: "#6A3D2A" },
  ],
  inspired: [
    { id: 13, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", color: "#2F5D62" },
    { id: 14, title: "Zero to One", author: "Peter Thiel", color: "#12355B" },
    { id: 15, title: "Gitanjali", author: "Rabindranath Tagore", color: "#1B4D3E" },
  ],
};

const allBooks = Object.values(books).flat();

export default function MoodPicker() {
  const [mood, setMood] = useState(null);
  const [surprise, setSurprise] = useState(null);
  const [spinKey, setSpinKey] = useState(0);

  const pickMood = (key) => {
    setMood(key);
    setSurprise(null);
    setSpinKey((k) => k + 1);
  };

  const surpriseMe = () => {
    const random = allBooks[Math.floor(Math.random() * allBooks.length)];
    setMood(null);
    setSurprise(random);
    setSpinKey((k) => k + 1);
  };

  const list = surprise ? [surprise] : mood ? books[mood] : [];

  return (
    <section className="mp-section">
      <h2 className="mp-title">🎯 Find Your Next Read</h2>
      <p className="mp-sub">
        How are you feeling today? Choose a mood and we'll recommend a book.
      </p>

      <div className="mp-chips">
        {moods.map((m) => (
          <button
            key={m.key}
            className={`mp-chip ${mood === m.key ? "active" : ""}`}
            onClick={() => pickMood(m.key)}
          >
            <span>{m.emoji}</span> {m.label}
          </button>
        ))}
        <button className="mp-chip surprise" onClick={surpriseMe}>
          🎲 Surprise Me
        </button>
      </div>

      <div className="mp-result" key={spinKey}>
        {list.length === 0 && (
          <div className="mp-empty">👆 Select a mood above to get started</div>
        )}

        {list.map((b, i) => (
          <div className="mp-card" key={b.id} style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="mp-cover" style={{ background: b.color }}>
              <span>{b.title}</span>
            </div>
            <div className="mp-info">
              <h3>{b.title}</h3>
              <p>by {b.author}</p>
              <Link to="/books" className="mp-btn">View Book</Link>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .mp-section {
          margin-top: 60px; padding: 32px;
          background: linear-gradient(135deg, #0f1f3d, #1c3560);
          border-radius: 24px; color: #fff;
        }
        .mp-title {
          font-family: 'Playfair Display', serif;
          font-size: 28px; margin: 0 0 6px;
        }
        .mp-sub { color: #cbd5e1; margin: 0 0 22px; font-size: 14px; }

        .mp-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 26px; }
        .mp-chip {
          border: 1px solid rgba(255,255,255,.25);
          background: rgba(255,255,255,.08); color: #fff;
          padding: 10px 18px; border-radius: 999px; cursor: pointer;
          font-size: 14px; font-weight: 600; transition: all .25s;
        }
        .mp-chip:hover { background: rgba(255,255,255,.18); transform: translateY(-2px); }
        .mp-chip.active { background: #f3ead2; color: #0f1f3d; border-color: #f3ead2; }
        .mp-chip.surprise { border-style: dashed; }

        .mp-result { display: flex; flex-wrap: wrap; gap: 18px; min-height: 120px; }
        .mp-empty { color: #cbd5e1; font-size: 15px; align-self: center; }

        .mp-card {
          display: flex; gap: 16px; align-items: center;
          background: #fff; color: #0f1f3d;
          padding: 16px; border-radius: 16px;
          flex: 1 1 280px; max-width: 360px;
          opacity: 0; animation: mp-pop .5s ease forwards;
        }
        .mp-cover {
          width: 80px; height: 110px; flex-shrink: 0;
          border-radius: 5px 10px 10px 5px; color: #fff;
          display: flex; align-items: center; justify-content: center;
          text-align: center; padding: 8px; font-size: 11px;
          font-family: 'Playfair Display', serif; font-weight: 700;
          box-shadow: 4px 6px 12px rgba(0,0,0,.25);
          border-left: 4px solid rgba(255,255,255,.25);
        }
        .mp-info h3 {
          font-family: 'Playfair Display', serif;
          font-size: 17px; margin: 0 0 4px;
        }
        .mp-info p { color: #6b7280; font-size: 13px; margin: 0 0 10px; }
        .mp-btn {
          display: inline-block; background: #0f1f3d; color: #fff;
          text-decoration: none; padding: 7px 16px;
          border-radius: 8px; font-size: 13px;
        }
        .mp-btn:hover { background: #1c3560; }

        @keyframes mp-pop {
          from { opacity: 0; transform: translateY(16px) scale(.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @media (max-width: 560px) { .mp-section { padding: 22px 16px; } }
      `}</style>
    </section>
  );
}