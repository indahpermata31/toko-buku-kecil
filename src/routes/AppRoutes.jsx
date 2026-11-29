import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import HomePage from "../pages/HomePage";
import BooksPage from "../pages/BooksPage";
import BookDetailPage from "../pages/BookDetailPage";
import LoginPage from "../pages/LoginPage";
import AccountLayout from "../pages/AccountLayout";
import ProfilePage from "../pages/ProfilePage";
import CartPage from "../pages/CartPage";
import NotFoundPage from "../pages/NotFoundPage";

export default function AppRoutes({ cart, setCart, addToCart, user, setUser }) {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/katalog" element={<BooksPage onAdd={addToCart} />} />
      <Route path="/katalog/:id" element={<BookDetailPage onAdd={addToCart} />} />
      <Route path="/buku" element={<Navigate to="/katalog" replace />} />
      <Route path="/login" element={<LoginPage onLogin={setUser} />} />

      {/* Nested routes + protected route */}
      <Route
        path="/akun"
        element={
          <ProtectedRoute user={user}>
            <AccountLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="profil" replace />} />
        <Route path="profil" element={<ProfilePage user={user} />} />
        <Route path="keranjang" element={<CartPage cart={cart} onClear={() => setCart([])} />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
