import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { hashPassword, signToken, createSessionHeaders } from '@/lib/auth';
import { seedDatabase } from '@/lib/seed';

export async function POST(req: Request) {
    try {
        seedDatabase();
        const { name, email, password, role } = await req.json();

        if (!name || !email || !password || !role) {
            return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
        }

        if (!['seeker', 'poster'].includes(role)) {
            return NextResponse.json({ error: 'Invalid role' }, { status: 400 });
        }

        const db = getDb();

        const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
        if (existing) {
            return NextResponse.json({ error: 'Email already registered' }, { status: 409 });
        }

        const passwordHash = hashPassword(password);
        const result = db.prepare(
            'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)'
        ).run(name, email, passwordHash, role);

        const token = signToken({
            userId: result.lastInsertRowid as number,
            email,
            role,
            name,
        });

        const headers = createSessionHeaders(token);

        return NextResponse.json(
            {
                user: {
                    id: result.lastInsertRowid,
                    name,
                    email,
                    role,
                },
            },
            { headers }
        );
    } catch (error: unknown) {
        console.error('Signup error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
