// import { useEffect, useRef, useState } from "react";
// import "./WhyChooseUs.css";

// const FEATURES = [
//   { icon: "⚡", title: "Instant Issue", text: "Request a book with a single click and skip the queue entirely." },
//   { icon: "🔔", title: "Smart Reminders", text: "Get timely alerts before your due date so you never pay a late fee." },
//   { icon: "📱", title: "24/7 Online Access", text: "Browse the catalogue and reserve books anytime, from any device." },
//   { icon: "🔒", title: "Secure Account", text: "Your data and borrowing records are fully protected." },
//   { icon: "🎯", title: "Personalized Picks", text: "Receive book suggestions tailored to your reading interests." },
//   { icon: "🤝", title: "Helpful Staff", text: "Our librarians are always ready to guide you and answer questions." },
// ];

// const WORDS = ["Read.", "Learn.", "Grow."];

// function useTypewriter(words) {
//   const [text, setText] = useState("");
//   const [w, setW] = useState(0);
//   const [del, setDel] = useState(false);

//   useEffect(() => {
//     const full = words[w];
//     const t = setTimeout(
//       () => {
//         if (!del) {
//           setText(full.slice(0, text.length + 1));
//           if (text.length + 1 === full.length) setTimeout(() => setDel(true), 1100);
//         } else {
//           setText(full.slice(0, text.length - 1));
//           if (text.length - 1 === 0) {
//             setDel(false);
//             setW((w + 1) % words.length);
//           }
//         }
//       },
//       del ? 60 : 110
//     );
//     return () => clearTimeout(t);
//   }, [text, del, w, words]);

//   return text;
// }

// export default function WhyChooseUs() {
//   const ref = useRef(null);
//   const [visible, setVisible] = useState(false);
//   const typed = useTypewriter(WORDS);

//   useEffect(() => {
//     const obs = new IntersectionObserver(
//       ([e]) => {
//         if (e.isIntersecting) {
//           setVisible(true);
//           obs.disconnect();
//         }
//       },
//       { threshold: 0.2 }
//     );
//     if (ref.current) obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, []);

//   const onMove = (e) => {
//     const el = e.currentTarget;
//     const r = el.getBoundingClientRect();
//     const x = e.clientX - r.left;
//     const y = e.clientY - r.top;
//     el.style.setProperty("--mx", `${x}px`);
//     el.style.setProperty("--my", `${y}px`);
//     el.style.setProperty("--ry", `${(x / r.width - 0.5) * 16}deg`);
//     el.style.setProperty("--rx", `${(y / r.height - 0.5) * -16}deg`);
//   };

//   const onLeave = (e) => {
//     const el = e.currentTarget;
//     el.style.setProperty("--rx", "0deg");
//     el.style.setProperty("--ry", "0deg");
//   };

//   return (
//     <section className="wc" ref={ref}>
//       <div className="wc-bg">
//         <div className="wc-aurora a1" />
//         <div className="wc-aurora a2" />
//         {Array.from({ length: 16 }).map((_, i) => (
//           <span
//             key={i}
//             className="wc-dot"
//             style={{
//               left: `${(i * 6.3 + 3) % 100}%`,
//               animationDuration: `${6 + (i % 5) * 2}s`,
//               animationDelay: `${-i * 0.8}s`,
//             }}
//           />
//         ))}
//       </div>

//       <div className="wc-head">
//         <span className="wc-tag">✨ Why E-Library</span>
//         <h2>
//           Why Readers Choose Us: <em>{typed}</em>
//           <i className="wc-cursor" />
//         </h2>
//         <p>The reasons thousands of students trust E-Library every day.</p>
//       </div>

//       <div className="wc-grid">
//         {FEATURES.map((f, i) => (
//           <div
//             key={f.title}
//             className={`wc-card ${visible ? "show" : ""}`}
//             style={{ transitionDelay: `${i * 0.12}s` }}
//             onMouseMove={onMove}
//             onMouseLeave={onLeave}
//           >
//             <div className="wc-inner">
//               <div className="wc-icon">{f.icon}</div>
//               <h3>{f.title}</h3>
//               <p>{f.text}</p>
//               <span className="wc-num">0{i + 1}</span>
//             </div>
//           </div>
//         ))}
//       </div>
//     </section>
//   );
// }

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./WhyChooseUs.css";

