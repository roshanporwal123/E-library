import { useEffect, useRef, useState } from "react";
import "./TopReaders.css";

const DATA = {
  month: [
    { name: "Aarav Sharma", books: 14, dept: "B.Tech CSE" },
    { name: "Priya Verma", books: 12, dept: "BBA" },
    { name: "Rohan Gupta", books: 11, dept: "B.Sc" },
    { name: "Neha Singh", books: 9, dept: "B.Com" },
    { name: "Kunal Mehta", books: 8, dept: "BCA" },
    { name: "Ananya Joshi", books: 6, dept: "BA" },
  ],
  all: [
    { name: "Priya Verma", books: 96, dept: "BBA" },
    { name: "Aarav Sharma", books: 88, dept: "B.Tech CSE" },
    { name: "Neha Singh", books: 74, dept: "B.Com" },
    { name: "Rohan Gupta", books: 61, dept: "B.Sc" },
    { name: "Ananya Joshi", books: 52, dept: "BA" },
    { name: "Kunal Mehta", books: 47, dept: "BCA" },
  ],
};

const initials = (n) =>
  n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

export default function TopReaders() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const [tab, setTab] = useState("month");

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const list = DATA[tab];
  const [first, second, third] = list;
  const rest = list.slice(3);
  const max = first.books;

  // podium order: 2nd, 1st, 3rd
  const podium = [
    { p: second, rank: 2, cls: "r2" },
    { p: first, rank: 1, cls: "r1" },
    { p: third, rank: 3, cls: "r3" },
  ];

  return (
    <section className="tr" ref={ref}>
      <div className="tr-bg">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className="tr-spark"
            style={{
              left: `${(i * 5.7 + 4) % 100}%`,
              animationDuration: `${5 + (i % 5) * 2}s`,
              animationDelay: `${-i * 0.9}s`,
            }}
          />
        ))}
      </div>

      <div className="tr-head">
        <h2>🏆 Top Readers</h2>
        <p>Jinhone sabse zyada books padhi, unko salaam!</p>

        <div className="tr-tabs">
          <button
            className={tab === "month" ? "on" : ""}
            onClick={() => setTab("month")}
          >
            Is Mahine
          </button>
          <button
            className={tab === "all" ? "on" : ""}
            onClick={() => setTab("all")}
          >
            All Time
          </button>
        </div>
      </div>

      {/* PODIUM */}
      <div className="tr-podium" key={tab}>
        {podium.map(({ p, rank, cls }, i) => (
          <div
            key={p.name}
            className={`tr-pod ${cls} ${visible ? "show" : ""}`}
            style={{ transitionDelay: `${0.2 + i * 0.25}s` }}
          >
            {rank === 1 && <span className="tr-crown">👑</span>}
            <div className="tr-avatar">{initials(p.name)}</div>
            <strong>{p.name}</strong>
            <small>{p.dept}</small>
            <div className="tr-block">
              <span className="tr-rank">{rank}</span>
              <b>{p.books}</b>
              <em>books</em>
            </div>
          </div>
        ))}
      </div>

      {/* REST OF LIST */}
      <div className="tr-list">
        {rest.map((p, i) => (
          <div
            key={p.name}
            className={`tr-row ${visible ? "show" : ""}`}
            style={{ transitionDelay: `${0.9 + i * 0.15}s` }}
          >
            <span className="tr-pos">#{i + 4}</span>
            <div className="tr-mini">{initials(p.name)}</div>
            <div className="tr-info">
              <div className="tr-line">
                <strong>{p.name}</strong>
                <span>{p.books} books</span>
              </div>
              <div className="tr-bar">
                <div
                  className="tr-fill"
                  style={{ width: visible ? `${(p.books / max) * 100}%` : "0%" }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}