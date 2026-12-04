// const facilities = ["High-speed Wi-Fi", "Digital Catalogue", "Photocopy & Printing", "Group Study Rooms", "Drinking Water", "Air Conditioned Hall"];
// const rules = [
//   "Library mein shanti banaye rakhein.",
//   "Book maximum 14 din ke liye issue hogi.",
//   "Late return par fine lagega.",
//   "Books ko kharab ya marked na karein.",
//   "ID card hamesha saath rakhein.",
// ];

// export default function About() {
//   return (
//     <div>
//       <section className="bg-navy-900 py-20 text-center text-white">
//         <h1 className="text-4xl font-bold md:text-5xl">About Our Library</h1>
//         <p className="mx-auto mt-4 max-w-2xl px-4 text-navy-100">Ek shaant, modern aur digital library jahan har student ko knowledge tak aasaan pahunch milti hai.</p>
//       </section>

//       <div className="container-x space-y-14 py-14">
//         <div className="grid gap-6 md:grid-cols-2">
//           <div className="card p-8"><h2 className="text-2xl font-bold">🎯 Our Vision</h2><p className="mt-3 text-navy-700">Har student ke liye ek aisi library banana jo seekhne ka shauk jagaye aur technology se jude.</p></div>
//           <div className="card p-8"><h2 className="text-2xl font-bold">🚀 Our Mission</h2><p className="mt-3 text-navy-700">Quality books, digital services aur comfortable reading environment provide karna.</p></div>
//         </div>

//         <div>
//           <h2 className="mb-5 text-3xl font-bold">Facilities</h2>
//           <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
//             {facilities.map((f) => <div key={f} className="card p-5 font-medium">✅ {f}</div>)}
//           </div>
//         </div>

//         <div className="grid gap-6 md:grid-cols-2">
//           <div className="card p-8">
//             <h2 className="text-2xl font-bold">📖 Reading Room</h2>
//             <p className="mt-3 text-navy-700">100+ seats wala reading room, natural light aur comfortable furniture ke saath. Exam time mein extended hours available.</p>
//           </div>
//           <div className="card p-8">
//             <h2 className="text-2xl font-bold">🕘 Opening Hours</h2>
//             <ul className="mt-3 space-y-1 text-navy-700">
//               <li>Monday – Saturday: 9:00 AM – 7:00 PM</li>
//               <li>Sunday: Closed</li>
//             </ul>
//           </div>
//         </div>

//         <div className="card p-8">
//           <h2 className="text-2xl font-bold">📜 Library Rules</h2>
//           <ul className="mt-4 list-inside list-disc space-y-2 text-navy-700">
//             {rules.map((r) => <li key={r}>{r}</li>)}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// }

import MembershipPlans from "../components/categories/MembershipPlans";
import ContactMap from "../components/categories/ContactMap";
import Footer from "../components/Footer";
import { useEffect, useMemo, useState } from "react";

const facilities = [
  "High-Speed Wi-Fi",
  "Digital Catalogue",
  "Photocopying & Printing",
  "Group Study Rooms",
  "Drinking Water",
  "Air-Conditioned Hall",
];

const rules = [
  "Please maintain silence inside the library.",
  "Books may be issued for a maximum of 14 days.",
  "A fine will be charged for late returns.",
  "Do not damage, mark, or write on the books.",
  "Always carry your ID card.",
];

export default function About() {
    const [menuOpen, setMenuOpen] = useState(false);
  
  return (
    <>
     <div style={{ flex: 1 }}>
      {/* NAVBAR */}
      <header className="navbar">
        <a href="/" className="logo">📚 E-Library</a>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>☰</button>
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="/">Home</a>
          <a href="/books" className="active-link">Books</a>
          <a href="/categories">Categories</a>
          <a href="/about">About Us</a>
          <a href="/login" className="nav-login">Login</a>
          <a href="/register" className="nav-register">Register</a>
        </nav>
      </header>

        {/* Hero */}
        <section
          className="relative py-20 text-center text-white"
          style={{
            backgroundImage:
              "linear-gradient(rgba(10,26,58,0.6), rgba(10,26,58,0.6)), url('/books/library-bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <h1 className="text-4xl font-bold md:text-5xl">About Our Library</h1>
          <p className="mx-auto mt-4 max-w-2xl px-4 text-navy-100">
            A quiet, modern, and digital library where every student enjoys easy
            access to knowledge.
          </p>
        </section>

        <div className="container-x space-y-14 py-14">
          {/* Vision & Mission */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-8">
              <h2 className="text-2xl font-bold">🎯 Our Vision</h2>
              <p className="mt-3 text-navy-700">
                To create a library that inspires a love of learning in every
                student and connects them with modern technology.
              </p>
            </div>
            <div className="card p-8">
              <h2 className="text-2xl font-bold">🚀 Our Mission</h2>
              <p className="mt-3 text-navy-700">
                To provide quality books, digital services, and a comfortable
                reading environment for all.
              </p>
            </div>
          </div>

          {/* Facilities */}
          <div>
            <h2 className="mb-5 text-3xl font-bold">Facilities</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {facilities.map((facility) => (
                <div key={facility} className="card p-5 font-medium">
                  ✅ {facility}
                </div>
              ))}
            </div>
          </div>

          <MembershipPlans />

          {/* Reading Room & Hours */}
          <div className="grid gap-6 md:grid-cols-2">
            <div className="card p-8">
              <h2 className="text-2xl font-bold">📖 Reading Room</h2>
              <p className="mt-3 text-navy-700">
                A spacious reading room with 100+ seats, natural light, and
                comfortable furniture. Extended hours are available during exam
                season.
              </p>
            </div>
            <div className="card p-8">
              <h2 className="text-2xl font-bold">🕘 Opening Hours</h2>
              <ul className="mt-3 space-y-1 text-navy-700">
                <li>Monday – Saturday: 9:00 AM – 7:00 PM</li>
                <li>Sunday: Closed</li>
              </ul>
            </div>
          </div>

          <ContactMap />

          {/* Rules */}
          <div className="card p-8">
            <h2 className="text-2xl font-bold">📜 Library Rules</h2>
            <ul className="mt-4 list-inside list-disc space-y-2 text-navy-700">
              {rules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}