import { useState } from "react";
import { Link } from "react-router-dom";

const items = [
  { name: "Computer Science", icon: "💻", color: "#1F3A5F" },
  { name: "Mathematics", icon: "📐", color: "#7A3E1D" },
  { name: "Physics", icon: "⚛️", color: "#2F5D62" },
  { name: "Chemistry", icon: "🧪", color: "#4A235A" },
  { name: "Literature", icon: "📖", color: "#8A6D1D" },
  { name: "History", icon: "🏛️", color: "#6A3D2A" },
  { name: "Business", icon: "💼", color: "#12355B" },
  { name: "Science Fiction", icon: "🚀", color: "#1B4D3E" },
];

// Floating background books (fixed values, so they don't change on re-render)
const palette = ["#7A3E1D", "#1F3A5F", "#8A6D1D", "#2F5D62", "#4A235A", "#6A3D2A", "#1B4D3E", "#9a4b2a"];
const floaters = Array.from({ length: 16 }, (_, i) => ({
  x: `${(i * 6.4 + (i % 3) * 2) % 96}%`,
  w: `${22 + (i % 4) * 7}px`,
  t: `${14 + (i % 5) * 3}s`,
  d: `${-(i * 1.7)}s`,
  r: `${(i % 2 ? 1 : -1) * (25 + (i % 4) * 15)}deg`,
  c: palette[i % palette.length],
}));

const slug = (n) => n.toLowerCase().replace(/\s+/g, "-");

