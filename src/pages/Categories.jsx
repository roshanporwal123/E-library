// import { useEffect, useMemo, useState } from "react";
// import { Link } from "react-router-dom";
// import FeaturedCarousel from "../components/categories/FeaturedCarousel";
// import CategoryOrbit from "../components/categories/CategoryOrbit";
// import MoodPicker from "../components/categories/MoodPicker";
// import ReadingProgressCategories from "../components/categories/ReadingProgressCategories";
// import Footer from "../components/Footer";


// // import CategoryCarousel3D from "../components/categories/CategoryCarousel3D";

// const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// // Fallback data displayed when the API request fails or returns nothing
// const FALLBACK = [
//   { name: "Computer Science", icon: "💻", count: 0 },
//   { name: "Mathematics", icon: "📐", count: 0 },
//   { name: "Physics", icon: "⚛️", count: 0 },
//   { name: "Chemistry", icon: "🧪", count: 0 },
//   { name: "Literature", icon: "📖", count: 0 },
//   { name: "History", icon: "🏛️", count: 0 },
//   { name: "Business", icon: "💼", count: 0 },
//   { name: "Science Fiction", icon: "🚀", count: 0 },
// ];

// const ICONS = {
//   "computer science": "💻",
//   mathematics: "📐",
//   physics: "⚛️",
//   chemistry: "🧪",
//   literature: "📖",
//   history: "🏛️",
//   business: "💼",
//   "science fiction": "🚀",
//   biology: "🧬",
//   fiction: "📚",
//   philosophy: "🧠",
//   art: "🎨",
// };

// const getIcon = (name = "") => ICONS[name.toLowerCase()] || "📘";

// export default function Categories() {
//   const [categories, setCategories] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [query, setQuery] = useState("");

//   useEffect(() => {
//     const load = async () => {
//       try {
//         const res = await fetch(`${API}/meta/categories`);
//         if (!res.ok) throw new Error("Failed to fetch categories");
//         const data = await res.json();

//         // Calculate the number of books in each category
//         const counts = {};
//         try {
//           const bRes = await fetch(`${API}/books?limit=1000`);
//           const bData = await bRes.json();
//           const all = Array.isArray(bData)
//             ? bData
//             : bData.books || bData.data || [];

//           all.forEach((b) => {
//             const catName =
//               typeof b.category === "object" ? b.category?.name : b.category;
//             const key = (catName || "").toLowerCase();
//             counts[key] = (counts[key] || 0) + 1;
//           });
//         } catch (e) {
//           // If book counts are unavailable, counts default to 0
//         }

//         // The API may return an array of strings or an array of objects
//         const list = (Array.isArray(data) ? data : data.categories || []).map(
//           (c) => {
//             const name = typeof c === "string" ? c : c.name || c._id;
//             return {
//               name,
//               icon: (typeof c === "object" && c.icon) || getIcon(name),
//               count: counts[name.toLowerCase()] ?? 0,
//             };
//           }
//         );

//         setCategories(
//           list.length
//             ? list
//             : FALLBACK.map((f) => ({
//                 ...f,
//                 count: counts[f.name.toLowerCase()] || 0,
//               }))
//         );
//       } catch (err) {
//         setCategories(FALLBACK);
//       } finally {
//         setLoading(false);
//       }
//     };
//     load();
//   }, []);

//   const filtered = useMemo(
//     () =>
//       categories.filter((c) =>
//         c.name.toLowerCase().includes(query.trim().toLowerCase())
//       ),
//     [categories, query]
//   );

//   return (
//     <section className="min-h-screen bg-[#f5efe3] px-4 py-12">
//       <div className="mx-auto max-w-6xl">
//         {/* Header */}
//         <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
//           <div>
//             <h1 className="font-serif text-4xl font-bold text-[#1b2a4e]">
//               Categories
//             </h1>
//             <p className="mt-1 text-slate-500">
//               Browse books by your favorite subject
//             </p>
//           </div>

//           <input
//             type="text"
//             value={query}
//             onChange={(e) => setQuery(e.target.value)}
//             placeholder="Search categories..."
//             className="w-full rounded-lg border border-[#d9ccb0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#1b2a4e] md:w-72"
//           />
//         </div>

//         {/* Loading skeleton */}
//         {loading && (
//           <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
//             {Array.from({ length: 8 }).map((_, i) => (
//               <div
//                 key={i}
//                 className="h-36 animate-pulse rounded-2xl bg-[#e8dfca]"
//               />
//             ))}
//           </div>
//         )}

//         {/* Category grid */}
//         {!loading && filtered.length > 0 && (
//           <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
//             {filtered.map((cat) => (
//               <Link
//                 key={cat.name}
//                 to={`/categories/${cat.name.toLowerCase().replace(/\s+/g, "-")}`}
//                 className="group rounded-2xl border border-[#e3d7bd] bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#1b2a4e] hover:bg-[#1b2a4e] hover:shadow-lg"
//               >
//                 <div className="mb-3 text-4xl">{cat.icon}</div>
//                 <h3 className="font-serif text-lg font-semibold text-[#1b2a4e] group-hover:text-white">
//                   {cat.name}
//                 </h3>
//                 <p className="mt-1 text-sm text-slate-500 group-hover:text-[#e8dfca]">
//                   {cat.count} {cat.count === 1 ? "book" : "books"}
//                 </p>
//               </Link>
//             ))}
//           </div>
//         )}

