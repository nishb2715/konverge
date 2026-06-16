import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const db = getDb();

        const user = db.prepare(
            'SELECT id, name, email, role, skills, created_at FROM users WHERE id = ?'
        ).get(session.userId) as { id: number; name: string; email: string; role: string; skills: string; created_at: string } | undefined;

        if (!user) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Get application history
        const applications = db.prepare(`
            SELECT
                a.id, a.status, a.match_score, a.created_at,
                j.title, j.company, j.location
            FROM applications a
            JOIN jobs j ON a.job_id = j.id
            WHERE a.user_id = ?
            ORDER BY a.created_at DESC
        `).all(session.userId);

        return NextResponse.json({
            ...user,
            skills: JSON.parse(user.skills || '{}'),
            applications,
        });
    } catch (error: unknown) {
        console.error('Profile error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}

export async function PUT(req: Request) {
    try {
        const session = await getSession();
        if (!session) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { name, skills } = await req.json();
        const db = getDb();

        const updates: string[] = [];
        const params: unknown[] = [];

        if (name) {
            updates.push('name = ?');
            params.push(name);
        }
        if (skills) {
            updates.push('skills = ?');
            params.push(JSON.stringify(skills));
        }

        if (updates.length === 0) {
            return NextResponse.json({ error: 'Nothing to update' }, { status: 400 });
        }

        params.push(session.userId);
        db.prepare(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`).run(...params);

        return NextResponse.json({ message: 'Profile updated successfully' });
    } catch (error: unknown) {
        console.error('Profile update error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
