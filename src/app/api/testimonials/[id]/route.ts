import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/prisma';
import { requireAdmin } from '@/lib/auth';
export async function DELETE(_: NextRequest, { params }: { params: { id: string } }){ const a=requireAdmin(); if(!a) return NextResponse.json({error:'Unauthorized'},{status:401}); await db.testimonials.delete({ where: { id: params.id } }); return NextResponse.json({ ok:true }); }
