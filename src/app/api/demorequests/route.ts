import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/prisma';
export async function GET(){ const data=await db.demoRequest.findMany({ orderBy:{ createdAt:'desc' } }); return NextResponse.json(data); }
export async function POST(req: NextRequest){
  const ct = req.headers.get('content-type') || '';
  let body:any={};
  if(ct.includes('application/json')) body = await req.json();
  else { const form = await req.formData(); body = Object.fromEntries(form.entries()); }
  const { name, email, phone, industryId, message } = body;
  if(!name || !email) return NextResponse.json({error:'Missing fields'}, {status:400});
  const created = await db.demoRequest.create({ data: { name, email, phone, industryId: industryId || null, message } });
  return NextResponse.json(created);
}
