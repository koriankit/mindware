import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
export async function GET(){ const data = await db.feature.findMany({ orderBy: { createdAt:'desc' } }); return NextResponse.json(data); }
export async function POST(req: NextRequest){ const a=requireAdmin(); if(!a) return NextResponse.json({error:'Unauthorized'},{status:401}); const body=await req.json(); const created=await db.feature.create({ data: { title: body.title, description: body.description } }); return NextResponse.json(created); }
