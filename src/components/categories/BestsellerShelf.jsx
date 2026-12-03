import { useEffect, useState } from "react";
import BuyNowModal from "./BuyNowModal";

const Stars = ({ rating = 0 }) => {
  const r = Math.min(5, Math.max(0, Math.round(Number(rating) || 0)));
  return (
    <div className="text-[#d4a84f] text-sm tracking-wide">
      {"★".repeat(r)}
      <span className="text-gray-300">{"★".repeat(5 - r)}</span>
    </div>
  );
};

const normalize = (b) => ({
  ...b,
  _id: b._id || b.id,
  coverImage: b.coverImage || b.cover || b.image || b.thumbnail || "",
  rating: b.rating ?? b.averageRating ?? 0,
  price: b.price ?? 0,
  author: b.author?.name || b.author || "",
});

export default function BestsellerShelf() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const load = async () => {
      try {
        const res = await fetch("/api/books?sort=rating&limit=4", {
        signal: controller.signal,
        });
        if (!res.ok) throw new Error(`API error ${res.status}`);

        const ct = res.headers.get("content-type") || "";
        if (!ct.includes("application/json")) {
          throw new Error(
            "API se JSON nahi aaya. Vite proxy ya backend port check karo."
          );
        }

        const d = await res.json();
        const list = Array.isArray(d)
          ? d
          : d.books || d.data || d.items || [];

        const top = list
          .map(normalize)
          .sort((a, b) => Number(b.rating) - Number(a.rating))
          .slice(0, 4);

        setBooks(top);
      } catch (err) {
        if (err.name === "AbortError") return;
        console.error("BestsellerShelf:", err);
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    load();
    return () => controller.abort();
  }, []);

  return (
    <section className="max-w-6xl mx-auto px-4 py-14">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-[#0f2a5c] mb-2">
        Recent Bestsellers
      </h2>
      <p className="text-gray-600 mb-8">
        Books that are being loved the most right now
      </p>

      <div className="bg-white rounded-[2rem] shadow-[0_30px_60px_-20px_rgba(15,42,92,0.25)] p-6 md:p-10">
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="flex gap-4 animate-pulse">
                <div className="w-24 h-36 bg-gray-200 rounded-md" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-gray-200 rounded w-16" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                  <div className="h-3 bg-gray-200 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && error && (
          <p className="text-center text-red-600 text-sm">
            Books load nahi ho paayi: {error}
          </p>
        )}

        {!loading && !error && books.length === 0 && (
          <p className="text-center text-gray-500">
            Database mein abhi koi book nahi hai. Pehle books add karo.
          </p>
        )}

        {!loading && !error && books.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {books.map((b) => (
              <div key={b._id} className="flex gap-4 items-start group">
                {b.coverImage ? (
                  <img
                    src={b.coverImage}
                    alt={b.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.visibility = "hidden";
                    }}
                    className="w-24 h-36 object-cover rounded-md shadow-lg group-hover:-translate-y-2 group-hover:shadow-2xl transition duration-300"
                  />
                ) : (
                  <div className="w-24 h-36 rounded-md bg-[#0f2a5c] text-[#d4a84f] flex items-center justify-center text-3xl shadow-lg">
                    📖
                  </div>
                )}
                <div className="flex-1">
                  <Stars rating={b.rating} />
                  <h3 className="font-serif font-semibold text-[#0f2a5c] leading-tight mt-1 line-clamp-2">
                    {b.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{b.author}</p>
                  <p className="text-sm font-bold text-[#0f2a5c] mt-2">
                    ₹{b.price}
                  </p>
                  <button
                    onClick={() => setSelected(b)}
                    className="mt-3 px-5 py-1.5 rounded-full border border-[#d4a84f] text-[#b8862b] text-sm hover:bg-[#d4a84f] hover:text-white transition"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <BuyNowModal book={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}