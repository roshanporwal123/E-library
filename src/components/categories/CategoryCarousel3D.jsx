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

// Fixed sparkle values (no random, so nothing changes on re-render)
const sparks = Array.from({ length: 22 }, (_, i) => ({
  x: `${(i * 4.7 + (i % 4) * 3) % 98}%`,
  s: `${3 + (i % 3) * 2}px`,
  t: `${7 + (i % 5) * 2}s`,
  d: `${-(i * 0.9)}s`,
}));

const slug = (n) => n.toLowerCase().replace(/\s+/g, "-");

export default function CategoryCarousel3D() {
  return (
    <section className="cc-section">
      {/* Background: rotating light beam + sparkles */}
      <div className="cc-bg" aria-hidden="true">
        <div className="cc-beam" />
        {sparks.map((p, i) => (
          <span
            key={i}
            className="cc-spark"
            style={{ "--x": p.x, "--s": p.s, "--t": p.t, "--d": p.d }}
          />
        ))}
      </div>

      <h2 className="cc-title">✨ Browse by Category</h2>
      <p className="cc-sub">Hover to pause the carousel, click a book to explore.</p>

      <div className="cc-stage">
        <div className="cc-tilt">
          <div className="cc-ring">
            {items.map((c, i) => (
              <Link
                key={c.name}
                to={`/categories/${slug(c.name)}`}
                className="cc-card"
                style={{ "--a": `${(360 / items.length) * i}deg`, "--c": c.color }}
                aria-label={c.name}
              >
                <span className="cc-spine" />
                <span className="cc-icon">{c.icon}</span>
                <span className="cc-name">{c.name}</span>
                <span className="cc-go">Explore →</span>
              </Link>
            ))}
          </div>
        </div>
        <div className="cc-floor" />
      </div>

      <style>{`
        .cc-section {
          --w: 130px; --h: 180px; --z: 240px; --speed: 28s;
          position: relative; overflow: hidden;
          margin-top: 60px; padding: 40px 20px 50px;
          background: radial-gradient(circle at 50% 35%, #7a2335, #3a0f1a 75%);
          border-radius: 28px; text-align: center; color: #fff;
          box-shadow: 0 14px 40px rgba(0,0,0,.35);
        }
        .cc-title { position: relative; z-index: 3; font-family: 'Playfair Display', serif; font-size: 28px; margin: 0 0 6px; }
        .cc-sub { position: relative; z-index: 3; color: #f0e3cf; font-size: 14px; margin: 0 0 26px; }

        /* ---------- Background ---------- */
        .cc-bg { position: absolute; inset: 0; pointer-events: none; z-index: 0; }
        .cc-beam {
          position: absolute; top: 50%; left: 50%; width: 900px; height: 900px;
          margin: -450px 0 0 -450px; opacity: .5;
          background: conic-gradient(from 0deg, transparent 0 40deg, rgba(245,158,11,.25) 60deg, transparent 90deg 220deg, rgba(243,234,210,.2) 250deg, transparent 280deg);
          animation: cc-beam 18s linear infinite;
        }
        .cc-spark {
          position: absolute; bottom: -10px; left: var(--x);
          width: var(--s); height: var(--s); border-radius: 50%;
          background: #f3ead2; box-shadow: 0 0 10px 2px rgba(245,158,11,.7);
          opacity: 0; animation: cc-rise var(--t) linear infinite; animation-delay: var(--d);
        }

        /* ---------- 3D stage ---------- */
        .cc-stage {
          position: relative; z-index: 2; height: calc(var(--h) + 60px);
          perspective: 1100px; margin-bottom: 10px;
        }
        .cc-tilt {
          position: absolute; left: 50%; top: 20px;
          width: var(--w); height: var(--h); margin-left: calc(var(--w) / -2);
          transform-style: preserve-3d; transform: rotateX(-10deg);
        }
        .cc-ring {
          position: relative; width: 100%; height: 100%;
          transform-style: preserve-3d; animation: cc-spin var(--speed) linear infinite;
        }
        .cc-stage:hover .cc-ring { animation-play-state: paused; }

        .cc-card {
          position: absolute; inset: 0; text-decoration: none; color: #fff;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          gap: 8px; padding: 12px 10px 12px 18px; border-radius: 6px 14px 14px 6px;
          background:
            linear-gradient(135deg, rgba(255,255,255,.22), transparent 45%),
            var(--c);
          border: 1px solid rgba(255,255,255,.25);
          box-shadow: 0 10px 25px rgba(0,0,0,.45);
          transform: rotateY(var(--a)) translateZ(var(--z));
          backface-visibility: hidden;
          transition: transform .4s ease, box-shadow .4s ease;
        }
        .cc-card:hover, .cc-card:focus-visible {
          transform: rotateY(var(--a)) translateZ(calc(var(--z) + 40px)) scale(1.08);
          box-shadow: 0 0 35px var(--c), 0 0 0 3px rgba(243,234,210,.6);
          outline: none;
        }
        .cc-spine {
          position: absolute; left: 0; top: 0; bottom: 0; width: 10px;
          background: linear-gradient(90deg, rgba(0,0,0,.45), rgba(255,255,255,.15));
          border-radius: 6px 0 0 6px;
        }
        .cc-icon { font-size: 40px; transition: transform .4s; }
        .cc-card:hover .cc-icon { transform: scale(1.25) rotate(10deg); }
        .cc-name { font-family: 'Playfair Display', serif; font-weight: 700; font-size: 15px; line-height: 1.2; }
        .cc-go { font-size: 11px; color: #f3ead2; opacity: 0; transform: translateY(6px); transition: all .3s; }
        .cc-card:hover .cc-go { opacity: 1; transform: translateY(0); }

        .cc-floor {
          position: absolute; left: 50%; bottom: 0; width: 420px; max-width: 90%; height: 40px;
          transform: translateX(-50%); border-radius: 50%;
          background: radial-gradient(ellipse, rgba(245,158,11,.45), transparent 70%);
          filter: blur(6px); animation: cc-glow 3s ease-in-out infinite;
        }

        @keyframes cc-spin { to { transform: rotateY(-360deg); } }
        @keyframes cc-beam { to { transform: rotate(360deg); } }
        @keyframes cc-rise {
          0%   { transform: translateY(0); opacity: 0; }
          15%  { opacity: .9; }
          100% { transform: translateY(-460px); opacity: 0; }
        }
        @keyframes cc-glow { 0%,100% { opacity: .6; } 50% { opacity: 1; } }

        @media (max-width: 560px) {
          .cc-section { --w: 100px; --h: 145px; --z: 175px; padding: 30px 12px 40px; }
          .cc-icon { font-size: 30px; }
          .cc-name { font-size: 12px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .cc-ring, .cc-beam, .cc-spark, .cc-floor { animation: none !important; }
        }
      `}</style>
    </section>
  );
}