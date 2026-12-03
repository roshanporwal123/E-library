import { useEffect, useRef, useState } from "react";

const stats = [
  { icon: "📚", value: 12500, suffix: "+", label: "Books Available" },
  { icon: "🎓", value: 3200, suffix: "+", label: "Active Students" },
  { icon: "📖", value: 48000, suffix: "+", label: "Books Issued" },
  { icon: "⭐", value: 4.8, suffix: "/5", label: "Reader Rating", decimals: 1 },
];

const genres = [
  "💻 Computer Science", "🚀 Science Fiction", "🏛️ History", "🧠 Philosophy",
  "📐 Mathematics", "🎨 Art", "💼 Business", "🧬 Biology", "📖 Literature", "⚛️ Physics",
];

function StatCard({ icon, value, suffix, label, decimals = 0, delay }) {
  const ref = useRef(null);
  const [num, setNum] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const duration = 1800;
    const start = performance.now();
    let raf;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3); // ease-out
      setNum(value * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [visible, value]);

  const display =
    decimals > 0 ? num.toFixed(decimals) : Math.round(num).toLocaleString("en-IN");

  return (
    <div
      ref={ref}
      className={`lh-card ${visible ? "show" : ""}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div className="lh-icon">{icon}</div>
      <div className="lh-num">
        {display}
        <span>{suffix}</span>
      </div>
      <p className="lh-label">{label}</p>
    </div>
  );
}

export default function LibraryHighlights() {
  return (
    <section className="lh-section">
      <span className="lh-orb lh-orb1" />
      <span className="lh-orb lh-orb2" />

      <div className="lh-head">
        <span className="lh-badge">✨ Our Library</span>
        <h2 className="lh-title">A World of Knowledge, Right Here</h2>
        <p className="lh-sub">
          Thousands of readers trust us to power their learning journey.
        </p>
      </div>

      <div className="lh-grid">
        {stats.map((s, i) => (
          <StatCard key={s.label} {...s} delay={i * 0.12} />
        ))}
      </div>

      <div className="lh-marquee">
        <div className="lh-track">
          {[...genres, ...genres].map((g, i) => (
            <span className="lh-chip" key={i}>{g}</span>
          ))}
        </div>
      </div>

      <style>{`
        .lh-section {
          position: relative; overflow: hidden;
          margin-top: 60px; padding: 48px 32px 36px;
          background: linear-gradient(135deg, #0f1f3d, #1c3560 60%, #26457a);
          border-radius: 28px; color: #fff; text-align: center;
          box-shadow: 0 14px 40px rgba(15,31,61,.25);
        }
        .lh-section::before {
          content: ""; position: absolute; inset: 0; border-radius: 28px;
          padding: 1.5px;
          background: linear-gradient(120deg, transparent 30%, rgba(243,234,210,.8), transparent 70%);
          background-size: 250% 100%;
          -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0);
          -webkit-mask-composite: xor; mask-composite: exclude;
          animation: lh-shimmer 4s linear infinite; pointer-events: none;
        }
        .lh-orb {
          position: absolute; border-radius: 50%; filter: blur(60px);
          opacity: .35; pointer-events: none;
        }
        .lh-orb1 { width: 220px; height: 220px; background: #f59e0b; top: -60px; left: -40px; animation: lh-float 7s ease-in-out infinite; }
        .lh-orb2 { width: 260px; height: 260px; background: #3b82f6; bottom: -80px; right: -50px; animation: lh-float 9s ease-in-out infinite reverse; }

        .lh-head { position: relative; margin-bottom: 36px; }
        .lh-badge {
          display: inline-block; background: rgba(243,234,210,.15); color: #f3ead2;
          padding: 5px 16px; border-radius: 999px; font-size: 12px; font-weight: 700;
          margin-bottom: 14px; border: 1px solid rgba(243,234,210,.3);
        }
        .lh-title { font-family: 'Playfair Display', serif; font-size: 34px; margin: 0 0 8px; }
        .lh-sub { color: #cbd5e1; margin: 0; font-size: 15px; }

        .lh-grid {
          position: relative; display: grid;
          grid-template-columns: repeat(4, 1fr); gap: 18px; margin-bottom: 36px;
        }
        .lh-card {
          background: rgba(255,255,255,.08); backdrop-filter: blur(8px);
          border: 1px solid rgba(255,255,255,.15); border-radius: 20px;
          padding: 26px 12px; opacity: 0; transform: translateY(30px) scale(.95);
          transition: opacity .7s ease, transform .7s ease, background .3s, border-color .3s;
        }
        .lh-card.show { opacity: 1; transform: translateY(0) scale(1); }
        .lh-card.show:hover {
          transform: translateY(-8px) scale(1.03);
          background: rgba(255,255,255,.15); border-color: #f3ead2;
        }
        .lh-icon { font-size: 34px; margin-bottom: 10px; display: inline-block; animation: lh-bounce 2.5s ease-in-out infinite; }
        .lh-num { font-family: 'Playfair Display', serif; font-size: 38px; font-weight: 700; line-height: 1.1; }
        .lh-num span { color: #f59e0b; font-size: 24px; margin-left: 2px; }
        .lh-label { color: #cbd5e1; font-size: 13px; margin: 6px 0 0; }

        .lh-marquee {
          position: relative; overflow: hidden;
          -webkit-mask: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
          mask: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent);
        }
        .lh-track { display: flex; gap: 12px; width: max-content; animation: lh-scroll 30s linear infinite; }
        .lh-marquee:hover .lh-track { animation-play-state: paused; }
        .lh-chip {
          white-space: nowrap; padding: 9px 20px; border-radius: 999px;
          background: rgba(243,234,210,.12); border: 1px solid rgba(243,234,210,.25);
          font-size: 14px; font-weight: 600; color: #f3ead2;
        }

        @keyframes lh-shimmer { to { background-position: -250% 0; } }
        @keyframes lh-float { 0%,100% { transform: translate(0,0); } 50% { transform: translate(30px,25px); } }
        @keyframes lh-bounce { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @keyframes lh-scroll { to { transform: translateX(-50%); } }

        @media (max-width: 800px) {
          .lh-grid { grid-template-columns: repeat(2, 1fr); }
          .lh-title { font-size: 26px; }
          .lh-section { padding: 36px 18px 28px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .lh-section *, .lh-section::before { animation: none !important; transition: none !important; }
          .lh-card { opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}