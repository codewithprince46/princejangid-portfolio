import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/supabase/auth';

export async function GET() {
  const admin = await getAdminSession();
  if (!admin) {
    return NextResponse.json({ authorized: false }, { status: 403 });
  }
  return NextResponse.json({ authorized: true, email: admin.email });
}
