import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { toList, nameOf, fmtDate } from "../utils";

const tabs = ["Profile", "Borrowed Books", "Book Requests", "Return History", "Fines"];

const badge = (s) => ({
  pending: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  issued: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  returned: "bg-navy-100 text-navy-700",
}[s?.toLowerCase()] || "bg-gray-100 text-gray-700");

export default function StudentDashboard() {
  const { user } = useAuth();
  const [tab, setTab] = useState(tabs[0]);
  const [reqs, setReqs] = useState([]);

  useEffect(() => {
    api.get("/requests/my").then((r) => setReqs(toList(r.data, "requests"))).catch(() => {});
  }, []);

  const st = (r) => r.status?.toLowerCase();
  const borrowed = reqs.filter((r) => ["approved", "issued"].includes(st(r)));
  const returned = reqs.filter((r) => st(r) === "returned");
  const fines = reqs.filter((r) => Number(r.fine) > 0);
  const totalFine = fines.reduce((s, r) => s + Number(r.fine), 0);

  return (
    <div className="container-x py-10">
      <h1 className="text-4xl font-bold">Hello, {user.name} 👋</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {[["Borrowed", borrowed.length], ["Requests", reqs.length], ["Returned", returned.length], ["Fine", `₹${totalFine}`]].map(([l, v]) => (
          <div key={l} className="card p-5 text-center">
            <p className="font-serif text-3xl font-bold text-navy-800">{v}</p>
            <p className="text-sm text-navy-500">{l}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex gap-2 overflow-x-auto border-b border-beige-300">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`whitespace-nowrap px-4 py-3 text-sm font-semibold ${tab === t ? "border-b-2 border-navy-800 text-navy-800" : "text-navy-400"}`}>{t}</button>
        ))}
      </div>

      <div className="mt-6">
        {tab === "Profile" && (
          <div className="card max-w-lg space-y-3 p-6">
            <Row k="Name" v={user.name} />
            <Row k="Email" v={user.email} />
            <Row k="Phone" v={user.phone || "—"} />
            <Row k="Role" v={user.role} />
          </div>
        )}

        {tab === "Borrowed Books" && <Table rows={borrowed} cols={["Book", "Issued", "Due Date"]} render={(r) => [nameOf(r.book?.title ? r.book.title : r.book), fmtDate(r.issueDate), fmtDate(r.dueDate)]} />}
        {tab === "Book Requests" && <Table rows={reqs} cols={["Book", "Requested", "Status"]} render={(r) => [r.book?.title || "—", fmtDate(r.createdAt), <span key="s" className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${badge(r.status)}`}>{r.status}</span>]} />}
        {tab === "Return History" && <Table rows={returned} cols={["Book", "Issued", "Returned"]} render={(r) => [r.book?.title || "—", fmtDate(r.issueDate), fmtDate(r.returnDate)]} />}
        {tab === "Fines" && (
          <>
            <Table rows={fines} cols={["Book", "Due Date", "Fine"]} render={(r) => [r.book?.title || "—", fmtDate(r.dueDate), `₹${r.fine}`]} />
            {fines.length > 0 && <p className="mt-3 text-right font-semibold">Total: ₹{totalFine}</p>}
          </>
        )}
      </div>
    </div>
  );
}

const Row = ({ k, v }) => (
  <div className="flex justify-between border-b border-beige-200 pb-2 text-sm"><span className="text-navy-400">{k}</span><span className="font-medium capitalize">{v}</span></div>
);

export function Table({ rows, cols, render }) {
  if (!rows.length) return <p className="py-10 text-center text-navy-400">Kuch nahi mila.</p>;
  return (
    <div className="card overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-beige-100 text-navy-600">
          <tr>{cols.map((c) => <th key={c} className="px-4 py-3 font-semibold">{c}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r._id || i} className="border-t border-beige-200">
              {render(r).map((cell, j) => <td key={j} className="px-4 py-3">{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}