'use client';
import { useEffect, useState } from 'react';

export default function Page(){
  const [items,setItems]=useState<any[]>([]);
  const [title,setTitle]=useState('');
  const [description,setDescription]=useState('');
  async function load(){ const d = await fetch('/api/features').then(r=>r.json()); setItems(d); }
  useEffect(()=>{load();},[]);
  async function add(){ await fetch('/api/features',{ method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ title, description })}); setTitle(''); setDescription(''); await load(); }
  async function del(id:string){ await fetch(`/api/features/${id}`,{method:'DELETE'}); await load(); }
  return (<div className="container">
    <h1>Manage Features</h1>
    <div className="card" style={{ display:'grid', gap:12 }}>
      <input placeholder="Feature title" value={title} onChange={e=>setTitle(e.target.value)} />
      <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} />
      <button className="cta" onClick={add}>Add</button>
    </div>
    <div className="grid">
      {items.map((it:any)=>(<div className="card" key={it.id}><b>{it.title}</b><p>{it.description}</p><button onClick={()=>del(it.id)}>Delete</button></div>))}
    </div>
  </div>);
}
