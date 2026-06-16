import { NextResponse } from 'next/server';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const pdf = require('pdf-parse');

export async function POST(req: Request) {
    try {
        const formData = await req.formData();
        const file = formData.get('file') as File | null;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        let extractedText = '';

        if (file.type === 'application/pdf') {
            const buffer = await file.arrayBuffer();
            const nodeBuffer = Buffer.from(buffer);
            const pdfData = await pdf(nodeBuffer);
            extractedText = pdfData.text;
        } else {
            // For text files
            extractedText = await file.text();
        }

        if (!extractedText || extractedText.trim() === '') {
            return NextResponse.json({ error: 'Could not extract text from the file.' }, { status: 400 });
        }

        const groqApiKey = process.env.GROQ_API_KEY;
        if (!groqApiKey) {
            console.error('GROQ_API_KEY is not set');
            return NextResponse.json({ error: 'Server configuration error' }, { status: 500 });
        }

        const promptText = `Extract all skills from this resume text and categorize them. Return ONLY a JSON object with exactly these keys: "technical", "programming", "tools", "soft", "domain". Each key maps to an array of skill strings. Be thorough. Return only valid JSON.\n\nResume:\n${extractedText.substring(0, 40000)}`;

        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${groqApiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: 'llama3-70b-8192',
                response_format: { type: "json_object" },
                messages: [
                    {
                        role: 'system',
                        content: 'You are a precise resume parser. You always output valid JSON adhering strictly to the requested schema. You do not include markdown blocks or conversational text.'
                    },
                    {
                        role: 'user',
                        content: promptText
                    }
                ],
                temperature: 0.1, // Low temp for extraction consistency
            }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            console.error('Groq API Error:', errorData);
            return NextResponse.json({ error: 'Failed to process resume via AI.' }, { status: response.status });
        }

        const data = await response.json();
        const content = data.choices[0]?.message?.content || '{}';

        // Safety parse just in case
        const parsed = JSON.parse(content);

        return NextResponse.json(parsed);
    } catch (error: unknown) {
        console.error('Extraction Error:', error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : 'Internal server error during extraction' },
            { status: 500 }
        );
    }
}
