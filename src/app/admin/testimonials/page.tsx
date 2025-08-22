'use client';
import { useEffect, useState } from 'react';
export default function Page(){
  const [items,setItems]=useState<any[]>([]);
  const [author,setAuthor]=useState('');
  const [company,setCompany]=useState('');
  const [quote,setQuote]=useState('');
  async function load(){ const d = await fetch('/api/testimonials').then(r=>r.json()); setItems(d); }
  useEffect(()=>{load();},[]);
  async function add(){ await fetch('/api/testimonials',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ author, company, quote })}); setAuthor(''); setCompany(''); setQuote(''); await load(); }
  async function del(id:string){ await fetch(`/api/testimonials/${id}`,{method:'DELETE'}); await load(); }
  return (<div className="container"><h1>Manage Testimonials</h1>
    <div className="card" style={{display:'grid',gap:12}}>
      <input placeholder="Author" value={author} onChange={e=>setAuthor(e.target.value)} />
      <input placeholder="Company" value={company} onChange={e=>setCompany(e.target.value)} />
      <textarea placeholder="Quote" value={quote} onChange={e=>setQuote(e.target.value)} />
      <button className="cta" onClick={add}>Add</button>
    </div>
    <div className="grid">{items.map((it:any)=>(<div className="card" key={it.id}><b>{it.author}{it.company?`, ${it.company}`:''}</b><p>{it.quote}</p><button onClick={()=>del(it.id)}>Delete</button></div>))}</div>
  </div>);
}
