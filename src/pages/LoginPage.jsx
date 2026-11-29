import { useLocation, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import Button from "../components/Button";

export default function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/akun"; // halaman tujuan sebelum diarahkan ke login

  const handleSubmit = (e) => {
    e.preventDefault();
    const nama = new FormData(e.currentTarget).get("nama");
    onLogin({ nama });
    navigate(from, { replace: true }); // navigasi programatis setelah login
  };

  return (
    <section className="max-w-md">
      <h1 className="text-2xl font-bold text-slate-900">Masuk</h1>
      <p className="mt-1 text-sm text-slate-500">Simulasi login: isi nama apa saja.</p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <FormField id="nama" name="nama" label="Nama" required />
        <Button type="submit">Masuk</Button>
      </form>
    </section>
  );
}
