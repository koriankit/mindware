import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
export async function GET(){ const data = await db.testimonial.findMany({ orderBy: { createdAt:'desc' } }); return NextResponse.json(data); }
export async function POST(req: NextRequest){ const a=requireAdmin(); if(!a) return NextResponse.json({error:'Unauthorized'},{status:401}); const body=await req.json(); const created=await db.testimonial.create({ data: { author: body.author, company: body.company, quote: body.quote } }); return NextResponse.json(created); }
