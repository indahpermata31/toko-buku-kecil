import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <section className="py-8 sm:py-12 lg:py-20">
      <h1 className="max-w-2xl text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
        Buku pemrograman untuk belajar dari nol
      </h1>
      <p className="mt-4 max-w-xl text-slate-600">
        Pilih buku sesuai levelmu, lihat detailnya, dan simpan di keranjang akunmu.
      </p>
      <Link
        to="/katalog"
        className="mt-6 inline-block rounded-lg bg-teal-700 px-5 py-2.5 font-semibold text-white hover:bg-teal-800 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2"
      >
        Lihat katalog
      </Link>
    </section>
  );
}
