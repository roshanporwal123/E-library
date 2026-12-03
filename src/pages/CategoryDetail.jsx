import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const PER_PAGE = 8;

const slugToName = (slug = "") =>
  slug
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

function SkeletonCard() {
  return (
    <div className="animate-pulse rounded-xl bg-white p-4 shadow">
      <div className="mb-3 h-44 rounded-lg bg-gray-200" />
      <div className="mb-2 h-4 w-3/4 rounded bg-gray-200" />
      <div className="mb-4 h-3 w-1/2 rounded bg-gray-200" />
      <div className="h-8 rounded bg-gray-200" /> 
    </div>
  );
}

export default function CategoryDetail() {
  const { slug } = useParams();
  const categoryName = slugToName(slug);

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("az");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `${API}/books?category=${encodeURIComponent(categoryName)}&limit=200`
        );
        if (!res.ok) throw new Error(`Books load nhi hui (status ${res.status})`);
        const data = await res.json();
        setBooks(data.books || data.data || data || []);
      } catch (err) {
        setError(err.message);
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };
    fetchBooks();
    setPage(1);
  }, [categoryName]);

  const filtered = useMemo(() => {
    let list = [...books];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
      (b) =>
      b.title?.toLowerCase().includes(q) ||
      (b.author?.name || b.author || "").toLowerCase().includes(q)
     );
    }

    if (onlyAvailable) {
      list = list.filter(
        (b) => b.status === "available" || b.availableCopies > 0 || b.available
      );
    }

    if (sort === "az") list.sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "za") list.sort((a, b) => b.title.localeCompare(a.title));
    if (sort === "new")
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return list;
  }, [books, search, sort, onlyAvailable]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  useEffect(() => {
    setPage(1);
  }, [search, sort, onlyAvailable]);

  const isAvailable = (b) =>
    b.status === "available" || b.availableCopies > 0 || b.available;

  return (
    <div className="min-h-screen bg-[#f5efe0] px-4 py-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Breadcrumb */}
        <nav className="mb-4 text-sm text-gray-600">
          <Link to="/" className="hover:text-[#1e3a5f]">Home</Link>
          <span className="mx-2">&gt;</span>
          <Link to="/categories" className="hover:text-[#1e3a5f]">Categories</Link>
          <span className="mx-2">&gt;</span>
          <span className="font-semibold text-[#1e3a5f]">{categoryName}</span>
        </nav>

        {/* Header */}
        <div className="mb-6 rounded-2xl bg-[#1e3a5f] p-6 text-white shadow">
          <h1 className="text-3xl font-bold">{categoryName}</h1>
          <p className="mt-1 text-sm text-blue-100">
            {loading ? "Loading..." : `${filtered.length} books mili`}
          </p>
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Title ya author search karo..."
            className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none focus:border-[#1e3a5f]"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-lg border border-gray-300 bg-white px-3 py-2"
          >
            <option value="az">A – Z</option>
            <option value="za">Z – A</option>
            <option value="new">Recently Added</option>
          </select>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={onlyAvailable}
              onChange={(e) => setOnlyAvailable(e.target.checked)}
              className="h-4 w-4 accent-[#1e3a5f]"
            />
            Sirf Available
          </label>
        </div>

        {error && (
          <p className="mb-4 rounded bg-red-100 p-3 text-red-700">{error}</p>
        )}

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : paginated.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow">
            <div className="mb-3 text-5xl">📚</div>
            <h3 className="text-xl font-bold text-[#1e3a5f]">
              Is category me abhi koi book nahi hai
            </h3>
            <p className="mt-1 text-gray-600">
              Coming soon! Aap apni pasand ki book request kar sakte ho.
            </p>
            <Link
              to="/contact"
              className="mt-5 inline-block rounded-lg bg-[#1e3a5f] px-5 py-2 text-white hover:bg-[#162c4a]"
            >
              Request a Book
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {paginated.map((b) => (
              <div
                key={b._id}
                className="flex flex-col rounded-xl bg-white p-4 shadow transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-3 flex h-44 items-center justify-center overflow-hidden rounded-lg bg-[#a0432a]">
                  {b.coverImage || b.cover ? (
                    <img
                      src={b.coverImage || b.cover}
                      alt={b.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="px-3 text-center font-bold text-white">
                      {b.title}
                    </span>
                  )}
                </div>
                <h3 className="line-clamp-2 font-bold text-[#1e3a5f]">{b.title}</h3>
                <p className="text-sm text-gray-600">by {b.author?.name || b.author}</p>
                <p
                  className={`mt-1 text-xs font-semibold ${
                    isAvailable(b) ? "text-green-600" : "text-red-500"
                  }`}
                >
                  ● {isAvailable(b) ? "Available" : "Issued"}
                </p>
                <Link
                  to={`/books/${b._id}`}
                  className="mt-auto rounded-lg bg-[#1e3a5f] py-2 text-center text-sm text-white hover:bg-[#162c4a]"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        {!loading && totalPages > 1 && (
          <div className="mt-8 flex items-center justify-center gap-2">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
              className="rounded-lg bg-white px-4 py-2 shadow disabled:opacity-40"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`h-9 w-9 rounded-lg shadow ${
                  page === i + 1 ? "bg-[#1e3a5f] text-white" : "bg-white"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
              className="rounded-lg bg-white px-4 py-2 shadow disabled:opacity-40"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}