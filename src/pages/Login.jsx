import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true); setErr("");
    try {
      const u = await login(form);
      navigate(u.role === "admin" ? "/admin/dashboard" : "/student/dashboard");
    } catch (e) {
      setErr(e.response?.data?.message || "Login fail ho gaya");
    } finally { setBusy(false); }
  };

  return (
    <div className="flex min-h-[75vh] items-center justify-center px-4 py-10">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4 p-8">
        <h1 className="text-3xl font-bold">Welcome back</h1>
        <p className="text-sm text-navy-500">Apne account mein login karo</p>
        {err && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{err}</p>}
        <input required type="email" className="input" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required type="password" className="input" placeholder="Password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button disabled={busy} className="btn-primary w-full">{busy ? "Logging in..." : "Login"}</button>
        <p className="text-center text-sm">Account nahi hai? <Link to="/register" className="font-semibold text-navy-700 underline">Register</Link></p>
      </form>
    </div>
  );
}