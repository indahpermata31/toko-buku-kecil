import { NavLink, Outlet } from "react-router-dom";

const tabs = [
  { label: "Profil", to: "profil" },
  { label: "Keranjang", to: "keranjang" },
];

export default function AccountLayout() {
  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">Akun saya</h1>
      <nav className="mt-4 flex gap-2">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `rounded-lg px-4 py-2 text-sm font-medium ${isActive ? "bg-teal-700 text-white" : "bg-white text-slate-700 hover:bg-teal-50"}`
            }
          >
            {tab.label}
          </NavLink>
        ))}
      </nav>
      <div className="mt-6">
        <Outlet /> {/* tempat halaman anak (profil/keranjang) ditampilkan */}
      </div>
    </section>
  );
}