//         {/* Empty state */}
//         {!loading && filtered.length === 0 && (
//           <p className="py-16 text-center text-slate-500">
//             No categories found for "{query}".
//           </p>
//         )}

//         <FeaturedCarousel />
//         <CategoryOrbit />
//         <MoodPicker /> 
//         <ReadingProgressCategories /> 

//          <div style={{ height: "60px" }} />
//          <Footer />
//         </div>     
//     </section>
//   );
// }
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import FeaturedCarousel from "../components/categories/FeaturedCarousel";
import CategoryOrbit from "../components/categories/CategoryOrbit";
import MoodPicker from "../components/categories/MoodPicker";
import ReadingProgressCategories from "../components/categories/ReadingProgressCategories";
import CategoryExplorer from "../components/categories/CategoryExplorer";
import Footer from "../components/Footer";

// import CategoryCarousel3D from "../components/categories/CategoryCarousel3D";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Fallback data displayed when the API request fails or returns nothing
const FALLBACK = [
  { name: "Computer Science", icon: "💻", count: 0 },
  { name: "Mathematics", icon: "📐", count: 0 },
  { name: "Physics", icon: "⚛️", count: 0 },
  { name: "Chemistry", icon: "🧪", count: 0 },
  { name: "Literature", icon: "📖", count: 0 },
  { name: "History", icon: "🏛️", count: 0 },
  { name: "Business", icon: "💼", count: 0 },
  { name: "Science Fiction", icon: "🚀", count: 0 },
];

const ICONS = {
  "computer science": "💻",
  mathematics: "📐",
  physics: "⚛️",
  chemistry: "🧪",
  literature: "📖",
  history: "🏛️",
  business: "💼",
  "science fiction": "🚀",
  biology: "🧬",
  fiction: "📚",
  philosophy: "🧠",
  art: "🎨",
};

const getIcon = (name = "") => ICONS[name.toLowerCase()] || "📘";

export default function Categories() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${API}/meta/categories`);
        if (!res.ok) throw new Error("Failed to fetch categories");
        const data = await res.json();

        // Calculate the number of books in each category
        const counts = {};
        try {
          const bRes = await fetch(`${API}/books?limit=1000`);
          const bData = await bRes.json();
          const all = Array.isArray(bData)
            ? bData
            : bData.books || bData.data || [];

          all.forEach((b) => {
            const catName =
              typeof b.category === "object" ? b.category?.name : b.category;
            const key = (catName || "").toLowerCase();
            counts[key] = (counts[key] || 0) + 1;
          });
        } catch (e) {
          // If book counts are unavailable, counts default to 0
        }

        // The API may return an array of strings or an array of objects
        const list = (Array.isArray(data) ? data : data.categories || []).map(
          (c) => {
            const name = typeof c === "string" ? c : c.name || c._id;
            return {
              name,
              icon: (typeof c === "object" && c.icon) || getIcon(name),
              count: counts[name.toLowerCase()] ?? 0,
            };
          }
        );

        setCategories(
          list.length
            ? list
            : FALLBACK.map((f) => ({
                ...f,
                count: counts[f.name.toLowerCase()] || 0,
              }))
        );
      } catch (err) {
        setCategories(FALLBACK);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = useMemo(
    () =>
      categories.filter((c) =>
        c.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [categories, query]
  );

  return (
    <>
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

      <section className="bg-[#f5efe3] px-4 pt-12 pb-0">
        <div className="mx-auto max-w-6xl pb-16">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-serif text-4xl font-bold text-[#1b2a4e]">
                Categories
              </h1>
              <p className="mt-1 text-slate-500">
                Browse books by your favorite subject
              </p>
            </div>

            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search categories..."
              className="w-full rounded-lg border border-[#d9ccb0] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#1b2a4e] md:w-72"
            />
          </div>

          {/* Loading skeleton */}
          {loading && (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-36 animate-pulse rounded-2xl bg-[#e8dfca]"
                />
              ))}
            </div>
          )}

          {/* Category grid */}
          {!loading && filtered.length > 0 && (
            <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
              {filtered.map((cat) => (
                <Link
                  key={cat.name}
                  to={`/categories/${cat.name
                    .toLowerCase()
                    .replace(/\s+/g, "-")}`}
                  className="group rounded-2xl border border-[#e3d7bd] bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-[#1b2a4e] hover:bg-[#1b2a4e] hover:shadow-lg"
                >
                  <div className="mb-3 text-4xl">{cat.icon}</div>
                  <h3 className="font-serif text-lg font-semibold text-[#1b2a4e] group-hover:text-white">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500 group-hover:text-[#e8dfca]">
                    {cat.count} {cat.count === 1 ? "book" : "books"}
                  </p>
                </Link>
              ))}
            </div>
          )}

          {/* Empty state */}
          {!loading && filtered.length === 0 && (
            <p className="py-16 text-center text-slate-500">
              No categories found for "{query}".
            </p>
          )}

          <FeaturedCarousel />
          <CategoryOrbit />
          <MoodPicker />
          <ReadingProgressCategories />
          <CategoryExplorer />
        </div>
      </section>

      <Footer />
    </>
  );
}