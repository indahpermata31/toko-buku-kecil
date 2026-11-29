# Toko Buku Kecil: React + Tailwind CSS + React Router

## Menjalankan
```
npm install
npm run dev
```

## Peta routing
| Path | Halaman | Keterangan |
|---|---|---|
| `/` | HomePage | Beranda |
| `/katalog` | BooksPage | Daftar buku |
| `/katalog/:id` | BookDetailPage | Dynamic route (`useParams`) |
| `/buku` | (redirect) | Diarahkan ke `/katalog` |
| `/login` | LoginPage | `useNavigate` setelah login |
| `/akun` | AccountLayout | Protected route + nested routes |
| `/akun/profil`, `/akun/keranjang` | ProfilePage, CartPage | Nested routes (`Outlet`) |
| `*` | NotFoundPage | Halaman 404 |

Struktur routing ada di `src/routes/` dan halaman di `src/pages/`.
