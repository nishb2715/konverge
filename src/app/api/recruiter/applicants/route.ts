import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function GET() {
    try {
        const session = await getSession();
        if (!session || session.role !== 'poster') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const db = getDb();

        const applicants = db.prepare(`
            SELECT
                a.id, a.status, a.match_score, a.created_at,
                u.id as user_id, u.name, u.email, u.skills,
                j.title as job_title, j.company
            FROM applications a
            JOIN users u ON a.user_id = u.id
            JOIN jobs j ON a.job_id = j.id
            WHERE j.poster_id = ?
            ORDER BY a.created_at DESC
        `).all(session.userId) as Array<{
            id: number; status: string; match_score: number; created_at: string;
            user_id: number; name: string; email: string; skills: string;
            job_title: string; company: string;
        }>;

        const parsed = applicants.map(a => ({
            ...a,
            skills: JSON.parse(a.skills || '{}'),
        }));

        return NextResponse.json(parsed);
    } catch (error: unknown) {
        console.error('Recruiter applicants error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
