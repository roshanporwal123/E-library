import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-col">
        <h3>📚 E-Library</h3>
        <p>Your digital gateway to knowledge. Read more, learn more.</p>
      </div>

      <div className="footer-col">
        <h4>Quick Links</h4>
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/about">About Us</Link>
        <Link to="/login">Login</Link>
      </div>

      <div className="footer-col">
        <h4>Contact</h4>
        <p>📍 Your College Campus, City</p>
        <p>📞 +91 98765 43210</p>
        <p>✉️ library@example.com</p>
        <p>🕘 Mon - Sat: 9 AM - 6 PM</p>
      </div>

      <div className="footer-bottom">
        © 2026 E-Library. All rights reserved.
      </div>
    </footer>
  );
}