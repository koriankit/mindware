import Link from 'next/link';
export default function AdminHome(){
  return (
    <div className="container">
      <h1>Admin Panel</h1>
      <ul>
        <li><Link href="/admin/login">Login</Link></li>
        <li><Link href="/admin/features">Features</Link></li>
        <li><Link href="/admin/industries">Industries</Link></li>
        <li><Link href="/admin/testimonials">Testimonials</Link></li>
        <li><Link href="/admin/demos">Demo Requests</Link></li>
      </ul>
    </div>
  );
}
