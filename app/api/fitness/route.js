import { NextResponse } from 'next/server';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const muscle = searchParams.get('muscle');
    const difficulty = searchParams.get('difficulty');

    if (!muscle) {
        return NextResponse.json({ error: 'Muscle parameter is required' }, { status: 400 });
    }

    const apiKey = process.env.API_NINJAS_KEY;

    if (!apiKey) {
        return NextResponse.json({ error: 'Server configuration error: API Key missing' }, { status: 500 });
    }

    try {
        const res = await fetch(`https://api.api-ninjas.com/v1/exercises?muscle=${muscle}&difficulty=${difficulty || ''}`, {
            headers: {
                'X-Api-Key': apiKey
            }
        });

        if (!res.ok) {
            const errorData = await res.text();
            throw new Error(`API Error: ${res.status} ${errorData}`);
        }

        const data = await res.json();
        return NextResponse.json(data);

    } catch (error) {
        console.error('Fitness API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch exercises' }, { status: 500 });
    }
}