gsap.registerPlugin(ScrollTrigger);

const features = [
  { icon: "⚡", title: "Instant Issue", text: "Request a book with a single click and skip the queue entirely." },
  { icon: "🔔", title: "Smart Reminders", text: "Get timely alerts before your due date so you never pay a late fee." },
  { icon: "📱", title: "24/7 Online Access", text: "Browse the catalogue and reserve books anytime, from any device." },
  { icon: "🔒", title: "Secure Account", text: "Your data and borrowing records are fully protected." },
  { icon: "🎯", title: "Personalized Picks", text: "Receive book suggestions tailored to your reading interests." },
  { icon: "🤝", title: "Helpful Staff", text: "Our librarians are always ready to guide you and answer questions." },
];

const words = ["Read.", "Learn.", "Borrow.", "Grow."];

function BookPhoto({ src, label, tilt, side }) {
  const [failed, setFailed] = useState(false);
  return (
    <figure className={`bphoto bphoto-${side}`} data-tilt={tilt}>
      <div className="bphoto-frame">
        {!failed ? (
          <img src={src} alt={label} loading="lazy" onError={() => setFailed(true)} />
        ) : (
          <div className="bphoto-fallback">📖</div>
        )}
        <span className="bphoto-shine" />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

export default function WhyChooseUs() {
  const root = useRef(null);

  useEffect(() => {
    const cleanups = [];

    const ctx = gsap.context(() => {
      /* 1. Heading intro */
      gsap
        .timeline({
          scrollTrigger: { trigger: root.current, start: "top 75%" },
          defaults: { ease: "power3.out" },
        })
        .from(".wc-badge", { y: -30, opacity: 0, duration: 0.6 })
        .from(".t-word", {
          yPercent: 120, rotationX: -80, opacity: 0,
          stagger: 0.1, duration: 0.8, ease: "back.out(1.5)",
        }, "-=0.3")
        .from(".wc-sub", { y: 20, opacity: 0, duration: 0.6 }, "-=0.3");

      /* 2. Left & right book slide in */
      gsap.from(".bphoto-left", {
        x: -200, opacity: 0, rotation: -30, scale: 0.6,
        duration: 1.2, ease: "back.out(1.4)",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });
      gsap.from(".bphoto-right", {
        x: 200, opacity: 0, rotation: 30, scale: 0.6,
        duration: 1.2, ease: "back.out(1.4)",
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      /* 3. Floating loop + hover */
      gsap.utils.toArray(".bphoto").forEach((el, i) => {
        const base = parseFloat(el.dataset.tilt || 0);
        gsap.set(el, { rotation: base });
        gsap.to(el, {
          y: i % 2 ? 16 : -16,
          rotation: base + (i % 2 ? 3 : -3),
          duration: 2.6 + i * 0.4,
          yoyo: true, repeat: -1, ease: "sine.inOut", delay: 1.4,
        });
        const enter = () => gsap.to(el, { scale: 1.07, zIndex: 5, duration: 0.35, ease: "power2.out" });
        const leave = () => gsap.to(el, { scale: 1, zIndex: 1, duration: 0.5, ease: "elastic.out(1,0.5)" });
        el.addEventListener("mouseenter", enter);
        el.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          el.removeEventListener("mouseenter", enter);
          el.removeEventListener("mouseleave", leave);
        });
      });

      /* 4. Cards stagger */
      gsap.from(".wc-card", {
        y: 80, opacity: 0, rotationX: -30, scale: 0.88,
        transformPerspective: 900,
        stagger: 0.12, duration: 0.9, ease: "back.out(1.4)",
        scrollTrigger: { trigger: ".wc-grid", start: "top 88%" },
      });

      /* 5. Word swap */
      const wordEl = root.current.querySelector(".wc-word");
      const order = [...words.slice(1), words[0]];
      const swap = gsap.timeline({ repeat: -1, delay: 2.4 });
      order.forEach((w) => {
        swap
          .to(wordEl, {
            yPercent: -100, opacity: 0, rotationX: 90, duration: 0.4, ease: "power2.in",
            onComplete: () => { wordEl.textContent = w; },
          })
          .fromTo(wordEl,
            { yPercent: 100, opacity: 0, rotationX: -90 },
            { yPercent: 0, opacity: 1, rotationX: 0, duration: 0.55, ease: "back.out(1.7)" })
          .to({}, { duration: 1.6 });
      });

      /* 6. Glow orbs */
      gsap.utils.toArray(".orb").forEach((o, i) => {
        gsap.to(o, {
          x: gsap.utils.random(-60, 60), y: gsap.utils.random(-50, 50),
          duration: 5 + i * 1.5, yoyo: true, repeat: -1, ease: "sine.inOut",
        });
      });

      /* 7. Mouse parallax on side books */
      const sec = root.current;
      const onMove = (e) => {
        const r = sec.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(".side-left", { x: px * 30, y: py * 20, duration: 1, ease: "power2.out" });
        gsap.to(".side-right", { x: px * 30, y: py * 20, duration: 1, ease: "power2.out" });
      };
      sec.addEventListener("mousemove", onMove);
      cleanups.push(() => sec.removeEventListener("mousemove", onMove));

      /* 8. Card 3D tilt + glare */
      gsap.utils.toArray(".wc-card").forEach((card) => {
        const icon = card.querySelector(".wc-icon");
        const line = card.querySelector(".wc-line");

        const move = (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          gsap.to(card, {
            rotationY: (x - 0.5) * 16, rotationX: (0.5 - y) * 16,
            transformPerspective: 800, duration: 0.4, ease: "power2.out",
          });
          card.style.setProperty("--mx", `${x * 100}%`);
          card.style.setProperty("--my", `${y * 100}%`);
        };
        const enter = () => {
          gsap.to(card, { y: -8, scale: 1.03, duration: 0.35 });
          gsap.fromTo(icon, { scale: 0.6, rotation: -25 },
            { scale: 1, rotation: 0, duration: 0.8, ease: "elastic.out(1.2,0.4)" });
          gsap.to(line, { width: "100%", duration: 0.4 });
        };
        const leave = () => {
          gsap.to(card, { rotationX: 0, rotationY: 0, y: 0, scale: 1, duration: 0.6, ease: "elastic.out(1,0.5)" });
          gsap.to(line, { width: "0%", duration: 0.3 });
        };
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseenter", enter);
        card.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseenter", enter);
          card.removeEventListener("mouseleave", leave);
        });
      });
    }, root);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section className="wc-section" ref={root}>
      <span className="orb orb-1" />
      <span className="orb orb-2" />

      <div className="wc-layout">
        {/* LEFT BOOK */}
        <div className="side side-left">
          <BookPhoto src="/books/book1.jpg" label="Fiction" tilt={-7} side="left" />
        </div>

        {/* CENTER CONTENT */}
        <div className="wc-center">
          <span className="wc-badge">📚 Why E-Library</span>

          <h2 className="wc-title">
            {["Why", "Readers", "Choose", "Us:"].map((w) => (
              <span className="t-mask" key={w}>
                <span className="t-word">{w}</span>
              </span>
            ))}
            <span className="t-mask">
              <span className="t-word">
                <span className="wc-word">Read.</span>
              </span>
            </span>
          </h2>

          <p className="wc-sub">The reasons thousands of students trust E-Library every day.</p>

          <div className="wc-grid">
            {features.map((f, i) => (
              <div className="wc-card" key={f.title}>
                <div className="wc-glare" />
                <div className="wc-top">
                  <div className="wc-icon">{f.icon}</div>
                  <span className="wc-num">0{i + 1}</span>
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
                <span className="wc-line" />
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT BOOK */}
        <div className="side side-right">
          <BookPhoto src="/books/book2.jpg" label="Science" tilt={7} side="right" />
        </div>
      </div>
    </section>
  );
}
