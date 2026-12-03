import { useEffect, useRef, useState } from "react";
import "./TopAuthors.css";

const AUTHORS = [
  { name: "A.P.J. Abdul Kalam", book: "Wings of Fire", books: 12, photo: "" },
  { name: "Paulo Coelho", book: "The Alchemist", books: 9, photo: "" },
  { name: "James Clear", book: "Atomic Habits", books: 4, photo: "" },
  { name: "Morgan Housel", book: "The Psychology of Money", books: 3, photo: "" },
  { name: "Chetan Bhagat", book: "Five Point Someone", books: 8, photo: "" },
  { name: "Ruskin Bond", book: "The Blue Umbrella", books: 15, photo: "" },
];

const getInitials = (name) =>
  name
    .replace(/[^a-zA-Z ]/g, " ")
    .split(" ")
    .filter(Boolean)
    .slice(-2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

const TopAuthors = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="authors-section"
      ref={sectionRef}
      aria-labelledby="top-authors-title"
    >
      <div className={`authors-head ${visible ? "show" : ""}`}>
        <h2 id="top-authors-title">Featured Authors</h2>
        <p>Discover the writers most loved by our readers.</p>
      </div>

      <div className="authors-grid">
        {AUTHORS.map((a, i) => (
          <article
            key={a.name}
            className={`author-card ${visible ? "show" : ""}`}
            style={{ "--i": i }}
          >
            <div className="author-avatar-wrap">
              <div className="author-ring"></div>
              <div className="author-avatar">
                {a.photo ? (
                  <img src={a.photo} alt={a.name} />
                ) : (
                  <span aria-hidden="true">{getInitials(a.name)}</span>
                )}
              </div>
            </div>

            <h3>{a.name}</h3>
            <p className="author-book">📖 Popular Title: {a.book}</p>
            <span className="author-count">
              {a.books} {a.books === 1 ? "Title" : "Titles"} Available
            </span>
          </article>
        ))}
      </div>
    </section>
  );
};

export default TopAuthors;