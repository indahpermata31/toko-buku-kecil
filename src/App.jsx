import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null); // simulasi login: null = belum masuk

  useEffect(() => {
    document.title = cart.length ? `(${cart.length}) Toko Buku Kecil` : "Toko Buku Kecil";
  }, [cart]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Navbar cartCount={cart.length} user={user} onLogout={() => setUser(null)} />
      <main className="mx-auto max-w-5xl px-4 py-8">
        <AppRoutes
          cart={cart}
          setCart={setCart}
          addToCart={(book) => setCart([...cart, book])}
          user={user}
          setUser={setUser}
        />
      </main>
      <footer className="border-t border-slate-200 py-6 text-center text-sm text-slate-500">
        Proyek praktik React Router + Tailwind CSS
      </footer>
    </div>
  );
}
