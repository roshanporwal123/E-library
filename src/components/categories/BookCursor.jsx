//   import { useEffect, useRef } from "react";
// import "./BookCursor.css";

// export default function BookCursor() {
//   const bookRef = useRef(null);

//   useEffect(() => {
//     let mouseX = window.innerWidth / 2;
//     let mouseY = window.innerHeight / 2;
//     let posX = mouseX;
//     let posY = mouseY;
//     let rafId;

//     const onMove = (e) => {
//       mouseX = e.clientX;
//       mouseY = e.clientY;
//     };

//     const animate = () => {
//       posX += (mouseX - posX) * 0.15;
//       posY += (mouseY - posY) * 0.15;

//       if (bookRef.current) {
//         bookRef.current.style.transform = `translate(${posX + 16}px, ${posY + 16}px)`;
//       }
//       rafId = requestAnimationFrame(animate);
//     };

//     window.addEventListener("mousemove", onMove);
//     rafId = requestAnimationFrame(animate);

//     return () => {
//       window.removeEventListener("mousemove", onMove);
//       cancelAnimationFrame(rafId);
//     };
//   }, []);

//   return (
//     <div ref={bookRef} className="book-cursor">
//       📖
//     </div>
//   );
// }

import { useEffect, useRef } from "react";
import "./BookCursor.css";

export default function BookCursor() {
  const bookRef = useRef(null);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let posX = mouseX;
    let posY = mouseY;
    let rafId;

    const updatePos = (x, y) => {
      mouseX = x;
      mouseY = y;
    };

    const onMouseMove = (e) => updatePos(e.clientX, e.clientY);

    const onTouch = (e) => {
      const t = e.touches[0];
      if (t) updatePos(t.clientX, t.clientY);
    };

    const animate = () => {
      posX += (mouseX - posX) * 0.15;
      posY += (mouseY - posY) * 0.15;

      if (bookRef.current) {
        bookRef.current.style.transform = `translate3d(${posX + 16}px, ${posY + 16}px, 0)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={bookRef} className="book-cursor">
      📖
    </div>
  );
}