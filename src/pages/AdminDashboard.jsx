import { useCallback, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { toList, nameOf, copiesOf, fmtDate } from "../utils";
import { Table } from "./StudentDashboard";

const menu = ["Dashboard", "Books", "Categories", "Authors", "Students", "Requests", "Returns & Fines", "Inventory", "Reports"];

export default function AdminDashboard() {
  const [tab, setTab] = useState("Dashboard");
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-beige-100">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-30 w-60 transform bg-navy-900 text-navy-100 transition md:static md:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <Link to="/" className="block px-6 py-5 font-serif text-xl font-bold text-white">📚 Admin Panel</Link>
        <nav className="space-y-1 px-3">
          {menu.map((m) => (
            <button key={m} onClick={() => { setTab(m); setOpen(false); }} className={`block w-full rounded-lg px-4 py-2.5 text-left text-sm font-medium ${tab === m ? "bg-navy-700 text-white" : "hover:bg-navy-800"}`}>{m}</button>
          ))}
        </nav>
        <button onClick={() => { logout(); navigate("/"); }} className="m-5 text-sm text-navy-300 hover:text-white">Logout</button>
      </aside>

      <div className="flex-1 overflow-x-hidden">
        <header className="flex items-center justify-between border-b border-beige-200 bg-white px-5 py-4">
          <button className="text-2xl md:hidden" onClick={() => setOpen(!open)}>☰</button>
          <h1 className="text-2xl font-bold">{tab}</h1>
          <span className="text-sm text-navy-500">{user.name}</span>
        </header>
        <div className="p-5">
          {tab === "Dashboard" && <Overview />}
          {tab === "Books" && <BooksAdmin />}
          {tab === "Categories" && <NamesAdmin endpoint="/meta/categories" label="Category" />}
          {tab === "Authors" && <NamesAdmin endpoint="/meta/authors" label="Author" />}
          {tab === "Students" && <Students />}
          {tab === "Requests" && <Requests mode="requests" />}
          {tab === "Returns & Fines" && <Requests mode="returns" />}
          {tab === "Inventory" && <Inventory />}
          {tab === "Reports" && <Reports />}
        </div>
      </div>
    </div>
  );
}

/* ---------- hooks ---------- */
function useFetch(url, key) {
  const [data, setData] = useState([]);
  const load = useCallback(() => api.get(url).then((r) => setData(toList(r.data, key))).catch(() => {}), [url, key]);
  useEffect(() => { load(); }, [load]);
  return [data, load];
}

/* ---------- Dashboard ---------- */
function Overview() {
  const [books] = useFetch("/books", "books");
  const [students] = useFetch("/admin/students", "students");
  const [reqs] = useFetch("/admin/requests", "requests");
  const st = (r) => r.status?.toLowerCase();
  const cards = [
    ["Total Books", books.length], ["Students", students.length],
    ["Pending Requests", reqs.filter((r) => st(r) === "pending").length],
    ["Issued", reqs.filter((r) => ["approved", "issued"].includes(st(r))).length],
  ];
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cards.map(([l, v]) => (
        <div key={l} className="card p-6"><p className="font-serif text-4xl font-bold text-navy-800">{v}</p><p className="text-sm text-navy-500">{l}</p></div>
      ))}
    </div>
  );
}

/* ---------- Books CRUD ---------- */
const emptyBook = { title: "", author: "", category: "", isbn: "", copies: 1, description: "" };

function BooksAdmin() {
  const [books, reload] = useFetch("/books", "books");
  const [cats] = useFetch("/meta/categories", "categories");
  const [authors] = useFetch("/meta/authors", "authors");
  const [form, setForm] = useState(emptyBook);
  const [file, setFile] = useState(null);
  const [editing, setEditing] = useState(null);
  const [show, setShow] = useState(false);
  const [err, setErr] = useState("");

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const edit = (b) => {
    setEditing(b._id);
    setForm({
      title: b.title, isbn: b.isbn || "", description: b.description || "",
      author: typeof b.author === "object" ? b.author?._id : b.author || "",
      category: typeof b.category === "object" ? b.category?._id : b.category || "",
      copies: b.totalCopies ?? b.copies ?? 1,
    });
    setShow(true);
  };

  const save = async (e) => {
    e.preventDefault(); setErr("");
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => fd.append(k, v));
    fd.append("totalCopies", form.copies);
    if (file) fd.append("cover", file);
    try {
      if (editing) await api.put(`/books/${editing}`, fd);
      else await api.post("/books", fd);
      setForm(emptyBook); setFile(null); setEditing(null); setShow(false); reload();
    } catch (e) { setErr(e.response?.data?.message || "Save fail"); }
  };

  const remove = async (id) => {
    if (!confirm("Book delete karni hai?")) return;
    await api.delete(`/books/${id}`).catch(() => {});
    reload();
  };

  return (
    <div>
      <button onClick={() => { setShow(!show); setEditing(null); setForm(emptyBook); }} className="btn-primary mb-4">{show ? "Close" : "+ Add Book"}</button>

      {show && (
        <form onSubmit={save} className="card mb-6 grid gap-3 p-5 md:grid-cols-2">
          <input required className="input" placeholder="Title" value={form.title} onChange={set("title")} />
          <input className="input" placeholder="ISBN" value={form.isbn} onChange={set("isbn")} />
          <select required className="input" value={form.author} onChange={set("author")}>
            <option value="">Select Author</option>{authors.map((a) => <option key={a._id} value={a._id}>{a.name}</option>)}
          </select>
          <select required className="input" value={form.category} onChange={set("category")}>
            <option value="">Select Category</option>{cats.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <input type="number" min="0" className="input" placeholder="Copies" value={form.copies} onChange={set("copies")} />
          <input type="file" accept="image/*" className="input" onChange={(e) => setFile(e.target.files[0])} />
          <textarea rows="3" className="input md:col-span-2" placeholder="Description" value={form.description} onChange={set("description")} />
          {err && <p className="text-sm text-red-600 md:col-span-2">{err}</p>}
          <button className="btn-primary md:col-span-2">{editing ? "Update Book" : "Save Book"}</button>
        </form>
      )}

      <Table rows={books} cols={["Title", "Author", "Category", "Copies", "Actions"]}
        render={(b) => [b.title, nameOf(b.author), nameOf(b.category), copiesOf(b),
          <div key="a" className="flex gap-2">
            <button onClick={() => edit(b)} className="text-navy-700 underline">Edit</button>
            <button onClick={() => remove(b._id)} className="text-red-600 underline">Delete</button>
          </div>]} />
    </div>
  );
}

