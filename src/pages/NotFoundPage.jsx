import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="py-12 text-center">
      <h1 className="text-4xl font-bold text-slate-900">404</h1>
      <p className="mt-2 text-slate-600">Halaman tidak ditemukan.</p>
      <Link to="/" className="mt-4 inline-block text-teal-700 underline">Kembali ke beranda</Link>
    </section>
  );
}
