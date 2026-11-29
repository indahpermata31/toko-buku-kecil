import { useState } from "react";
import { books } from "../data/books";
import BookCard from "../components/BookCard";
import FormField from "../components/FormField";

export default function BooksPage({ onAdd }) {
  const [query, setQuery] = useState("");
  const shown = books.filter((b) => b.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <section>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-2xl font-bold text-slate-900">Katalog buku</h1>
        <div className="w-full sm:w-64">
          <FormField id="cari" label="Cari buku" placeholder="Ketik judul..." value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
      </div>
      {shown.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((book) => (
            <BookCard key={book.id} book={book} onAdd={onAdd} />
          ))}
        </div>
      ) : (
        <p className="mt-6 rounded-lg border border-dashed border-slate-300 p-6 text-center text-slate-500">
          Tidak ada buku dengan judul "{query}".
        </p>
      )}
    </section>
  );
}
