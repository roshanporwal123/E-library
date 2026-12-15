import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";

import studentImg from "../../assets/illustrations/student.svg";
import librarianImg from "../../assets/illustrations/librarian.svg";
import bookImg from "../../assets/illustrations/book.svg";
import onlineBookImg from "../../assets/illustrations/online.svg";

const students = [
  { name: "Aman", img: studentImg },
  { name: "Priya", img: librarianImg },
  { name: "Rahul", img: bookImg },
  { name: "Sneha", img: onlineBookImg },
];

export default function LibraryCounterAnimation() {
  const box = useRef(null);
  const [status, setStatus] = useState("Library khul gayi 📚");
  const [count, setCount] = useState(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const w = box.current.offsetWidth;
      const stopX = w * 0.38;
      const counterX = w * 0.6;

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 0.8,
        onRepeat: () => setCount(0),
      });

      students.forEach((st, i) => {
        const s = `.stu-${i}`;

        tl.set(s, { x: -100, y: 0, opacity: 1 })
          .set(`${s} .carry`, { opacity: 0, scale: 0 })

          // student line se aata hai
          .to(s, { x: stopX, duration: 1.2, ease: "power2.out" })

          // registration
          .call(() => setStatus(`${st.name} registration kar rahe hain ✍️`))
          .to(s, { y: -8, duration: 0.15, repeat: 5, yoyo: true })
          .call(() => setStatus("Registration complete ✅"))

          // librarian se book student tak
          .set(".fly", { x: counterX, y: 0, opacity: 1, scale: 1 })
          .to(".fly", {
            x: stopX + 40,
            y: 12,
            duration: 0.7,
            ease: "power2.inOut",
          })
          .set(".fly", { opacity: 0 })

          // student ke haath me book
          .to(`${s} .carry`, {
            opacity: 1,
            scale: 1,
            duration: 0.3,
            ease: "back.out(3)",
          })
          .call(() => {
            setStatus("Book issued 📖");
            setCount((c) => c + 1);
          })

          // book leke nikal jata hai
          .to(s, { x: w + 100, duration: 1.2, ease: "power2.in", delay: 0.5 });
      });
    }, box);

    return () => ctx.revert();
  }, []);

  return (
    <section className="py-16 px-4 bg-[#f5ecd9]">
      <h2 className="text-center text-2xl md:text-3xl font-bold text-[#0B1F3A] mb-8">
       How our Library Works ?
      </h2>

      <div
        ref={box}
        className="relative h-64 md:h-72 max-w-4xl mx-auto overflow-hidden rounded-2xl
          bg-[#fffaf0] border-2 border-[#0B1F3A]/20 shadow-lg"
      >
        {/* status bubble */}
        <div
          className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#0B1F3A]
          text-[#f5ecd9] text-xs md:text-sm px-4 py-2 rounded-full z-10 whitespace-nowrap"
        >
          {status}
        </div>

        {/* counter desk + librarian */}
        <div
          className="absolute bottom-0 right-[18%] w-32 md:w-44 h-16 md:h-20
          bg-[#0B1F3A] rounded-t-xl z-10"
        >
          <img
            src={librarianImg}
            alt="Librarian"
            className="absolute bottom-full left-1/2 -translate-x-1/2 w-16 md:w-24"
          />
        </div>

        {/* flying book */}
        <img
          src={bookImg}
          alt=""
          className="fly absolute bottom-16 left-0 w-7 md:w-9 opacity-0 z-20"
        />

        {/* students */}
        {students.map((st, i) => (
          <div
            key={i}
            className={`stu-${i} absolute bottom-2 left-0 opacity-0 text-center z-0`}
          >
            <img
              src={bookImg}
              alt=""
              className="carry absolute top-1/3 -right-3 w-6 md:w-7"
            />
            <img src={st.img} alt={st.name} className="w-14 md:w-20 mx-auto" />
            <div className="text-[10px] md:text-xs text-[#0B1F3A] font-semibold">
              {st.name}
            </div>
          </div>
        ))}

        {/* books issued counter */}
        <div className="absolute bottom-3 left-4 text-xs md:text-sm font-semibold text-[#0B1F3A]">
          Books Issued: {count}
        </div>
      </div>
    </section>
  );
}