/* ---------- Categories / Authors ---------- */
function NamesAdmin({ endpoint, label }) {
  const [items, reload] = useFetch(endpoint, label === "Author" ? "authors" : "categories");
  const [name, setName] = useState("");

  const add = async (e) => {
    e.preventDefault();
    await api.post(endpoint, { name }).catch(() => {});
    setName(""); reload();
  };
  const remove = async (id) => {
    if (!confirm(`${label} delete karna hai?`)) return;
    await api.delete(`${endpoint}/${id}`).catch(() => {});
    reload();
  };

  return (
    <div>
      <form onSubmit={add} className="mb-5 flex max-w-md gap-3">
        <input required className="input" placeholder={`New ${label} name`} value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn-primary">Add</button>
      </form>
      <Table rows={items} cols={["Name", "Action"]} render={(i) => [i.name, <button key="d" onClick={() => remove(i._id)} className="text-red-600 underline">Delete</button>]} />
    </div>
  );
}

/* ---------- Students ---------- */
function Students() {
  const [students] = useFetch("/admin/students", "students");
  return <Table rows={students} cols={["Name", "Email", "Phone", "Joined"]} render={(s) => [s.name, s.email, s.phone || "—", fmtDate(s.createdAt)]} />;
}

/* ---------- Requests / Returns & Fines ---------- */
function Requests({ mode }) {
  const [reqs, reload] = useFetch("/admin/requests", "requests");
  const st = (r) => r.status?.toLowerCase();

  const act = async (id, action, body = {}) => {
    await api.put(`/admin/requests/${id}/${action}`, body).catch((e) => alert(e.response?.data?.message || "Failed"));
    reload();
  };

  const rows = mode === "requests"
    ? reqs.filter((r) => ["pending", "rejected"].includes(st(r)))
    : reqs.filter((r) => ["approved", "issued", "returned"].includes(st(r)));

  if (mode === "requests") {
    return (
      <Table rows={rows} cols={["Student", "Book", "Date", "Status", "Action"]}
        render={(r) => [r.student?.name || "—", r.book?.title || "—", fmtDate(r.createdAt), r.status,
          st(r) === "pending" ? (
            <div key="a" className="flex gap-2">
              <button onClick={() => act(r._id, "approve")} className="btn-primary !px-3 !py-1.5">Approve</button>
              <button onClick={() => act(r._id, "reject")} className="btn-danger !px-3 !py-1.5">Reject</button>
            </div>
          ) : "—"]} />
    );
  }

  return (
    <Table rows={rows} cols={["Student", "Book", "Due", "Fine", "Action"]}
      render={(r) => [r.student?.name || "—", r.book?.title || "—", fmtDate(r.dueDate), `₹${r.fine || 0}`,
        st(r) !== "returned" ? <button key="a" onClick={() => act(r._id, "return")} className="btn-outline !px-3 !py-1.5">Mark Returned</button> : "Returned ✓"]} />
  );
}

/* ---------- Inventory ---------- */
function Inventory() {
  const [books] = useFetch("/books", "books");
  return (
    <Table rows={books} cols={["Title", "Total", "Available", "Status"]}
      render={(b) => [b.title, b.totalCopies ?? b.copies ?? "—", copiesOf(b),
        <span key="s" className={copiesOf(b) > 0 ? "text-green-700" : "text-red-600"}>{copiesOf(b) > 0 ? "In stock" : "Out of stock"}</span>]} />
  );
}

/* ---------- Reports ---------- */
function Reports() {
  const [books] = useFetch("/books", "books");
  const [students] = useFetch("/admin/students", "students");
  const [reqs] = useFetch("/admin/requests", "requests");
  const totalFine = reqs.reduce((s, r) => s + Number(r.fine || 0), 0);
  const rows = [
    ["Total Books", books.length], ["Total Students", students.length], ["Total Requests", reqs.length],
    ["Returned Books", reqs.filter((r) => r.status?.toLowerCase() === "returned").length],
    ["Total Fine Collected/Due", `₹${totalFine}`],
  ];
  return (
    <div className="card max-w-lg p-6">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between border-b border-beige-200 py-3 text-sm"><span>{k}</span><b>{v}</b></div>
      ))}
      <button onClick={() => window.print()} className="btn-primary mt-5">🖨 Print Report</button>
    </div>
  );
}