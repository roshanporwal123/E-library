// import { useState } from "react";
// import { Link, NavLink, useNavigate } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// const links = [
//   { to: "/", label: "Home" },
//   { to: "/books", label: "Books" },
//   { to: "/categories", label: "Categories" },
//   { to: "/about", label: "About" },
//   { to: "/contact", label: "Contact" },
// ];

// export default function Navbar() {
//   const [open, setOpen] = useState(false);
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();
//   const dash = user?.role === "admin" ? "/admin/dashboard" : "/student/dashboard";

//   const linkCls = ({ isActive }) =>
//     `text-sm font-medium transition ${isActive ? "text-navy-800 border-b-2 border-navy-800" : "text-navy-600 hover:text-navy-800"} pb-1`;

//   return (
//     <header className="sticky top-0 z-40 bg-beige-50/95 backdrop-blur border-b border-beige-200">
//       <div className="container-x flex h-16 items-center justify-between">
//         <Link to="/" className="flex items-center gap-2">
//           <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-lg text-white">📚</span>
//           <span className="font-serif text-xl font-bold text-navy-800">E-Library</span>
//         </Link>

//         <nav className="hidden items-center gap-7 md:flex">
//           {links.map((l) => <NavLink key={l.to} to={l.to} end={l.to === "/"} className={linkCls}>{l.label}</NavLink>)}
//         </nav>

//         <div className="hidden items-center gap-3 md:flex">
//           {user ? (
//             <>
//               <Link to={dash} className="btn-outline !py-2">{user.name?.split(" ")[0]}'s Dashboard</Link>
//               <button onClick={() => { logout(); navigate("/"); }} className="text-sm text-navy-600 hover:underline">Logout</button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="text-sm font-medium text-navy-700">Login</Link>
//               <Link to="/register" className="btn-primary !py-2">Join Now</Link>
//             </>
//           )}
//         </div>

//         <button className="text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label="menu">{open ? "✕" : "☰"}</button>
//       </div>

//       {open && (
//         <div className="space-y-3 border-t border-beige-200 bg-beige-50 px-4 py-4 md:hidden">
//           {links.map((l) => (
//             <NavLink key={l.to} to={l.to} end={l.to === "/"} onClick={() => setOpen(false)} className="block py-1 font-medium text-navy-800">{l.label}</NavLink>
//           ))}
//           {user ? (
//             <>
//               <Link to={dash} onClick={() => setOpen(false)} className="btn-primary w-full">Dashboard</Link>
//               <button onClick={() => { logout(); setOpen(false); navigate("/"); }} className="btn-outline w-full">Logout</button>
//             </>
//           ) : (
//             <div className="flex gap-3">
//               <Link to="/login" onClick={() => setOpen(false)} className="btn-outline flex-1">Login</Link>
//               <Link to="/register" onClick={() => setOpen(false)} className="btn-primary flex-1">Join</Link>
//             </div>
//           )}
//         </div>
//       )}
//     </header>
//   );
// }