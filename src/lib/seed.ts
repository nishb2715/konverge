import { getDb } from './db';
import { hashPassword } from './auth';

export function seedDatabase() {
    const db = getDb();

    // Check if already seeded
    const count = db.prepare('SELECT COUNT(*) as c FROM jobs').get() as { c: number };
    if (count.c > 0) return;

    // Create demo recruiter
    const recruiterHash = hashPassword('password123');
    const recruiterResult = db.prepare(
        'INSERT OR IGNORE INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)'
    ).run('Netflix Recruiter', 'recruiter@netflix.com', recruiterHash, 'poster');
    const recruiterId = recruiterResult.lastInsertRowid || 1;

    // Create demo seeker
    const seekerHash = hashPassword('password123');
    db.prepare(
        'INSERT OR IGNORE INTO users (name, email, password_hash, role, skills) VALUES (?, ?, ?, ?, ?)'
    ).run(
        'Alex Developer',
        'alex@example.com',
        seekerHash,
        'seeker',
        JSON.stringify({
            technical: ['React', 'TypeScript', 'Next.js', 'CSS', 'HTML'],
            programming: ['JavaScript', 'Python'],
            tools: ['Git', 'Figma', 'VS Code'],
            soft: ['Communication', 'Teamwork'],
            domain: ['Web Development', 'Frontend Engineering']
        })
    );

    // Seed jobs
    const jobs = [
        {
            title: 'Frontend Intern',
            company: 'Netflix',
            location: 'Remote',
            type: 'internship',
            description: `At Netflix, we want to entertain the world. We are looking for a talented Frontend Intern to join our Core UI team. You will be responsible for building highly performant and accessible user interfaces that reach millions of users daily.

What you will do:
• Develop and maintain web applications using React and Next.js.
• Collaborate closely with design and product teams to deliver pixel-perfect UIs.
• Optimize application performance and bundle sizes.
• Write clean, maintainable, and well-tested code.

Requirements:
• Currently pursuing a degree in Computer Science or related field.
• Strong proficiency in JavaScript/TypeScript and React.
• Experience with CSS architecture and responsive design.
• A keen eye for detail and passion for web performance.`,
            skills: JSON.stringify(['React', 'TypeScript', 'Next.js', 'Redux']),
            salary: '$8,000/mo',
            duration: '3 Months',
            logo: 'N',
            logo_bg: '#E50914',
            deadline: '2026-03-25',
        },
        {
            title: 'Software Engineer',
            company: 'Google',
            location: 'Hybrid (NY)',
            type: 'fulltime',
            description: `Join Google's engineering team to build products that organize the world's information. You'll work on large-scale distributed systems and have the opportunity to impact billions of users.

What you will do:
• Design and build scalable backend services in Go and Python.
• Work with Google Cloud Platform infrastructure.
• Collaborate with cross-functional teams on product development.
• Participate in code reviews and maintain high code quality standards.

Requirements:
• BS/MS in Computer Science or equivalent.
• Strong proficiency in Go, Python, or Java.
• Experience with distributed systems and cloud infrastructure.
• Excellent problem-solving skills.`,
            skills: JSON.stringify(['Go', 'Python', 'GCP']),
            salary: '$140k/yr',
            duration: '',
            logo: 'G',
            logo_bg: '#4285F4',
            deadline: '2026-04-15',
        },
        {
            title: 'Backend Developer',
            company: 'Stripe',
            location: 'Remote',
            type: 'fulltime',
            description: `Stripe is building economic infrastructure for the internet. Join us to work on payment processing systems that handle billions of dollars.

What you will do:
• Build and maintain APIs that power Stripe's payment infrastructure.
• Work with PostgreSQL and distributed databases at scale.
• Implement security best practices for financial data.
• Design systems for high availability and low latency.

Requirements:
• 2+ years of backend development experience.
• Strong knowledge of Node.js and PostgreSQL.
• Experience with AWS or similar cloud platforms.
• Understanding of payment systems is a plus.`,
            skills: JSON.stringify(['Node.js', 'PostgreSQL', 'AWS']),
            salary: '$130k/yr',
            duration: '',
            logo: 'S',
            logo_bg: '#635BFF',
            deadline: '2026-04-30',
        },
        {
            title: 'UI/UX Designer',
            company: 'Figma',
            location: 'Hybrid (SF)',
            type: 'fulltime',
            description: `Join Figma's design team to shape the future of collaborative design tools. You'll work on features used by millions of designers worldwide.

What you will do:
• Design intuitive and beautiful user interfaces.
• Conduct user research and usability testing.
• Create interactive prototypes and design systems.
• Collaborate with engineering to bring designs to life.

Requirements:
• 3+ years of UI/UX design experience.
• Expert-level Figma skills.
• Strong portfolio demonstrating design thinking.
• Experience with user research methodologies.`,
            skills: JSON.stringify(['Figma', 'Prototyping', 'User Research']),
            salary: '$125k/yr',
            duration: '',
            logo: 'F',
            logo_bg: '#A259FF',
            deadline: '2026-04-20',
        },
        {
            title: 'Data Scientist',
            company: 'OpenAI',
            location: 'Remote',
            type: 'fulltime',
            description: `Work at the forefront of AI research at OpenAI. You'll build and train machine learning models that push the boundaries of artificial intelligence.

What you will do:
• Develop and train large-scale machine learning models.
• Analyze datasets and build data pipelines.
• Publish research and contribute to open-source projects.
• Collaborate with researchers on cutting-edge AI problems.

Requirements:
• MS/PhD in Machine Learning, Computer Science, or related field.
• Strong proficiency in Python and PyTorch/TensorFlow.
• Experience with large-scale ML training.
• Published research in ML/AI conferences is a plus.`,
            skills: JSON.stringify(['Python', 'PyTorch', 'Machine Learning']),
            salary: '$160k/yr',
            duration: '',
            logo: 'O',
            logo_bg: '#10A37F',
            deadline: '2026-05-01',
        },
        {
            title: 'DevOps Engineer',
            company: 'Amazon',
            location: 'On-site (Seattle)',
            type: 'fulltime',
            description: `Join Amazon's infrastructure team to build and maintain the systems that power the world's largest e-commerce platform.

What you will do:
• Design and manage CI/CD pipelines.
• Manage Kubernetes clusters and container orchestration.
• Implement infrastructure as code with Terraform.
• Monitor and optimize system performance and reliability.

Requirements:
• 3+ years of DevOps/SRE experience.
• Strong knowledge of Kubernetes and Docker.
• Experience with Terraform and AWS services.
• Understanding of monitoring and observability tools.`,
            skills: JSON.stringify(['Kubernetes', 'Terraform', 'AWS']),
            salary: '$135k/yr',
            duration: '',
            logo: 'A',
            logo_bg: '#FF9900',
            deadline: '2026-04-10',
        },
        {
            title: 'Product Manager',
            company: 'Airbnb',
            location: 'Hybrid (SF)',
            type: 'fulltime',
            description: `Shape the future of travel at Airbnb. You'll lead product development for features that connect millions of people around the world.

What you will do:
• Define product strategy and roadmaps.
• Analyze user data to identify growth opportunities.
• Work with engineering, design, and marketing teams.
• Run experiments and measure product impact.

Requirements:
• 3+ years of product management experience.
• Strong analytical and data-driven decision making.
• Experience with agile methodologies.
• Excellent communication and leadership skills.`,
            skills: JSON.stringify(['Agile', 'Roadmapping', 'Analytics']),
            salary: '$145k/yr',
            duration: '',
            logo: 'AB',
            logo_bg: '#FF385C',
            deadline: '2026-04-25',
        },
    ];

    const insertJob = db.prepare(`
        INSERT INTO jobs (poster_id, title, company, location, type, description, skills, salary, duration, logo, logo_bg, deadline)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const job of jobs) {
        insertJob.run(
            recruiterId, job.title, job.company, job.location, job.type,
            job.description, job.skills, job.salary, job.duration,
            job.logo, job.logo_bg, job.deadline
        );
    }

    // Create some demo applications for Alex
    const alexUser = db.prepare('SELECT id FROM users WHERE email = ?').get('alex@example.com') as { id: number } | undefined;
    if (alexUser) {
        db.prepare('INSERT OR IGNORE INTO applications (job_id, user_id, status, match_score) VALUES (?, ?, ?, ?)').run(1, alexUser.id, 'applied', 95);
        db.prepare('INSERT OR IGNORE INTO applications (job_id, user_id, status, match_score) VALUES (?, ?, ?, ?)').run(2, alexUser.id, 'interviewing', 88);
        db.prepare('INSERT OR IGNORE INTO applications (job_id, user_id, status, match_score) VALUES (?, ?, ?, ?)').run(3, alexUser.id, 'offered', 92);
    }
}
