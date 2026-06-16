import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { verifyPassword, signToken, createSessionHeaders } from '@/lib/auth';
import { seedDatabase } from '@/lib/seed';

export async function POST(req: Request) {
    try {
        seedDatabase();
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ error: 'Email and password are required' }, { status: 400 });
        }

        const db = getDb();

        const user = db.prepare(
            'SELECT id, name, email, password_hash, role FROM users WHERE email = ?'
        ).get(email) as { id: number; name: string; email: string; password_hash: string; role: 'seeker' | 'poster' } | undefined;

        if (!user || !verifyPassword(password, user.password_hash)) {
            return NextResponse.json({ error: 'Invalid email or password' }, { status: 401 });
        }

        const token = signToken({
            userId: user.id,
            email: user.email,
            role: user.role,
            name: user.name,
        });

        const headers = createSessionHeaders(token);

        return NextResponse.json(
            {
                user: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
            },
            { headers }
        );
    } catch (error: unknown) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
