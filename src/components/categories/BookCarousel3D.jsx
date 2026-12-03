import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./BookCarousel3D.css";

gsap.registerPlugin(ScrollTrigger);

/* img optional hai (e.g. "/books/b1.jpg"). Na ho to color cover dikhega. */
const BOOKS = [
  { title: "Atomic Habits", author: "James Clear", color: "#1f3a6e" },
  { title: "Sapiens", author: "Yuval Noah Harari", color: "#a23b3b" },
  { title: "Clean Code", author: "Robert C. Martin", color: "#7a2e5b" },
  { title: "Psychology of Money", author: "Morgan Housel", color: "#a8742b" },
  { title: "Eloquent JavaScript", author: "Marijn Haverbeke", color: "#5b3a8c" },
  { title: "Dune", author: "Frank Herbert", color: "#c8553d" },
  { title: "Pride and Prejudice", author: "Jane Austen", color: "#2d6a5f" },
  { title: "A Brief History of Time", author: "Stephen Hawking", color: "#3d5a80" },
];

export default function BookCarousel3D({ books = BOOKS }) {
  const root = useRef(null);
  const scene = useRef(null);
  const tilt = useRef(null);
  const ring = useRef(null);
  const api = useRef({ goTo: () => {} });
  const [active, setActive] = useState(0);

  const N = books.length;

  useEffect(() => {
    const step = 360 / N;
    const base = { v: 0 };      // drag / click se rotation
    const scrollRot = { v: 0 }; // scroll se rotation
    let activeIdx = 0;
    const cleanups = [];

    const ctx = gsap.context(() => {
      const panels = gsap.utils.toArray(".c3-panel");
      const w = panels[0].offsetWidth;
      const radius = Math.round(w / 2 / Math.tan(Math.PI / N)) + 24;

      // panels ko ring me lagao
      panels.forEach((p, i) =>
        gsap.set(p, { rotationY: i * step, transformOrigin: `50% 50% ${-radius}px` })
      );
      gsap.set(ring.current, { transformOrigin: `50% 50% ${-radius}px` });

      const rotTo = gsap.quickTo(ring.current, "rotationY", { duration: 1, ease: "power3.out" });

      const apply = () => {
        const total = base.v + scrollRot.v;
        rotTo(total);
        const idx = ((Math.round(-total / step) % N) + N) % N;
        if (idx !== activeIdx) {
          activeIdx = idx;
          setActive(idx);
        }
      };

      const goTo = (i) => {
        const total = base.v + scrollRot.v;
        let delta = (-i * step - total) % 360;
        if (delta > 180) delta -= 360;
        if (delta < -180) delta += 360;
        base.v += delta;
        apply();
      };
      api.current.goTo = goTo;

      const snap = () => {
        const total = base.v + scrollRot.v;
        base.v += Math.round(total / step) * step - total;
        apply();
      };

      /* ---------- intro ---------- */
      gsap.from(".c3-head > *", {
        y: 40, opacity: 0, stagger: 0.12, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: root.current, start: "top 75%" },
      });
      gsap.from(ring.current, {
        scale: 0.5, opacity: 0, duration: 1.3, ease: "back.out(1.4)",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.to(ring.current, { y: -10, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut" });

      /* ---------- dust particles ---------- */
      gsap.utils.toArray(".c3-dust").forEach((d, i) => {
        gsap.to(d, {
          y: gsap.utils.random(-60, -140),
          x: gsap.utils.random(-30, 30),
          opacity: gsap.utils.random(0.3, 0.9),
          duration: gsap.utils.random(3, 6),
          yoyo: true, repeat: -1, ease: "sine.inOut", delay: i * 0.2,
        });
      });

      /* ---------- scroll rotate ---------- */
      ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          scrollRot.v = self.progress * -160;
          apply();
        },
      });

      /* ---------- mouse tilt ---------- */
      const tiltX = gsap.quickTo(tilt.current, "rotationX", { duration: 0.8, ease: "power3" });
      const tiltY = gsap.quickTo(tilt.current, "rotationY", { duration: 0.8, ease: "power3" });
      const onMove = (e) => {
        const r = scene.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        tiltX(-py * 14);
        tiltY(px * 12);
      };
      const onLeave = () => { tiltX(0); tiltY(0); };
      scene.current.addEventListener("pointermove", onMove);
      scene.current.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        scene.current?.removeEventListener("pointermove", onMove);
        scene.current?.removeEventListener("pointerleave", onLeave);
      });

      /* ---------- drag + click ---------- */
      let down = false, startX = 0, lastX = 0, moved = 0, clickedPanel = null;
      const onDown = (e) => {
        down = true;
        startX = lastX = e.clientX;
        moved = 0;
        clickedPanel = e.target.closest(".c3-panel");
        scene.current.classList.add("is-drag");
      };
      const onDrag = (e) => {
        if (!down) return;
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        moved = Math.abs(e.clientX - startX);
        base.v += dx * 0.4;
        apply();
      };
      const onUp = () => {
        if (!down) return;
        down = false;
        scene.current.classList.remove("is-drag");
        if (moved < 6 && clickedPanel) goTo(Number(clickedPanel.dataset.i));
        else snap();
      };
      scene.current.addEventListener("pointerdown", onDown);
      window.addEventListener("pointermove", onDrag);
      window.addEventListener("pointerup", onUp);
      cleanups.push(() => {
        scene.current?.removeEventListener("pointerdown", onDown);
        window.removeEventListener("pointermove", onDrag);
        window.removeEventListener("pointerup", onUp);
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, [N]);

  const cur = books[active];

  return (
    <section className="c3-section" ref={root}>
      {Array.from({ length: 14 }).map((_, i) => (
        <span
          key={i}
          className="c3-dust"
          style={{ left: `${(i * 29 + 7) % 96}%`, top: `${(i * 41 + 15) % 85}%` }}
        />
      ))}

      <div className="c3-head">
        <span className="c3-tag">📚 Explore Collection</span>
        <h2>Browse Our Shelf in 3D</h2>
        <p>Drag karo, scroll karo ya kisi book pe click karo.</p>
      </div>

      <div className="c3-scene" ref={scene}>
        <div className="c3-tilt" ref={tilt}>
          <div className="c3-ring" ref={ring}>
            {books.map((b, i) => (
              <div
                key={b.title}
                data-i={i}
                className={`c3-panel ${i === active ? "is-active" : ""}`}
              >
                {b.img ? (
                  <img src={b.img} alt={b.title} draggable={false} />
                ) : (
                  <div className="c3-cover" style={{ background: b.color }}>
                    <span className="c3-spine" />
                    <strong>{b.title}</strong>
                    <em>{b.author}</em>
                  </div>
                )}
                <span className="c3-shine" />
              </div>
            ))}
          </div>
        </div>
        <div className="c3-floor" />
      </div>

      <div className="c3-info">
        <button className="c3-nav" onClick={() => api.current.goTo(active - 1)} aria-label="Previous">
          ‹
        </button>
        <div className="c3-meta" key={active}>
          <span className="c3-idx">
            {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </span>
          <h3>{cur.title}</h3>
          <p>by {cur.author}</p>
        </div>
        <button className="c3-nav" onClick={() => api.current.goTo(active + 1)} aria-label="Next">
          ›
        </button>
      </div>

      <div className="c3-hint">CLICK, MOUSE MOVE, SCROLL</div>
    </section>
  );
}