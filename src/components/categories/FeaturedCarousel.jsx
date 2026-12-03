// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// const featured = [
//   { id: 1, title: "Eloquent JavaScript", author: "Marijn Haverbeke", cat: "Technology", available: true, color: "#4A235A" },
//   { id: 2, title: "A Brief History of Time", author: "Stephen Hawking", cat: "Science", available: true, color: "#12355B" },
//   { id: 3, title: "The Pragmatic Programmer", author: "Andrew Hunt", cat: "Technology", available: true, color: "#6A3D2A" },
//   { id: 4, title: "Discovery of India", author: "Jawaharlal Nehru", cat: "History", available: true, color: "#2F5D62" },
//   { id: 5, title: "Gitanjali", author: "Rabindranath Tagore", cat: "Poetry", available: false, color: "#1B4D3E" },
// ];

// export default function FeaturedCarousel() {
//   const [index, setIndex] = useState(0);
//   const [animate, setAnimate] = useState(true);
//   const [paused, setPaused] = useState(false);

// const total = featured.length;
// const slides = [...featured, featured[0]]; // last me clone

// const next = () => {
//   setAnimate(true);
//   setIndex((i) => i + 1);
// };

// const prev = () => {
//   if (index === 0) {
//     // clone pe jump karo, phir ek step peeche
//     setAnimate(false);
//     setIndex(total);
//     setTimeout(() => {
//       setAnimate(true);
//       setIndex(total - 1);
//     }, 50);
//   } else {
//     setAnimate(true);
//     setIndex((i) => i - 1);
//   }
// };

// const goTo = (i) => {
//   setAnimate(true);
//   setIndex(i);
// };

// // // clone slide aane par bina animation ke 0 pe jump
// // const handleTransitionEnd = () => {
// //   if (index === total) {
// //     setAnimate(false);
// //     setIndex(0);
// //   }
// // };

// //  useEffect(() => {
// //   if (paused) return;
// //   const timer = setTimeout(() => {
// //     if (!document.hidden) next();
// //   }, 3500);
// //   return () => clearTimeout(timer);
// //  }, [paused, index]);
// // Auto-slide: tab hidden ho ya na ho, timer kabhi rukega nahi
//   useEffect(() => {
//     if (paused) return;
//     const timer = setInterval(() => {
//       if (!document.hidden) next();
//     }, 2000);
//     return () => clearInterval(timer);
//   }, [paused]);

//   // Clone slide pe pahunchne ke baad bina animation ke 0 pe jump
//   // (onTransitionEnd pe depend nahi, isliye kabhi atkega nahi)
//   useEffect(() => {
//     if (index === total) {
//       const t = setTimeout(() => {
//         setAnimate(false);
//         setIndex(0);
//       }, 500); // CSS transition time ke barabar
//       return () => clearTimeout(t);
//     }
//   }, [index, total]);

//   const activeDot = index === total ? 0 : index;

//   return (
//     <section className="fc-section">
//       <h2 className="fc-title">⭐ Featured Books</h2>
//       <div
//         className="fc-wrap"
//         onMouseEnter={() => setPaused(true)}
//         onMouseLeave={() => setPaused(false)}
//       >
//         <div
//           className="fc-track"
//           style={{ transform: `translateX(-${index * 100}%)` }}
//         >
//           {featured.map((b) => (
//             <div className="fc-slide" key={b.id}>
//               <div className="fc-cover" style={{ background: b.color }}>
//                 <span>{b.title}</span>
//               </div>

//               <div className="fc-info">
//                 <span className="fc-cat">{b.cat}</span>
//                 <h3>{b.title}</h3>
//                 <p className="fc-author">by {b.author}</p>
//                 <span className={`fc-badge ${b.available ? "ok" : "no"}`}>
//                   {b.available ? "● Available" : "● Issued"}
//                 </span>
//                 <div>
//                   <Link to="/books" className="fc-btn">
//                     Request Book
//                   </Link>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         <button className="fc-arrow left" onClick={prev}>‹</button>
//         <button className="fc-arrow right" onClick={next}>›</button>
//       </div>

//       <div className="fc-dots">
//         {featured.map((_, i) => (
//           <button
//             key={i}
//             className={`fc-dot ${i === index ? "active" : ""}`}
//             onClick={() => setIndex(i)}
//           />
//         ))}
//       </div>

