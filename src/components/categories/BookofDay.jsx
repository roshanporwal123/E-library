import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const books = [
  { id: 1, title: "The Monk Who Sold His Ferrari", author: "Robin Sharma", cat: "Self Help", color: "#7A3E1D", quote: "True success in life is conquering your own mind." },
  { id: 2, title: "Meditations", author: "Marcus Aurelius", cat: "Philosophy", color: "#1F3A5F", quote: "Focus only on what is within your control." },
  { id: 3, title: "The Kite Runner", author: "Khaled Hosseini", cat: "Fiction", color: "#8A6D1D", quote: "A heart-touching story of friendship and forgiveness." },
  { id: 4, title: "Midnight's Children", author: "Salman Rushdie", cat: "Literature", color: "#4A235A", quote: "The unique saga of children born on the night of independence." },
  { id: 5, title: "The White Tiger", author: "Aravind Adiga", cat: "Fiction", color: "#2F5D62", quote: "A fast-paced story of a poor boy becoming an entrepreneur." },
  { id: 6, title: "The God of Small Things", author: "Arundhati Roy", cat: "Literature", color: "#6A3D2A", quote: "It is the small things that make the biggest stories." },
  { id: 7, title: "Autobiography of a Yogi", author: "Paramahansa Yogananda", cat: "Spirituality", color: "#1B4D3E", quote: "A spiritual story of a yogi's journey." },
];

const dayKey = (d) => d.toISOString().slice(0, 10);

export default function BookOfDay() {
  const today = new Date();
  const dayNumber = Math.floor(today.getTime() / 86400000);
  const book = books[dayNumber % books.length];

  const [streak, setStreak] = useState(0);
  const [doneToday, setDoneToday] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("readStreak") || "{}");
      const last = saved.last;
      const count = saved.count || 0;
      const yesterday = new Date(today.getTime() - 86400000);

      if (last === dayKey(today)) {
        setStreak(count);
        setDoneToday(true);
      } else if (last === dayKey(yesterday)) {
        setStreak(count);
      } else {
        setStreak(0); // streak broken
      }
    } catch {
      setStreak(0);
    }
  }, []);

  const markRead = () => {
    if (doneToday) return;
    const newCount = streak + 1;
    setStreak(newCount);
    setDoneToday(true);
    try {
      localStorage.setItem(
        "readStreak",
        JSON.stringify({ last: dayKey(today), count: newCount })
      );
    } catch {}
  };

  // Dot view for the 7 days of the week
  const dots = Array.from({ length: 7 }, (_, i) => i < Math.min(streak, 7));

  return (
    <section className="bd-section">
      <div className="bd-grid">
        {/* Book of the Day */}
        <div className="bd-card bd-book">
          <span className="bd-tag">📅 Book of the Day</span>

          <div className="bd-row">
            <div className="bd-cover" style={{ background: book.color }}>
              <span>{book.title}</span>
            </div>

            <div className="bd-info">
              <span className="bd-cat">{book.cat}</span>
              <h3>{book.title}</h3>
              <p className="bd-author">by {book.author}</p>
              <p className="bd-quote">“{book.quote}”</p>
              <Link to="/books" className="bd-btn">Issue this Book</Link>
            </div>
          </div>
        </div>

        {/* Reading Streak */}
        <div className="bd-card bd-streak">
          <span className="bd-tag dark">🔥 Reading Streak</span>

          <div className="bd-count">
            <span className="bd-num">{streak}</span>
            <span className="bd-days">days in a row</span>
          </div>

          <div className="bd-dots">
            {dots.map((on, i) => (
              <span key={i} className={on ? "on" : ""} />
            ))}
          </div>

          <button className="bd-read" onClick={markRead} disabled={doneToday}>
            {doneToday ? "✅ Today's goal complete" : "📖 I read today"}
          </button>

          <p className="bd-note">
            {streak >= 7
              ? "Awesome! You've completed a full week streak 🎉"
              : "Read every day to grow your streak. Miss a day and it resets to 0."}
          </p>
        </div>
      </div>

      <style>{`
        .bd-section { margin-top: 60px; }
        .bd-grid { display: grid; grid-template-columns: 1.5fr 1fr; gap: 20px; }
        .bd-card {
          border-radius: 22px; padding: 26px;
          box-shadow: 0 6px 20px rgba(15,31,61,.08);
        }
        .bd-book { background: #fff; border: 1px solid #e8dfc8; }
        .bd-streak {
          background: linear-gradient(135deg, #0f1f3d, #1c3560);
          color: #fff; text-align: center;
        }
        .bd-tag {
          display: inline-block; background: #f3ead2; color: #8a6d1d;
          font-size: 12px; font-weight: 700; padding: 5px 14px;
          border-radius: 999px; margin-bottom: 18px;
        }
        .bd-tag.dark { background: rgba(255,255,255,.12); color: #f3ead2; }

        .bd-row { display: flex; gap: 24px; align-items: center; }
        .bd-cover {
          width: 130px; height: 185px; flex-shrink: 0;
          border-radius: 8px 14px 14px 8px; color: #fff;
          display: flex; align-items: center; justify-content: center;
          text-align: center; padding: 12px;
          font-family: 'Playfair Display', serif; font-weight: 700;
          box-shadow: 8px 10px 20px rgba(0,0,0,.25);
          border-left: 6px solid rgba(255,255,255,.25);
        }
        .bd-cat {
          background: #f3ead2; color: #8a6d1d; font-size: 11px;
          padding: 3px 10px; border-radius: 999px;
        }
        .bd-info h3 {
          font-family: 'Playfair Display', serif;
          font-size: 24px; color: #0f1f3d; margin: 10px 0 2px;
        }
        .bd-author { color: #6b7280; margin: 0 0 10px; font-size: 14px; }
        .bd-quote {
          font-style: italic; color: #374151; font-size: 14px;
          border-left: 3px solid #d6cdb2; padding-left: 10px; margin: 0 0 14px;
        }
        .bd-btn {
          display: inline-block; background: #0f1f3d; color: #fff;
          text-decoration: none; padding: 9px 20px;
          border-radius: 10px; font-size: 14px; transition: background .2s;
        }
        .bd-btn:hover { background: #1c3560; }

        .bd-count { margin: 4px 0 16px; }
        .bd-num {
          font-family: 'Playfair Display', serif;
          font-size: 70px; font-weight: 700; line-height: 1; display: block;
        }
        .bd-days { color: #cbd5e1; font-size: 14px; }

        .bd-dots { display: flex; justify-content: center; gap: 8px; margin-bottom: 20px; }
        .bd-dots span {
          width: 18px; height: 18px; border-radius: 50%;
          background: rgba(255,255,255,.15); transition: all .3s;
        }
        .bd-dots span.on { background: #f59e0b; box-shadow: 0 0 10px rgba(245,158,11,.7); }

        .bd-read {
          border: none; cursor: pointer; width: 100%;
          background: #f3ead2; color: #0f1f3d; font-weight: 700;
          padding: 12px; border-radius: 12px; font-size: 15px;
          transition: transform .2s;
        }
        .bd-read:hover:not(:disabled) { transform: translateY(-2px); }
        .bd-read:disabled { background: #22c55e; color: #fff; cursor: default; }
        .bd-note { color: #cbd5e1; font-size: 12px; margin: 12px 0 0; }

        @media (max-width: 800px) {
          .bd-grid { grid-template-columns: 1fr; }
          .bd-row { flex-direction: column; text-align: center; }
        }
      `}</style>
    </section>
  );
}