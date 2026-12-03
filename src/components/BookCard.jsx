import { Link } from "react-router-dom";
import { nameOf, coverOf, isAvailable } from "../utils";

export default function BookCard({ book }) {
  const cover = coverOf(book);
  const available = isAvailable(book);
  return (
    <Link to={`/books/${book._id}`} className="group card overflow-hidden transition duration-300 hover:-translate-y-2 hover:shadow-xl">
      <div className="relative aspect-[3/4] overflow-hidden bg-navy-100">
        {cover ? (
          <img src={cover} alt={book.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-navy-700 to-navy-900 p-4 text-center font-serif text-xl text-white">{book.title}</div>
        )}
        <span className={`absolute right-2 top-2 rounded-full px-2.5 py-1 text-xs font-semibold ${available ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
          {available ? "Available" : "Unavailable"}
        </span>
      </div>
      <div className="p-4">
        <h3 className="line-clamp-1 text-lg font-semibold">{book.title}</h3>
        <p className="text-sm text-navy-500">{nameOf(book.author)}</p>
        <p className="mt-1 text-xs uppercase tracking-wide text-navy-400">{nameOf(book.category)}</p>
      </div>
    </Link>
  );
}