//       <style>{`
//         .fc-section { margin-top: 60px; }
//         .fc-title {
//           font-family: 'Playfair Display', serif;
//           font-size: 28px; font-weight: 700;
//           color: #0f1f3d; margin-bottom: 24px;
//         }
//         .fc-wrap {
//           position: relative; overflow: hidden;
//           background: #fff; border: 1px solid #e8dfc8;
//           border-radius: 20px; box-shadow: 0 6px 20px rgba(15,31,61,.08);
//         }
//         .fc-track { display: flex; transition: transform .6s ease; }
//         .fc-slide {
//           min-width: 100%; display: flex; align-items: center;
//           gap: 40px; padding: 32px 70px; box-sizing: border-box;
//         }
//         .fc-cover {
//           width: 160px; height: 220px; flex-shrink: 0;
//           border-radius: 8px 14px 14px 8px;
//           display: flex; align-items: center; justify-content: center;
//           padding: 16px; text-align: center; color: #fff;
//           font-family: 'Playfair Display', serif; font-weight: 700;
//           box-shadow: 8px 10px 20px rgba(0,0,0,.25);
//           border-left: 6px solid rgba(255,255,255,.25);
//           animation: fc-float 4s ease-in-out infinite;
//         }
//         .fc-info h3 {
//           font-family: 'Playfair Display', serif;
//           font-size: 26px; color: #0f1f3d; margin: 10px 0 4px;
//         }
//         .fc-cat {
//           background: #f3ead2; color: #8a6d1d; font-size: 12px;
//           padding: 4px 12px; border-radius: 999px;
//         }
//         .fc-author { color: #6b7280; margin-bottom: 12px; }
//         .fc-badge { font-size: 13px; font-weight: 600; }
//         .fc-badge.ok { color: #059669; }
//         .fc-badge.no { color: #dc2626; }
//         .fc-btn {
//           display: inline-block; margin-top: 16px;
//           background: #0f1f3d; color: #fff; text-decoration: none;
//           padding: 10px 24px; border-radius: 10px; font-size: 14px;
//           transition: transform .2s, background .2s;
//         }
//         .fc-btn:hover { background: #1c3560; transform: translateY(-2px); }

//         .fc-arrow {
//           position: absolute; top: 50%; transform: translateY(-50%);
//           width: 40px; height: 40px; border-radius: 50%;
//           border: none; background: #0f1f3d; color: #fff;
//           font-size: 22px; cursor: pointer; opacity: .85;
//         }
//         .fc-arrow:hover { opacity: 1; }
//         .fc-arrow.left { left: 14px; }
//         .fc-arrow.right { right: 14px; }

//         .fc-dots { display: flex; justify-content: center; gap: 8px; margin-top: 16px; }
//         .fc-dot {
//           width: 10px; height: 10px; border-radius: 999px; border: none;
//           background: #d6cdb2; cursor: pointer; transition: all .3s;
//         }
//         .fc-dot.active { width: 28px; background: #0f1f3d; }

//         @keyframes fc-float {
//           0%, 100% { transform: translateY(0); }
//           50% { transform: translateY(-8px); }
//         }

//         @media (max-width: 640px) {
//           .fc-slide { flex-direction: column; padding: 28px 20px 36px; gap: 20px; text-align: center; }
//           .fc-cover { width: 130px; height: 180px; }
//           .fc-arrow { display: none; }
//         }
//       `}</style>
//     </section>
//   );
// }

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const featured = [
  { id: 1, title: "Eloquent JavaScript", author: "Marijn Haverbeke", cat: "Technology", available: true, color: "#4A235A" },
  { id: 2, title: "A Brief History of Time", author: "Stephen Hawking", cat: "Science", available: true, color: "#12355B" },
  { id: 3, title: "The Pragmatic Programmer", author: "Andrew Hunt", cat: "Technology", available: true, color: "#6A3D2A" },
  { id: 4, title: "Discovery of India", author: "Jawaharlal Nehru", cat: "History", available: true, color: "#2F5D62" },
  { id: 5, title: "Gitanjali", author: "Rabindranath Tagore", cat: "Poetry", available: false, color: "#1B4D3E" },
];

