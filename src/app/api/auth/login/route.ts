import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { signToken } from '@/lib/jwt';
export async function POST(req: NextRequest){
  const { email, password } = await req.json();
  if(!email||!password) return NextResponse.json({error:'Missing'}, {status:400});
  const user = await db.user.findUnique({ where:{ email } });
  if(!user) return NextResponse.json({error:'Invalid'}, {status:401});
  const ok = await bcrypt.compare(password, user.passwordHash);
  if(!ok) return NextResponse.json({error:'Invalid'}, {status:401});
  const token = signToken({ sub: user.id, email: user.email, role: user.role });
  const res = NextResponse.json({ ok:true });
  res.cookies.set('token', token, { httpOnly:true, sameSite:'lax', secure:false, path:'/' });
  return res;
}
