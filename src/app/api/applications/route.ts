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

        const applications = db.prepare(`
            SELECT
                a.id, a.status, a.match_score, a.created_at,
                j.id as job_id, j.title, j.company, j.location, j.salary, j.logo, j.logo_bg
            FROM applications a
            JOIN jobs j ON a.job_id = j.id
            WHERE a.user_id = ?
            ORDER BY a.created_at DESC
        `).all(session.userId);

        return NextResponse.json(applications);
    } catch (error: unknown) {
        console.error('Applications error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
