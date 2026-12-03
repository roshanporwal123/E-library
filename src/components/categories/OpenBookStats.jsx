import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./OpenBookStats.css";

gsap.registerPlugin(ScrollTrigger);

/* Pass real numbers from your backend: stats={[{ icon, value, suffix, label }]} */
const DEFAULT_STATS = [
  { icon: "📚", value: 5000, suffix: "+", label: "Books" },
  { icon: "🎓", value: 1200, suffix: "+", label: "Students" },
  { icon: "🗂️", value: 50, suffix: "+", label: "Categories" },
  { icon: "🔄", value: 300, suffix: "+", label: "Issued This Month" },
];

const BOOK_COLORS = ["#e07a5f", "#f2cc8f", "#81b29a", "#c8553d", "#3d8b8b", "#f4f1de"];

function LeftPage() {
  return (
    <div className="ob-left-inner">
      <span className="ob-mark">📖</span>
      <h3>E-Library in Numbers</h3>
      <p className="ob-quote">“Every book you open is a door to a new world.”</p>
      <span className="ob-sign">— Happy Reading</span>
    </div>
  );
}

export default function OpenBookStats({ stats = DEFAULT_STATS }) {
  const root = useRef(null);
  const timeline = useRef(null);

  /* ---------- Main sequence + background animations ---------- */
  useGSAP(
    () => {
      gsap.from(".ob-head > *", {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });

      /* ----- Background animations (skipped if user prefers reduced motion) ----- */
      const bg = gsap.matchMedia();
      bg.add("(prefers-reduced-motion: no-preference)", () => {
        // Rotating light rays behind the book
        gsap.to(".ob-rays", { rotation: 360, duration: 60, repeat: -1, ease: "none" });
        gsap.to(".ob-rays", {
          opacity: 0.6, duration: 3, yoyo: true, repeat: -1, ease: "sine.inOut",
        });

        // Drifting glow orbs
        gsap.utils.toArray(".ob-orb").forEach((orb, i) => {
          gsap.to(orb, {
            x: gsap.utils.random(-90, 90),
            y: gsap.utils.random(-70, 70),
            scale: gsap.utils.random(0.85, 1.25),
            duration: 6 + i * 1.5,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut",
          });
        });

        // Books rising from the bottom
        gsap.utils.toArray(".ob-rise").forEach((el, i) => {
          gsap
            .timeline({ repeat: -1, delay: -i * 1.4 })
            .fromTo(
              el,
              { y: 0, opacity: 0, rotation: gsap.utils.random(-30, 30) },
              {
                y: -620,
                x: gsap.utils.random(-60, 60),
                opacity: 0.55,
                rotation: gsap.utils.random(-200, 200),
                duration: gsap.utils.random(10, 16),
                ease: "none",
              }
            )
            .to(el, { opacity: 0, duration: 2 }, "-=2");
        });

        // Falling pages
        gsap.utils.toArray(".ob-page-fall").forEach((el, i) => {
          gsap
            .timeline({ repeat: -1, delay: -i * 1.6 })
            .fromTo(
              el,
              { y: -40, opacity: 0, rotation: gsap.utils.random(0, 360) },
              {
                y: 640,
                x: gsap.utils.random(-120, 120),
                rotation: `+=${gsap.utils.random(240, 480)}`,
                rotationY: `+=${gsap.utils.random(180, 540)}`,
                opacity: 0.5,
                duration: gsap.utils.random(9, 14),
                ease: "none",
              }
            )
            .to(el, { opacity: 0, duration: 1.5 }, "-=1.5");
        });

        // Twinkling stars
        gsap.utils.toArray(".ob-star").forEach((el, i) => {
          gsap.fromTo(
            el,
            { opacity: 0.1, scale: 0.5 },
            {
              opacity: 1,
              scale: gsap.utils.random(1, 1.8),
              duration: gsap.utils.random(0.8, 2),
              yoyo: true,
              repeat: -1,
              ease: "sine.inOut",
              delay: i * 0.12,
            }
          );
        });

        // Floating emoji accents
        gsap.to(".ob-float", {
          y: () => gsap.utils.random(-30, 30),
          rotation: () => gsap.utils.random(-20, 20),
          duration: 3.5,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          stagger: { each: 0.5, repeat: -1, yoyo: true },
        });
      });

      /* ----- Automated opening sequence ----- */
      const buildTimeline = (withFlip) => {
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });

        gsap.set(".ob-stat", { opacity: 0, y: 24 });
        gsap.set(".ob-icon", { scale: 0 });
        gsap.set(".ob-num", { textContent: "0" });

        if (withFlip) {
          gsap.set(".ob-book", { xPercent: -25 });
          tl.to(".ob-book", { xPercent: 0, duration: 1.8 }, 0.4)
            .to(".ob-leaf", { rotationY: -180, duration: 1.8 }, 0.4)
            .to(".ob-glow", { opacity: 1, duration: 1.2 }, 1.2)
            .fromTo(".ob-rays", { scale: 0.6 }, { scale: 1.1, duration: 2.4, ease: "power2.out" }, 0.4);
        }

        const statsAt = withFlip ? 1.9 : 0.2;
        tl.to(
          ".ob-stat",
          { opacity: 1, y: 0, stagger: 0.15, duration: 0.7, ease: "back.out(1.6)" },
          statsAt
        ).to(
          ".ob-icon",
          { scale: 1, stagger: 0.15, duration: 0.8, ease: "elastic.out(1, 0.5)" },
          statsAt
        );

        gsap.utils.toArray(".ob-num").forEach((el) => {
          const counter = { value: 0 };
          tl.to(
            counter,
            {
              value: Number(el.dataset.v),
              duration: 2.2,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = Math.round(counter.value).toLocaleString();
              },
            },
            statsAt
          );
        });

        return tl;
      };

      const mm = gsap.matchMedia();
      mm.add("(min-width: 701px)", () => {
        timeline.current = buildTimeline(true);
      });
      mm.add("(max-width: 700px)", () => {
        timeline.current = buildTimeline(false);
      });

      ScrollTrigger.create({
        trigger: ".ob-stage",
        start: "top 70%",
        once: true,
        onEnter: () => timeline.current && timeline.current.play(),
      });
    },
    { scope: root }
  );

  /* ---------- Mouse parallax on background layers ---------- */
  useEffect(() => {
    const sec = root.current;
    if (!sec || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const orbX = gsap.quickTo(".ob-orbs", "x", { duration: 1.2, ease: "power3" });
    const orbY = gsap.quickTo(".ob-orbs", "y", { duration: 1.2, ease: "power3" });
    const raysX = gsap.quickTo(".ob-rays-wrap", "x", { duration: 1.5, ease: "power3" });
    const raysY = gsap.quickTo(".ob-rays-wrap", "y", { duration: 1.5, ease: "power3" });

    const onMove = (e) => {
      const r = sec.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      orbX(px * -50);
      orbY(py * -40);
      raysX(px * 30);
      raysY(py * 24);
    };
    sec.addEventListener("mousemove", onMove);
    return () => sec.removeEventListener("mousemove", onMove);
  }, []);

  const replay = () => timeline.current && timeline.current.restart();

  return (
    <section className="ob-section" ref={root}>
      {/* ---------- Animated background ---------- */}
      <div className="ob-bg" aria-hidden="true">
        <div className="ob-orbs">
          <span className="ob-orb ob-orb-1" />
          <span className="ob-orb ob-orb-2" />
          <span className="ob-orb ob-orb-3" />
        </div>

        <div className="ob-rays-wrap">
          <span className="ob-rays" />
        </div>

        {Array.from({ length: 26 }).map((_, i) => (
          <span
            key={`s${i}`}
            className="ob-star"
            style={{ left: `${(i * 37 + 5) % 98}%`, top: `${(i * 53 + 8) % 92}%` }}
          />
        ))}

        {Array.from({ length: 9 }).map((_, i) => (
          <span
            key={`r${i}`}
            className="ob-rise"
            style={{
              left: `${(i * 11 + 4) % 94}%`,
              background: BOOK_COLORS[i % BOOK_COLORS.length],
            }}
          />
        ))}

        {Array.from({ length: 8 }).map((_, i) => (
          <span key={`p${i}`} className="ob-page-fall" style={{ left: `${(i * 13 + 7) % 94}%` }} />
        ))}

        <span className="ob-float" style={{ left: "6%", top: "18%" }}>📖</span>
        <span className="ob-float" style={{ right: "7%", top: "24%" }}>✨</span>
        <span className="ob-float" style={{ left: "9%", bottom: "14%" }}>🔖</span>
        <span className="ob-float" style={{ right: "8%", bottom: "18%" }}>📚</span>
      </div>

      {/* ---------- Content ---------- */}
      <div className="ob-head">
        <span className="ob-tag">📊 Our Library</span>
        <h2>Open the Book, See the Numbers</h2>
        <p>A quick look at how our library serves students every day.</p>
      </div>

      <div className="ob-stage">
        <div className="ob-book">
          <span className="ob-glow" />

          <div className="ob-page ob-right">
            <h4>Library Highlights</h4>
            <div className="ob-stats">
              {stats.map((s) => (
                <div className="ob-stat" key={s.label}>
                  <span className="ob-icon">{s.icon}</span>
                  <div>
                    <div className="ob-val">
                      <span className="ob-num" data-v={s.value}>0</span>
                      {s.suffix}
                    </div>
                    <div className="ob-label">{s.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="ob-leaf">
            <div className="ob-face ob-front">
              <span className="ob-cover-ico">📖</span>
              <strong>E-Library</strong>
              <em>Open me</em>
            </div>
            <div className="ob-face ob-back">
              <LeftPage />
            </div>
          </div>

          <div className="ob-spine" />

          <div className="ob-page ob-left-mobile">
            <LeftPage />
          </div>
        </div>
      </div>

      <button className="ob-replay" onClick={replay} type="button">
        ↻ Replay
      </button>
    </section>
  );
}