export default function CategoryOrbit() {
  const [active, setActive] = useState(null);
  const current = active !== null ? items[active] : null;

  return (
    <section className="co-section">
      {/* Books background */}
      <div className="co-bg" aria-hidden="true">
        <div className="co-shelf" />
        {floaters.map((b, i) => (
          <span
            key={i}
            className="co-fbook"
            style={{ "--x": b.x, "--w": b.w, "--t": b.t, "--d": b.d, "--r": b.r, "--c": b.c }}
          />
        ))}
      </div>

      <h2 className="co-title">🪐 Category Orbit</h2>
      <p className="co-sub">Hover on a planet to pause the orbit and explore.</p>

      <div className="co-orbit">
        <span className="co-path co-path1" />
        <span className="co-path co-path2" />

        <div className="co-center">
          {current ? (
            <div key={current.name} className="co-info">
              <span className="co-big">{current.icon}</span>
              <strong>{current.name}</strong>
              <em>Click to explore</em>
            </div>
          ) : (
            <div className="co-info">
              <span className="co-big">📚</span>
              <strong>Explore</strong>
              <em>Categories</em>
            </div>
          )}
        </div>

        <div className="co-ring">
          {items.map((c, i) => (
            <div
              className="co-item"
              key={c.name}
              style={{ "--a": `${(360 / items.length) * i}deg` }}
            >
              <div className="co-fix">
                <Link
                  to={`/categories/${slug(c.name)}`}
                  className={`co-node ${active === i ? "active" : ""}`}
                  style={{ "--c": c.color }}
                  onMouseEnter={() => setActive(i)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => setActive(i)}
                  onBlur={() => setActive(null)}
                  aria-label={c.name}
                >
                  {c.icon}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .co-section {
          position: relative; overflow: hidden;
          margin-top: 60px; padding: 40px 20px 30px;
          /* Warm library tone. For navy, use: radial-gradient(circle at 50% 50%, #1c3560, #0f1f3d 70%) */
          background: radial-gradient(circle at 50% 40%, #7a2335, #3a0f1a 75%);
          border-radius: 28px; text-align: center; color: #fff;
          box-shadow: 0 14px 40px rgba(43,26,16,.35);
        }
        .co-title { font-family: 'Playfair Display', serif; font-size: 28px; margin: 0 0 6px; position: relative; z-index: 3; }
        .co-sub { color: #eadfc6; font-size: 14px; margin: 0 0 20px; position: relative; z-index: 3; }

        /* ---------- Books background ---------- */
        .co-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
        .co-bg::after {
          /* soft dark glow in the middle so the orbit stays readable */
          content: ""; position: absolute; inset: 0;
          background: radial-gradient(circle at 50% 55%, rgba(25,14,8,.65), transparent 65%);
        }

        /* Bookshelf spines along the bottom */
        .co-shelf {
          position: absolute; left: 0; right: 0; bottom: 0; height: 90px; opacity: .55;
          background:
            repeating-linear-gradient(90deg,
              #7A3E1D 0 14px, #1F3A5F 14px 30px, #8A6D1D 30px 42px,
              #2F5D62 42px 60px, #4A235A 60px 72px, #6A3D2A 72px 90px,
              #1B4D3E 90px 104px, #9a4b2a 104px 120px);
          -webkit-mask: linear-gradient(transparent, #000 40%);
          mask: linear-gradient(transparent, #000 40%);
          border-bottom: 8px solid #a67c52;
        }

        /* Floating books */
        .co-fbook {
          position: absolute; bottom: -90px; left: var(--x);
          width: var(--w); height: calc(var(--w) * 1.4);
          background: linear-gradient(90deg, rgba(0,0,0,.4) 0 14%, transparent 14%), var(--c);
          border-radius: 2px 4px 4px 2px; opacity: 0;
          box-shadow: 2px 3px 8px rgba(0,0,0,.4);
          animation: co-floatup var(--t) linear infinite;
          animation-delay: var(--d);
        }
        .co-fbook::before { /* page edge */
          content: ""; position: absolute; right: 0; top: 3px; bottom: 3px;
          width: 4px; background: #f3ead2; border-radius: 0 2px 2px 0;
        }
        .co-fbook::after { /* cover title lines */
          content: ""; position: absolute; left: 26%; right: 24%; top: 22%;
          height: 3px; background: rgba(255,255,255,.45);
          box-shadow: 0 8px 0 rgba(255,255,255,.28);
        }

        @keyframes co-floatup {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: .8; }
          90%  { opacity: .8; }
          100% { transform: translateY(-720px) rotate(var(--r)); opacity: 0; }
        }

        /* ---------- Orbit ---------- */
        .co-orbit {
          --size: 420px; --r: 165px; --node: 66px;
          position: relative; z-index: 2; width: var(--size); height: var(--size);
          margin: 0 auto; max-width: 100%;
        }
        .co-path {
          position: absolute; top: 50%; left: 50%; border-radius: 50%;
          transform: translate(-50%, -50%); pointer-events: none;
        }
        .co-path1 { width: calc(var(--r) * 2); height: calc(var(--r) * 2); border: 1.5px dashed rgba(243,234,210,.4); }
        .co-path2 { width: calc(var(--r) * 1.2); height: calc(var(--r) * 1.2); border: 1px dashed rgba(243,234,210,.2); }

        .co-center {
          position: absolute; top: 50%; left: 50%;
          width: 150px; height: 150px; transform: translate(-50%, -50%);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          background: radial-gradient(circle at 30% 30%, #f3ead2, #d9c9a0);
          color: #2b1a10; z-index: 2;
          animation: co-pulse 3s ease-in-out infinite;
        }
        .co-info { display: flex; flex-direction: column; align-items: center; gap: 2px; padding: 0 12px; animation: co-fade .3s ease; }
        .co-big { font-size: 34px; }
        .co-info strong { font-family: 'Playfair Display', serif; font-size: 15px; line-height: 1.2; }
        .co-info em { font-style: normal; font-size: 11px; color: #8a6d1d; }

        .co-ring { position: absolute; inset: 0; animation: co-spin 10s linear infinite; }
        .co-item {
          position: absolute; top: 50%; left: 50%; width: 0; height: 0;
          transform: rotate(var(--a)) translateX(var(--r));
        }
        .co-fix { transform: rotate(calc(var(--a) * -1)); }

        .co-node {
          position: absolute; width: var(--node); height: var(--node);
          margin: calc(var(--node) / -2) 0 0 calc(var(--node) / -2);
          border-radius: 50%; display: flex; align-items: center; justify-content: center;
          font-size: 28px; text-decoration: none;
          background: radial-gradient(circle at 30% 30%, rgba(255,255,255,.35), transparent 55%), var(--c);
          border: 2px solid rgba(243,234,210,.7);
          box-shadow: 0 0 18px rgba(0,0,0,.45);
          animation: co-unspin 10s linear infinite;
          transition: width .3s, height .3s, margin .3s, box-shadow .3s, font-size .3s;
        }
        .co-node:hover, .co-node.active {
          width: calc(var(--node) + 18px); height: calc(var(--node) + 18px);
          margin: calc((var(--node) + 18px) / -2) 0 0 calc((var(--node) + 18px) / -2);
          font-size: 34px; box-shadow: 0 0 28px var(--c), 0 0 0 4px rgba(243,234,210,.45);
          z-index: 5;
        }
        .co-orbit:hover .co-ring,
        .co-orbit:hover .co-node { animation-play-state: paused; }

        @keyframes co-spin { to { transform: rotate(360deg); } }
        @keyframes co-unspin { to { transform: rotate(-360deg); } }
        @keyframes co-pulse {
          0%,100% { box-shadow: 0 0 0 0 rgba(243,234,210,.5); }
          50% { box-shadow: 0 0 0 22px rgba(243,234,210,0); }
        }
        @keyframes co-fade { from { opacity: 0; transform: scale(.9); } to { opacity: 1; transform: scale(1); } }

        @media (max-width: 480px) {
          .co-orbit { --size: 300px; --r: 118px; --node: 50px; }
          .co-node { font-size: 22px; }
          .co-center { width: 110px; height: 110px; }
          .co-big { font-size: 26px; }
          .co-info strong { font-size: 12px; }
          .co-fbook { animation-name: co-floatup-sm; }
        }
        @keyframes co-floatup-sm {
          0%   { transform: translateY(0) rotate(0deg); opacity: 0; }
          10%  { opacity: .8; }
          90%  { opacity: .8; }
          100% { transform: translateY(-560px) rotate(var(--r)); opacity: 0; }
        }
        @media (prefers-reduced-motion: reduce) {
          .co-ring, .co-node, .co-center { animation: none !important; }
          .co-fbook { animation: none !important; opacity: .5; bottom: 20%; }
        }
      `}</style>
    </section>
  );
}