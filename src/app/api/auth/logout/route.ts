import { NextResponse } from 'next/server';
import { clearSessionHeaders } from '@/lib/auth';

export async function POST() {
    const headers = clearSessionHeaders();
    return NextResponse.json({ success: true }, { headers });
}
