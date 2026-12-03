import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ProgressRing from "./ProgressRing";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Sample data shown to visitors who are not signed in
const SAMPLE_PROGRESS = [
  { id: "technology", name: "Technology", icon: "💻", color: "#0284c7", read: 18, total: 24 },
  { id: "fiction", name: "Fiction", icon: "📖", color: "#be123c", read: 12, total: 30 },
  { id: "science", name: "Science", icon: "🧪", color: "#7c3aed", read: 8, total: 20 },
  { id: "history", name: "History", icon: "🏛️", color: "#b45309", read: 15, total: 15 },
  { id: "maths", name: "Mathematics", icon: "📐", color: "#ea580c", read: 4, total: 16 },
  { id: "space", name: "Space", icon: "🚀", color: "#059669", read: 2, total: 10 },
  { id: "selfhelp", name: "Self Help", icon: "🔥", color: "#db2777", read: 9, total: 12 },
];

// Lookup used to attach an icon and color to categories returned by the API
const CATEGORY_META = Object.fromEntries(
  SAMPLE_PROGRESS.map((category) => [category.id, category])
);

const getStatusLabel = (percent) => {
  if (percent >= 100) return "Completed";
  if (percent >= 50) return "Over halfway";
  if (percent > 0) return "In progress";
  return "Start reading";
};

export default function ReadingProgressCategories() {
  const [categories, setCategories] = useState(SAMPLE_PROGRESS);
  const [isSampleData, setIsSampleData] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const controller = new AbortController();

    const loadProgress = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/student/reading-progress`, {
          headers: { Authorization: `Bearer ${token}` },
          signal: controller.signal,
        });
        if (!response.ok) throw new Error("Failed to load reading progress");

        const result = await response.json();
        const list = result.categories || result;

        if (Array.isArray(list) && list.length > 0) {
          setCategories(
            list.map((item) => ({
              ...(CATEGORY_META[item.id] || {
                icon: "📚",
                color: "#0b2a6f",
                name: item.name,
              }),
              ...item,
            }))
          );
          setIsSampleData(false);
        }
      } catch (error) {
        // Keep sample data if the request fails or is aborted
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    };

    loadProgress();
    return () => controller.abort();
  }, []);

  const totalRead = categories.reduce((sum, c) => sum + c.read, 0);
  const totalBooks = categories.reduce((sum, c) => sum + c.total, 0);
  const overallPercent = totalBooks ? Math.round((totalRead / totalBooks) * 100) : 0;
  const completedCount = categories.filter((c) => c.read >= c.total).length;

  return (
    <section className="bg-white px-4 py-16">
      <div className="mx-auto max-w-6xl">
        {/* Section header */}
        <header className="mb-10 text-center">
          <h2 className="font-serif text-3xl font-bold text-[#0b2a6f] md:text-5xl">
            Your Reading Progress
          </h2>
          <p className="mt-2 text-slate-600">
            Track how much you have read in each category at a glance.
          </p>
          {isSampleData && (
            <p className="mt-1 text-xs text-amber-700">
              Showing sample data. Sign in to see your own progress.
            </p>
          )}
        </header>

        {/* Overall summary */}
        <div className="ring-pop mx-auto mb-10 flex max-w-2xl flex-col items-center gap-6 rounded-3xl bg-[#0b2a6f] p-6 text-white shadow-xl sm:flex-row sm:justify-between">
          <ProgressRing
            percent={overallPercent}
            size={150}
            stroke={14}
            color="#fbbf24"
            track="rgba(255,255,255,0.15)"
            label="Overall reading progress"
          >
            <span className="text-3xl font-bold text-amber-300">{overallPercent}%</span>
            <span className="text-[11px] tracking-widest text-blue-200">OVERALL</span>
          </ProgressRing>

          <dl className="grid flex-1 grid-cols-3 gap-4 text-center">
            <div>
              <dd className="text-3xl font-bold">{totalRead}</dd>
              <dt className="text-xs text-blue-200">Books Read</dt>
            </div>
            <div>
              <dd className="text-3xl font-bold">{totalBooks - totalRead}</dd>
              <dt className="text-xs text-blue-200">Remaining</dt>
            </div>
            <div>
              <dd className="text-3xl font-bold">{completedCount}</dd>
              <dt className="text-xs text-blue-200">Completed 🏆</dt>
            </div>
          </dl>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {categories.map((category, index) => {
            const percent = category.total
              ? Math.round((category.read / category.total) * 100)
              : 0;
            const isCompleted = percent >= 100;

            return (
              <Link
                key={category.id}
                to={`/books?category=${category.id}`}
                style={{ animationDelay: `${index * 0.1}s` }}
                className="ring-pop group relative flex flex-col items-center rounded-2xl border border-[#e2d3b3] bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {isCompleted && (
                  <span
                    className="trophy-bounce absolute right-3 top-3 text-xl"
                    aria-label="Category completed"
                  >
                    🏆
                  </span>
                )}

                <ProgressRing
                  percent={percent}
                  size={110}
                  stroke={10}
                  color={category.color}
                  label={`${category.name} reading progress`}
                >
                  <span className="text-2xl transition-transform duration-300 group-hover:scale-125">
                    {category.icon}
                  </span>
                  <span className="text-xs font-bold" style={{ color: category.color }}>
                    {percent}%
                  </span>
                </ProgressRing>

                <h3 className="mt-3 font-serif text-lg font-bold text-[#0b2a6f]">
                  {category.name}
                </h3>
                <p className="text-sm text-slate-500">
                  {category.read} of {category.total} books
                </p>

                <span
                  className="mt-2 rounded-full px-3 py-0.5 text-[11px] font-semibold text-white"
                  style={{ background: category.color }}
                >
                  {getStatusLabel(percent)}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}