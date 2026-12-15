import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr("");
    try {
      await register(form);
      navigate("/student/dashboard");
    } catch (e) {
      setErr(e.response?.data?.message || "Registration fail ho gayi");
    } finally { setBusy(false); }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-10">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4 p-8">
        <h1 className="text-3xl font-bold">Join the Library</h1>
        <p className="text-sm text-navy-500">Create your student account. It's free.</p>
        {err && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{err}</p>}
        <input required className="input" placeholder="Full name" value={form.name} onChange={set("name")} />
        <input required type="email" className="input" placeholder="Email" value={form.email} onChange={set("email")} />
        <input className="input" placeholder="Phone" value={form.phone} onChange={set("phone")} />
        <input required minLength={6} type="password" className="input" placeholder="Password (min 6)" value={form.password} onChange={set("password")} />
        <button disabled={busy} className="btn-primary w-full">{busy ? "Creating..." : "Register"}</button>
        <p className="text-center text-sm">Already have an account? <Link to="/login" className="font-semibold text-navy-700 underline">Login</Link></p>
      </form>
    </div>
  );
}