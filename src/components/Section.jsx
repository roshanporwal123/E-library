import { Link } from "react-router-dom";

export default function Section({ title, subtitle, link, children, dark }) {
  return (
    <section className={`py-14 ${dark ? "bg-navy-900 text-white" : ""}`}>
      <div className="container-x">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold">{title}</h2>
            {subtitle && <p className={`mt-1 text-sm ${dark ? "text-navy-200" : "text-navy-500"}`}>{subtitle}</p>}
          </div>
          {link && <Link to={link} className="text-sm font-semibold underline-offset-4 hover:underline">View all →</Link>}
        </div>
        {children}
      </div>
    </section>
  );
}