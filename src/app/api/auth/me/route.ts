import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getDb } from '@/lib/db';
import { seedDatabase } from '@/lib/seed';

export async function GET() {
    try {
        seedDatabase();
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ user: null }, { status: 401 });
        }

        const db = getDb();
        const user = db.prepare(
            'SELECT id, name, email, role, skills FROM users WHERE id = ?'
        ).get(session.userId) as { id: number; name: string; email: string; role: string; skills: string } | undefined;

        if (!user) {
            return NextResponse.json({ user: null }, { status: 401 });
        }

        return NextResponse.json({
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                skills: JSON.parse(user.skills || '{}'),
            },
        });
    } catch (error: unknown) {
        console.error('Auth me error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
