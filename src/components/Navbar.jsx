import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Button from "./Button";

const links = [
  { label: "Beranda", to: "/" },
  { label: "Katalog", to: "/katalog" },
  { label: "Akun", to: "/akun" },
];

const linkClass = ({ isActive }) =>
  isActive ? "font-semibold text-teal-700" : "text-slate-600 hover:text-teal-700";

export default function Navbar({ cartCount, user, onLogout }) {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-lg font-bold text-teal-700">Toko Buku Kecil</Link>

        <ul className="hidden gap-6 md:flex">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === "/"} className={linkClass}>{link.label}</NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <span className="rounded-full bg-teal-700 px-3 py-1 text-sm font-medium text-white">Keranjang: {cartCount}</span>
          {user ? (
            <Button variant="outline" onClick={handleLogout}>Keluar</Button>
          ) : (
            <Link to="/login" className="text-sm font-semibold text-teal-700 hover:underline">Masuk</Link>
          )}
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="rounded-lg border border-slate-300 px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 md:hidden"
          >
            Menu
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-slate-200 px-4 py-2 md:hidden">
          {links.map((link) => (
            <li key={link.to}>
              <NavLink to={link.to} end={link.to === "/"} onClick={() => setOpen(false)} className={(s) => `block py-2 ${linkClass(s)}`}>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
