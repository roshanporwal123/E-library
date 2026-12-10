import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import Books from "./pages/Books";
import BookDetails from "./pages/BookDetails";
import Categories from "./pages/Categories";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StudentDashboard from "./pages/StudentDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import CategoryDetail from "./pages/CategoryDetail";
import BookCursor from "./components/categories/BookCursor";

export default function App() {
  const { pathname } = useLocation();
  useEffect(() =>{ window.scrollTo(0, 0); }, [pathname]);
  const isAdmin = pathname.startsWith("/admin");

  return (
    <div className="flex min-h-screen flex-col">
      <BookCursor />
      {/* {!isAdmin && (
      <div className="flying-book" aria-hidden="true">
        <span>📖</span>
      </div>
      )} */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/books" element={<Books />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/:slug" element={<CategoryDetail />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/student/dashboard" element={<ProtectedRoute role="student"><StudentDashboard /></ProtectedRoute>} />
          <Route path="/admin/dashboard" element={<ProtectedRoute role="admin"><AdminDashboard /></ProtectedRoute>} />
          <Route path="*" element={<div className="container-x py-24 text-center"><h1 className="text-4xl">404 – Page not found</h1></div>} />
        </Routes>
      </main>
    </div>
  );
}