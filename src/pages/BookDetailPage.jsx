import { Link, useNavigate, useParams } from "react-router-dom";
import { books } from "../data/books";
import Button from "../components/Button";

export default function BookDetailPage({ onAdd }) {
  const { id } = useParams(); // URL parameter dari /katalog/:id
  const navigate = useNavigate();
  const book = books.find((b) => b.id === Number(id));

  if (!book) {
    return (
      <p className="text-slate-600">
        Buku tidak ditemukan. <Link to="/katalog" className="text-teal-700 underline">Kembali ke katalog</Link>
      </p>
    );
  }

  return (
    <article className="max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-xs font-medium text-teal-800">{book.level}</span>
      <h1 className="mt-3 text-2xl font-bold text-slate-900">{book.title}</h1>
      <p className="text-slate-500">{book.author}</p>
      <p className="mt-4 text-lg font-semibold">Rp {book.price.toLocaleString("id-ID")}</p>
      <div className="mt-6 flex gap-3">
        <Button onClick={() => onAdd(book)}>Tambah ke keranjang</Button>
        <Button variant="outline" onClick={() => navigate(-1)}>Kembali</Button>
      </div>
    </article>
  );
}
