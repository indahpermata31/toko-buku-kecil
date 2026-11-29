export default function ProfilePage({ user }) {
  return <p className="text-lg">Halo, <span className="font-semibold">{user.nama}</span>. Selamat belajar!</p>;
}
