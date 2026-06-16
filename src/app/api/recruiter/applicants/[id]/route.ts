import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function PATCH(
    req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getSession();
        if (!session || session.role !== 'poster') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { id } = await params;
        const { status } = await req.json();

        if (!['applied', 'interviewing', 'offered', 'rejected', 'hired'].includes(status)) {
            return NextResponse.json({ error: 'Invalid status' }, { status: 400 });
        }

        const db = getDb();

        // Verify this application belongs to one of the recruiter's jobs
        const app = db.prepare(`
            SELECT a.id FROM applications a
            JOIN jobs j ON a.job_id = j.id
            WHERE a.id = ? AND j.poster_id = ?
        `).get(Number(id), session.userId);

        if (!app) {
            return NextResponse.json({ error: 'Application not found' }, { status: 404 });
        }

        db.prepare('UPDATE applications SET status = ? WHERE id = ?').run(status, Number(id));

        return NextResponse.json({ message: 'Status updated successfully' });
    } catch (error: unknown) {
        console.error('Update applicant error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
