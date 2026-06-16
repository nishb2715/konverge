import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { seedDatabase } from '@/lib/seed';

export async function GET(
    _req: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        seedDatabase();
        const { id } = await params;
        const db = getDb();

        const job = db.prepare('SELECT * FROM jobs WHERE id = ?').get(Number(id)) as {
            id: number; poster_id: number; title: string; company: string;
            location: string; type: string; description: string; skills: string;
            salary: string; duration: string; requirements: string; logo: string;
            logo_bg: string; deadline: string; max_applicants: number; created_at: string;
        } | undefined;

        if (!job) {
            return NextResponse.json({ error: 'Job not found' }, { status: 404 });
        }

        const parsedJob = {
            ...job,
            skills: JSON.parse(job.skills || '[]'),
        };

        // Calculate match score if user is authenticated
        let matchScore = 0;
        let hasApplied = false;
        const session = await getSession();
        if (session) {
            const user = db.prepare('SELECT skills FROM users WHERE id = ?').get(session.userId) as { skills: string } | undefined;
            if (user) {
                const userSkills = Object.values(JSON.parse(user.skills || '{}')).flat() as string[];
                const userSkillsLower = userSkills.map(s => s.toLowerCase());
                const jobSkills = (parsedJob.skills as string[]).map(s => s.toLowerCase());
                const matched = jobSkills.filter(s => userSkillsLower.includes(s)).length;
                matchScore = jobSkills.length > 0 ? Math.round((matched / jobSkills.length) * 100) : 0;
                matchScore = Math.min(99, matchScore + Math.floor(Math.random() * 10) + 70);
            }

            const app = db.prepare('SELECT id FROM applications WHERE job_id = ? AND user_id = ?').get(job.id, session.userId);
            hasApplied = !!app;
        }

        // Get similar jobs
        const similarJobs = db.prepare('SELECT id, title, company, location FROM jobs WHERE id != ? ORDER BY RANDOM() LIMIT 3').all(job.id);

        return NextResponse.json({
            ...parsedJob,
            matchScore,
            hasApplied,
            similarJobs,
        });
    } catch (error: unknown) {
        console.error('Job detail error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
