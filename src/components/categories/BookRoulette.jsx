import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./BookRoulette.css";

gsap.registerPlugin(ScrollTrigger);

/* Backend se books na aayein to ye demo books dikhengi.
   Har book me chahiye: _id, title, author, category, available, color */
const FALLBACK_BOOKS = [
  { _id: "1", title: "Eloquent JavaScript", author: "Marijn Haverbeke", category: "Technology", color: "#5b3a8c", available: true },
  { _id: "2", title: "Clean Code", author: "Robert C. Martin", category: "Computer Science", color: "#1f6f78", available: true },
  { _id: "3", title: "A Brief History of Time", author: "Stephen Hawking", category: "Physics", color: "#7a2e3b", available: false },
  { _id: "4", title: "Sapiens", author: "Yuval Noah Harari", category: "History", color: "#b5651d", available: true },
  { _id: "5", title: "The Pragmatic Programmer", author: "Hunt & Thomas", category: "Technology", color: "#2d5d3a", available: true },
  { _id: "6", title: "Atomic Habits", author: "James Clear", category: "Business", color: "#a23b72", available: true },
  { _id: "7", title: "Dune", author: "Frank Herbert", category: "Science Fiction", color: "#c8553d", available: true },
  { _id: "8", title: "Pride and Prejudice", author: "Jane Austen", category: "Literature", color: "#3d5a80", available: true },
];

const COLORS = ["#5b3a8c", "#1f6f78", "#7a2e3b", "#b5651d", "#2d5d3a", "#a23b72", "#c8553d", "#3d5a80"];

const ITEM_H = 110; // CSS ke .br-window / .br-item height se match hona chahiye
const REPEAT = 8;   // reel kitni baar repeat hogi

