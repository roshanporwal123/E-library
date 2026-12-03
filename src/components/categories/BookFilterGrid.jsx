import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import "./bookfilter.css";

gsap.registerPlugin(Flip);

const BOOKS = [
  { id: 1, title: "Clean Code", cat: "Technology", icon: "💻" },
  { id: 2, title: "JavaScript Guide", cat: "Technology", icon: "⚡" },
  { id: 3, title: "Cosmos", cat: "Science", icon: "🚀" },
  { id: 4, title: "Brief History of Time", cat: "Science", icon: "🌌" },
  { id: 5, title: "Sapiens", cat: "History", icon: "🏛️" },
  { id: 6, title: "Discovery of India", cat: "History", icon: "🕌" },
  { id: 7, title: "Godan", cat: "Literature", icon: "📖" },
  { id: 8, title: "Zero to One", cat: "Business", icon: "💼" },
];

const CATS = ["All", "Technology", "Science", "History", "Literature", "Business"];

export default function BookFilterGrid({ onOpen }) {
  const [active, setActive] = useState("All");
  const grid = useRef(null);
  const saved = useRef(null);

  const change = (cat) => {
    if (cat === active) return;
    // state change se PEHLE positions aur height save karo
    saved.current = {
      flip: Flip.getState(grid.current.querySelectorAll(".bf-card")),
      height: grid.current.offsetHeight,
    };
    setActive(cat);
  };

  useLayoutEffect(() => {
    if (!saved.current) return;

    const el = grid.current;
    const { flip, height } = saved.current;
    saved.current = null;

    // animation ke dauraan height lock, taaki footer upar na aaye
    el.style.minHeight = height + "px";

    Flip.from(flip, {
      duration: 0.7,
      ease: "power2.inOut",
      absolute: true,
      stagger: 0.05,
      onEnter: (els) =>
        gsap.fromTo(
          els,
          { opacity: 0, scale: 0 },
          { opacity: 1, scale: 1, duration: 0.5 }
        ),
      onLeave: (els) =>
        gsap.to(els, { opacity: 0, scale: 0, duration: 0.4 }),
      onComplete: () => {
        el.style.minHeight = "";
      },
    });
  }, [active]);

  return (
    <section className="bf-section">
      <h2 className="bf-title">Find Books by Shelf</h2>
      <p className="bf-sub">
        Choose a category and the books will filter automatically
      </p>

      <div className="bf-chips">
        {CATS.map((c) => (
          <button
            key={c}
            className={`bf-chip ${active === c ? "on" : ""}`}
            onClick={() => change(c)}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="bf-grid" ref={grid}>
        {BOOKS.map((b) => {
          const show = active === "All" || b.cat === active;
          return (
            <div
              key={b.id}
              data-flip-id={b.id}
              className={`bf-card ${show ? "" : "bf-hide"}`}
              onClick={() => onOpen && onOpen(b)}
            >
              <span className="bf-icon">{b.icon}</span>
              <h4>{b.title}</h4>
              <small>{b.cat}</small>
            </div>
          );
        })}
      </div>
    </section>
  );
}