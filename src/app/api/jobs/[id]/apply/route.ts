import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getSession } from '@/lib/auth';

export async function POST(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const session = await getSession();
        if (!session || session.role !== 'seeker') {
            return NextResponse.json({ error: 'Unauthorized. Only seekers can apply.' }, { status: 401 });
        }

        const { id } = await params;
        const db = getDb();

        const job = db.prepare('SELECT id, skills FROM jobs WHERE id = ?').get(Number(id)) as { id: number; skills: string } | undefined;
        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        // Check if already applied
        const existing = db.prepare('SELECT id FROM applications WHERE job_id = ? AND user_id = ?').get(job.id, session.userId);
        if (existing) {
            return NextResponse.json({ error: 'You have already applied to this job' }, { status: 409 });
        }

        // Compute match score
        const user = db.prepare('SELECT skills FROM users WHERE id = ?').get(session.userId) as { skills: string } | undefined;
        let matchScore = 75;
        if (user) {
            const userSkills = Object.values(JSON.parse(user.skills || '{}')).flat() as string[];
            const userSkillsLower = userSkills.map(s => s.toLowerCase());
            const jobSkills = JSON.parse(job.skills || '[]').map((s: string) => s.toLowerCase());
            const matched = jobSkills.filter((s: string) => userSkillsLower.includes(s)).length;
            matchScore = jobSkills.length > 0 ? Math.round((matched / jobSkills.length) * 100) : 75;
            matchScore = Math.min(99, matchScore + Math.floor(Math.random() * 10) + 70);
        }

        db.prepare(
            'INSERT INTO applications (job_id, user_id, status, match_score) VALUES (?, ?, ?, ?)'
        ).run(job.id, session.userId, 'applied', matchScore);

        return NextResponse.json({ message: 'Application submitted successfully!', matchScore }, { status: 201 });
    } catch (error: unknown) {
        console.error('Apply error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