export default function BookRoulette({ books }) {
  const root = useRef(null);
  const reels = useRef([]);
  const [spinning, setSpinning] = useState(false);
  const [winner, setWinner] = useState(null);
  const [count, setCount] = useState(0);

  // backend books ko normalize karo (color na ho to default de do)
  const list =
    books && books.length
      ? books.map((b, i) => ({ ...b, color: b.color || COLORS[i % COLORS.length] }))
      : FALLBACK_BOOKS;

  // 3 reels ke liye alag-alag shuffled strips
  const makeStrip = (seed) => {
    const out = [];
    for (let r = 0; r < REPEAT; r++) {
      list.forEach((_, i) => out.push(list[(i + seed + r) % list.length]));
    }
    return out;
  };
  const strips = [makeStrip(0), makeStrip(3), makeStrip(5)];

  /* ---------- Intro + idle animations ---------- */
  useGSAP(
    () => {
      gsap.from(".br-head > *", {
        y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      gsap.from(".br-machine", {
        scale: 0.85, opacity: 0, y: 60, duration: 1, ease: "back.out(1.4)",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.to(".br-light", {
        opacity: 0.25, duration: 0.5, repeat: -1, yoyo: true,
        stagger: { each: 0.15, repeat: -1, yoyo: true },
      });
      gsap.to(".br-btn", {
        boxShadow: "0 0 34px rgba(242,204,143,0.75)",
        duration: 1.2, repeat: -1, yoyo: true, ease: "sine.inOut",
      });
      gsap.utils.toArray(".br-float").forEach((el, i) => {
        gsap.to(el, {
          y: gsap.utils.random(-30, 30), rotation: gsap.utils.random(-25, 25),
          duration: 3 + i, yoyo: true, repeat: -1, ease: "sine.inOut",
        });
      });
    },
    { scope: root }
  );

  /* ---------- Winner card animation ---------- */
  useGSAP(
    () => {
      if (!winner) return;
      gsap.fromTo(
        ".br-card",
        { opacity: 0, rotationY: 90, y: 30 },
        { opacity: 1, rotationY: 0, y: 0, duration: 0.9, ease: "back.out(1.6)", transformPerspective: 900 }
      );
      gsap.fromTo(".br-machine", { x: -6 }, { x: 0, duration: 0.6, ease: "elastic.out(1,0.3)" });
    },
    { scope: root, dependencies: [winner] }
  );

  /* ---------- Confetti ---------- */
  const confetti = () => {
    const box = root.current.querySelector(".br-confetti");
    const colors = ["#f2cc8f", "#e07a5f", "#81b29a", "#fdf6e3", "#ffd166"];
    for (let i = 0; i < 40; i++) {
      const d = document.createElement("i");
      d.style.background = colors[i % colors.length];
      box.appendChild(d);
      gsap.fromTo(
        d,
        { x: 0, y: 0, scale: 1, opacity: 1, rotation: 0 },
        {
          x: gsap.utils.random(-260, 260),
          y: gsap.utils.random(-260, 60),
          rotation: gsap.utils.random(-540, 540),
          scale: gsap.utils.random(0.6, 1.4),
          duration: 1.4,
          ease: "power3.out",
          onComplete: () =>
            gsap.to(d, { opacity: 0, y: "+=160", duration: 0.7, onComplete: () => d.remove() }),
        }
      );
    }
  };

  /* ---------- Spin ---------- */
  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    setWinner(null);

    const pick = list[Math.floor(Math.random() * list.length)];

    gsap.fromTo(".br-lever", { rotation: 0 }, { rotation: 35, duration: 0.2, yoyo: true, repeat: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        setSpinning(false);
        setWinner(pick);
        setCount((c) => c + 1);
        confetti();
      },
    });

    reels.current.forEach((el, i) => {
      const s = strips[i];
      const base = list.length * (REPEAT - 2); // aakhri 2 blocks me stop karo
      let target = base;
      for (let k = base; k < s.length; k++) {
        if (s[k]._id === pick._id) { target = k; break; }
      }
      tl.fromTo(
        el,
        { y: 0 },
        { y: -(target * ITEM_H), duration: 2.4 + i * 0.7, ease: "power3.inOut" },
        0
      );
    });
  };

  return (
    <section className="br-section" ref={root}>
      <span className="br-float" style={{ left: "6%", top: "14%" }}>📚</span>
      <span className="br-float" style={{ right: "7%", top: "20%" }}>✨</span>
      <span className="br-float" style={{ left: "10%", bottom: "12%" }}>📖</span>
      <span className="br-float" style={{ right: "9%", bottom: "16%" }}>🔖</span>

      <div className="br-head">
        <span className="br-tag">🎰 Feeling Lucky?</span>
        <h2>Book Roulette</h2>
        <p>Samajh nahi aa raha kya padhein? Reels ghumao aur ek surprise book pao.</p>
      </div>

      <div className="br-wrap">
        {/* ---------- Machine ---------- */}
        <div className="br-machine">
          <div className="br-lights">
            {Array.from({ length: 12 }).map((_, i) => (
              <span className="br-light" key={i} />
            ))}
          </div>

          <div className="br-reels">
            {strips.map((s, i) => (
              <div className="br-window" key={i}>
                <div className="br-reel" ref={(el) => (reels.current[i] = el)}>
                  {s.map((b, k) => (
                    <div className="br-item" key={k}>
                      <div className="br-spine" style={{ background: b.color }}>
                        <span>{b.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <div className="br-line" />
          </div>

          <button className="br-btn" onClick={spin} disabled={spinning}>
            {spinning ? "Spinning..." : "🎲 Surprise Me"}
          </button>

          <div className="br-lever-wrap">
            <div className="br-lever"><span /></div>
          </div>
        </div>

        {/* ---------- Result ---------- */}
        <div className="br-result">
          <div className="br-confetti" />

          {!winner && !spinning && (
            <div className="br-empty">
              <div className="br-empty-ico">❓</div>
              <p>Button dabao aur dekho kaunsi book milti hai!</p>
            </div>
          )}

          {spinning && (
            <div className="br-empty">
              <div className="br-empty-ico spin">🌀</div>
              <p>Tumhare liye book dhundh raha hoon...</p>
            </div>
          )}

          {winner && !spinning && (
            <div className="br-card">
              <div className="br-cover" style={{ background: winner.color }}>
                <span>{winner.title}</span>
              </div>
              <div className="br-info">
                <span className="br-cat">{winner.category}</span>
                <h3>{winner.title}</h3>
                <p>by {winner.author}</p>
                <span className={winner.available ? "br-ok" : "br-no"}>
                  {winner.available ? "● Available" : "● Currently Issued"}
                </span>
                <div className="br-actions">
                  <button className="br-req" disabled={!winner.available}>
                    Request Book
                  </button>
                  <button className="br-again" onClick={spin}>Spin Again</button>
                </div>
              </div>
            </div>
          )}

          {count > 0 && <div className="br-count">Spins: {count}</div>}
        </div>
      </div>
    </section>
  );
}