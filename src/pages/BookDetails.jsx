import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { nameOf, coverOf, copiesOf, isAvailable } from "../utils";

export default function BookDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api.get(`/books/${id}`).then((r) => setBook(r.data.book || r.data)).catch(() => setBook(false));
  }, [id]);

  const request = async () => {
    if (!user) return navigate("/login");
    setBusy(true);
    try {
      await api.post("/requests", { bookId: id, book: id });
      setMsg({ ok: true, text: "Request bhej di gayi! Admin approval ka wait karo." });
    } catch (e) {
      setMsg({ ok: false, text: e.response?.data?.message || "Request fail ho gayi" });
    } finally { setBusy(false); }
  };

  if (book === null) return <p className="py-24 text-center">Loading...</p>;
  if (book === false) return <p className="py-24 text-center">Book nahi mili.</p>;

  const cover = coverOf(book);
  const available = isAvailable(book);

  return (
    <div className="container-x py-10">
      <div className="card grid gap-10 p-6 md:grid-cols-[320px_1fr] md:p-10">
        <div className="aspect-[3/4] overflow-hidden rounded-xl bg-navy-100">
          {cover ? <img src={cover} alt={book.title} className="h-full w-full object-cover" /> :
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-navy-700 to-navy-900 p-6 text-center font-serif text-2xl text-white">{book.title}</div>}
        </div>
        <div>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
            {available ? `Available (${copiesOf(book)} copies)` : "Unavailable"}
          </span>
          <h1 className="mt-3 text-4xl font-bold">{book.title}</h1>
          <p className="mt-1 text-lg text-navy-500">by {nameOf(book.author)}</p>

          <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
            <div><dt className="text-navy-400">Category</dt><dd className="font-medium">{nameOf(book.category)}</dd></div>
            <div><dt className="text-navy-400">ISBN</dt><dd className="font-medium">{book.isbn || "—"}</dd></div>
            <div><dt className="text-navy-400">Total Copies</dt><dd className="font-medium">{book.totalCopies ?? book.copies ?? "—"}</dd></div>
            <div><dt className="text-navy-400">Publisher</dt><dd className="font-medium">{book.publisher || "—"}</dd></div>
          </dl>

          <h3 className="mt-8 text-xl font-semibold">Description</h3>
          <p className="mt-2 leading-relaxed text-navy-700">{book.description || "Description available nahi hai."}</p>

          <button onClick={request} disabled={!available || busy} className="btn-primary mt-8">
            {busy ? "Sending..." : "Request to Borrow"}
          </button>
          {msg && <p className={`mt-4 text-sm ${msg.ok ? "text-green-700" : "text-red-600"}`}>{msg.text}</p>}
        </div>
      </div>
    </div>
  );
}