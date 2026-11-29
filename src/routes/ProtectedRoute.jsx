import { Navigate, useLocation } from "react-router-dom";

// Jika belum login, arahkan ke /login dan ingat halaman tujuan
export default function ProtectedRoute({ user, children }) {
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return children;
}
