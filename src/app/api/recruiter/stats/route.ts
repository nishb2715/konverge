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

        const activeListings = db.prepare(
            'SELECT COUNT(*) as count FROM jobs WHERE poster_id = ?'
        ).get(session.userId) as { count: number };

        const totalApplicants = db.prepare(`
            SELECT COUNT(*) as count FROM applications a
            JOIN jobs j ON a.job_id = j.id
            WHERE j.poster_id = ?
        `).get(session.userId) as { count: number };

        const shortlisted = db.prepare(`
            SELECT COUNT(*) as count FROM applications a
            JOIN jobs j ON a.job_id = j.id
            WHERE j.poster_id = ? AND a.status = 'interviewing'
        `).get(session.userId) as { count: number };

        const hired = db.prepare(`
            SELECT COUNT(*) as count FROM applications a
            JOIN jobs j ON a.job_id = j.id
            WHERE j.poster_id = ? AND (a.status = 'offered' OR a.status = 'hired')
        `).get(session.userId) as { count: number };

        return NextResponse.json({
            activeListings: activeListings.count,
            totalApplicants: totalApplicants.count,
            shortlisted: shortlisted.count,
            hired: hired.count,
        });
    } catch (error: unknown) {
        console.error('Recruiter stats error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
