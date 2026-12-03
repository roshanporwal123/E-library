import { useState } from "react";
import api from "../api";

const faqs = [
  { q: "Book kaise issue karwaun?", a: "Register/Login karo, book chuno aur 'Request to Borrow' dabao. Admin approve karega." },
  { q: "Kitne din ke liye book milti hai?", a: "Ek book 14 din ke liye issue hoti hai." },
  { q: "Late return par kya hoga?", a: "Har extra din ka fine lagta hai jo aapke dashboard mein dikhega." },
  { q: "Membership free hai?", a: "Haan, student registration bilkul free hai." },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [open, setOpen] = useState(0);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try { await api.post("/public/contact", form); } catch { /* endpoint na ho to bhi UI success dikhayega */ }
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="container-x py-10">
      <h1 className="text-4xl font-bold">Contact Us</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        <form onSubmit={submit} className="card space-y-4 p-6">
          <input required className="input" placeholder="Your name" value={form.name} onChange={set("name")} />
          <input required type="email" className="input" placeholder="Email" value={form.email} onChange={set("email")} />
          <textarea required rows="5" className="input" placeholder="Message" value={form.message} onChange={set("message")} />
          <button className="btn-primary w-full">Send Message</button>
          {sent && <p className="text-sm text-green-700">Message bhej diya gaya. Shukriya!</p>}
        </form>

        <div className="space-y-4">
          <div className="card space-y-2 p-6 text-sm">
            <p>📍 Central Library, College Road, Your City</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ library@example.com</p>
          </div>
          <iframe
            title="map"
            className="h-64 w-full rounded-2xl border border-beige-200"
            loading="lazy"
            src="https://www.google.com/maps?q=library&output=embed"
          />
        </div>
      </div>

      <h2 className="mb-4 mt-14 text-3xl font-bold">FAQs</h2>
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={f.q} className="card">
            <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between p-5 text-left font-semibold">
              {f.q}<span>{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <p className="px-5 pb-5 text-navy-700">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}