export default function FeaturedCarousel() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  const total = featured.length;
  const slides = [...featured, featured[0]]; // last me clone

  const next = () => {
    setAnimate(true);
    setIndex((i) => (i >= total ? i : i + 1));
  };

  const prev = () => {
    if (index === 0) {
      setAnimate(false);
      setIndex(total);
      setTimeout(() => {
        setAnimate(true);
        setIndex(total - 1);
      }, 50);
    } else {
      setAnimate(true);
      setIndex((i) => i - 1);
    }
  };

  const goTo = (i) => {
    setAnimate(true);
    setIndex(i);
  };

  // Auto-slide
  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, 2000);
    return () => clearInterval(timer);
  }, [paused]);

  // Clone pe pahunchne ke baad silent jump to 0
  useEffect(() => {
    if (index === total) {
      const t = setTimeout(() => {
        setAnimate(false);
        setIndex(0);
      }, 600); // CSS transition (.6s) ke barabar
      return () => clearTimeout(t);
    }
  }, [index, total]);

  // Jump ke baad animation wapas on
  useEffect(() => {
    if (!animate && index === 0) {
      const id = requestAnimationFrame(() =>
        requestAnimationFrame(() => setAnimate(true))
      );
      return () => cancelAnimationFrame(id);
    }
  }, [animate, index]);

  const activeDot = index === total ? 0 : index;

  return (
    <section className="fc-section">
      <h2 className="fc-title">⭐ Featured Books</h2>

      <div
        className="fc-wrap"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div
          className="fc-track"
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: animate ? "transform .6s ease" : "none",
          }}
        >
          {slides.map((b, i) => (
            <div className="fc-slide" key={i}>
              <div className="fc-cover" style={{ background: b.color }}>
                <span>{b.title}</span>
              </div>

              <div className="fc-info">
                <span className="fc-cat">{b.cat}</span>
                <h3>{b.title}</h3>
                <p className="fc-author">by {b.author}</p>
                <span className={`fc-badge ${b.available ? "ok" : "no"}`}>
                  {b.available ? "● Available" : "● Issued"}
                </span>
                <div>
                  <Link to="/books" className="fc-btn">
                    Request Book
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="fc-arrow left" onClick={prev}>‹</button>
        <button className="fc-arrow right" onClick={next}>›</button>
      </div>

      <div className="fc-dots">
        {featured.map((_, i) => (
          <button
            key={i}
            className={`fc-dot ${i === activeDot ? "active" : ""}`}
            onClick={() => goTo(i)}
          />
        ))}
      </div>

      <style>{`
        .fc-section { margin-top: 60px; }
        .fc-title {
          font-family: 'Playfair Display', serif;
          font-size: 28px; font-weight: 700;
          color: #0f1f3d; margin-bottom: 24px;
        }
        .fc-wrap {
          position: relative; overflow: hidden;
          background: #fff; border: 1px solid #e8dfc8;
          border-radius: 20px; box-shadow: 0 6px 20px rgba(15,31,61,.08);
        }
        .fc-track { display: flex; }
        .fc-slide {
          min-width: 100%; display: flex; align-items: center;
          gap: 40px; padding: 32px 70px; box-sizing: border-box;
        }
        .fc-cover {
          width: 160px; height: 220px; flex-shrink: 0;
          border-radius: 8px 14px 14px 8px;
          display: flex; align-items: center; justify-content: center;
          padding: 16px; text-align: center; color: #fff;
          font-family: 'Playfair Display', serif; font-weight: 700;
          box-shadow: 8px 10px 20px rgba(0,0,0,.25);
          border-left: 6px solid rgba(255,255,255,.25);
        }
        .fc-info h3 {
          font-family: 'Playfair Display', serif;
          font-size: 26px; color: #0f1f3d; margin: 10px 0 4px;
        }
        .fc-cat {
          background: #f3ead2; color: #8a6d1d; font-size: 12px;
          padding: 4px 12px; border-radius: 999px;
        }
        .fc-author { color: #6b7280; margin-bottom: 12px; }
        .fc-badge { font-size: 13px; font-weight: 600; }
        .fc-badge.ok { color: #059669; }
        .fc-badge.no { color: #dc2626; }
        .fc-btn {
          display: inline-block; margin-top: 16px;
          background: #0f1f3d; color: #fff; text-decoration: none;
          padding: 10px 24px; border-radius: 10px; font-size: 14px;
          transition: transform .2s, background .2s;
        }
        .fc-btn:hover { background: #1c3560; transform: translateY(-2px); }

        .fc-arrow {
          position: absolute; top: 50%; transform: translateY(-50%);
          width: 40px; height: 40px; border-radius: 50%;
          border: none; background: #0f1f3d; color: #fff;
          font-size: 22px; cursor: pointer; opacity: .85;
        }
        .fc-arrow:hover { opacity: 1; }
        .fc-arrow.left { left: 14px; }
        .fc-arrow.right { right: 14px; }

        .fc-dots { display: flex; justify-content: center; gap: 8px; margin-top: 16px; }
        .fc-dot {
          width: 10px; height: 10px; border-radius: 999px; border: none;
          background: #d6cdb2; cursor: pointer; transition: all .3s;
        }
        .fc-dot.active { width: 28px; background: #0f1f3d; }

        @media (max-width: 640px) {
          .fc-slide { flex-direction: column; padding: 28px 20px 36px; gap: 20px; text-align: center; }
          .fc-cover { width: 130px; height: 180px; }
          .fc-arrow { display: none; }
        }
      `}</style>
    </section>
  );
}