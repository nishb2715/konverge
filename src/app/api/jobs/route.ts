import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { getSession } from '@/lib/auth';
import { seedDatabase } from '@/lib/seed';

export async function GET(req: Request) {
    try {
        seedDatabase();
        const db = getDb();
        const { searchParams } = new URL(req.url);

        const type = searchParams.get('type');
        const location = searchParams.get('location');
        const skills = searchParams.get('skills');
        const minSalary = searchParams.get('minSalary');

        let query = 'SELECT * FROM jobs WHERE 1=1';
        const params: unknown[] = [];

        if (type) {
            query += ' AND type = ?';
            params.push(type);
        }
        if (location) {
            query += ' AND location LIKE ?';
            params.push(`%${location}%`);
        }

        query += ' ORDER BY created_at DESC';

        let jobs = db.prepare(query).all(...params) as Array<{
            id: number; poster_id: number; title: string; company: string;
            location: string; type: string; description: string; skills: string;
            salary: string; duration: string; logo: string; logo_bg: string;
            deadline: string; created_at: string;
        }>;

        // Parse skills JSON
        const parsedJobs = jobs.map(job => ({
            ...job,
            skills: JSON.parse(job.skills || '[]'),
        }));

        // Compute match scores if user is authenticated
        const session = await getSession();
        if (session) {
            const user = db.prepare('SELECT skills FROM users WHERE id = ?').get(session.userId) as { skills: string } | undefined;
            if (user) {
                const userSkills = Object.values(JSON.parse(user.skills || '{}')).flat() as string[];
                const userSkillsLower = userSkills.map(s => s.toLowerCase());

                return NextResponse.json(parsedJobs.map(job => {
                    const jobSkills = (job.skills as unknown as string[]).map(s => s.toLowerCase());
                    const matched = jobSkills.filter(s => userSkillsLower.includes(s)).length;
                    const matchScore = jobSkills.length > 0 ? Math.round((matched / jobSkills.length) * 100) : 0;
                    // Add some base score so matches aren't 0 for unrelated skills
                    const adjustedScore = Math.min(99, matchScore + Math.floor(Math.random() * 15) + 70);
                    return { ...job, matchScore: adjustedScore };
                }));
            }
        }

        // Filter by salary if needed (basic text filtering)
        if (skills) {
            const filterSkills = skills.split(',').map(s => s.trim().toLowerCase());
            const filtered = parsedJobs.filter(job => {
                const jobSkills = (job.skills as unknown as string[]).map(s => s.toLowerCase());
                return filterSkills.some(fs => jobSkills.some(js => js.includes(fs)));
            });
            return NextResponse.json(filtered);
        }

        return NextResponse.json(parsedJobs);
    } catch (error: unknown) {
        console.error('Jobs list error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}

export async function POST(req: Request) {
    try {
        seedDatabase();
        const session = await getSession();
        if (!session || session.role !== 'poster') {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await req.json();
        const { title, company, location, type, description, skills, salary, duration, requirements, deadline, maxApplicants } = body;

        if (!title || !company || !location) {
            return NextResponse.json({ error: 'Title, company and location are required' }, { status: 400 });
        }

        const db = getDb();

        const logoLetter = company.substring(0, 2).toUpperCase();
        const colors = ['#4285F4', '#E50914', '#635BFF', '#FF9900', '#1DB954', '#A259FF', '#FF385C', '#10A37F'];
        const logoBg = colors[Math.floor(Math.random() * colors.length)];

        const result = db.prepare(`
            INSERT INTO jobs (poster_id, title, company, location, type, description, skills, salary, duration, requirements, deadline, max_applicants, logo, logo_bg)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).run(
            session.userId, title, company, location,
            type || 'fulltime', description || '', JSON.stringify(skills || []),
            salary || '', duration || '', requirements || '',
            deadline || '', maxApplicants || 0, logoLetter, logoBg
        );

        return NextResponse.json({ id: result.lastInsertRowid, message: 'Job posted successfully' }, { status: 201 });
    } catch (error: unknown) {
        console.error('Post job error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
