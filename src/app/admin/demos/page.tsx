import { db } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
export default async function DemosPage(){
  const admin = requireAdmin(); if(!admin) return <div className="container"><h1>Unauthorized</h1></div>;
  const demos = await db.demoRequest.findMany({ include:{ industry:true }, orderBy:{ createdAt:'desc' } });
  return (<div className="container"><h1>Demo Requests</h1>
    <div className="grid">{demos.map(d=>(<div className="card" key={d.id}><b>{d.name}</b> &lt;{d.email}&gt; {d.phone && `· ${d.phone}`}<p>{d.industry?.name || '—'}</p><p>{new Date(d.createdAt).toLocaleString()}</p><p>{d.message}</p></div>))}</div>
  </div>);
}
