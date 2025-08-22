'use client';
import { useState } from 'react'; import { useRouter } from 'next/navigation';
export default function LoginPage(){
  const [email,setEmail]=useState('admin@mindware.local');
  const [password,setPassword]=useState('Admin@12345');
  const [err,setErr]=useState<string|null>(null);
  const router=useRouter();
  async function onSubmit(e:React.FormEvent){ e.preventDefault(); setErr(null);
    const payload={ email: email.trim(), password };
    const res = await fetch('/api/auth/login',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload)});
    if(res.ok) router.push('/admin/features'); else setErr('Invalid credentials');
  }
  return (<div className="container"><h1>Admin Login</h1>
    <form className="card" onSubmit={onSubmit}>
      <input type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
      <input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" />
      <button className="cta" type="submit">Login</button>
      {err && <p style={{color:'crimson'}}>{err}</p>}
    </form></div>);
}
