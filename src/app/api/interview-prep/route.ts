import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { jobTitle, skills } = await req.json();

        if (!jobTitle) {
            return NextResponse.json({ error: 'Job title is required' }, { status: 400 });
        }

        const groqApiKey = process.env.GROQ_API_KEY;
        if (!groqApiKey) {
            return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
        }

        const skillsText = skills && skills.length > 0 ? skills.join(', ') : 'general software engineering';

        const prompt = `Generate exactly 5 unique interview questions for the role "${jobTitle}" requiring skills: ${skillsText}.

Return ONLY a JSON array of objects, each with "text" (the question) and "difficulty" (one of "Easy", "Medium", "Hard"). Mix difficulties. Make questions specific and practical.`;

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${groqApiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama3-70b-8192',
                response_format: { type: 'json_object' },
                messages: [
                    {
                        role: 'system',
                        content: 'You are a technical interview coach. Return valid JSON only. The response must be a JSON object with key "questions" containing an array of question objects.',
                    },
                    { role: 'user', content: prompt },
                ],
                temperature: 0.7,
            }),
        });

        if (!response.ok) {
            console.error('Groq API error:', await response.text());
            return NextResponse.json({ error: 'Failed to generate questions' }, { status: 500 });
        }

        const data = await response.json();
        const content = data.choices[0]?.message?.content || '{"questions":[]}';
        const parsed = JSON.parse(content);

        return NextResponse.json(parsed.questions || parsed);
    } catch (error: unknown) {
        console.error('Interview prep error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error' },
            { status: 500 }
        );
    }
}
