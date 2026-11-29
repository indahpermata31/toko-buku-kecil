import Button from "../components/Button";

export default function CartPage({ cart, onClear }) {
  const total = cart.reduce((sum, b) => sum + b.price, 0);

  if (cart.length === 0) return <p className="text-slate-500">Keranjang masih kosong.</p>;

  return (
    <div>
      <ul className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
        {cart.map((book, i) => (
          <li key={`${book.id}-${i}`} className="flex justify-between px-4 py-3">
            <span>{book.title}</span>
            <span className="text-slate-600">Rp {book.price.toLocaleString("id-ID")}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-between">
        <p className="font-semibold">Total Rp {total.toLocaleString("id-ID")}</p>
        <Button variant="outline" onClick={onClear}>Kosongkan</Button>
      </div>
    </div>
  );
}
