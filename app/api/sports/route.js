import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import PlayerAvailability from '@/models/PlayerAvailability';

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const city = searchParams.get('city');
        const sport = searchParams.get('sport');

        await dbConnect();

        let filter = {};
        if (city) {
            // Escape regex characters just in case
            const safeCity = city.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            filter.city = new RegExp(safeCity, 'i');
        }
        if (sport) {
            const safeSport = sport.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            filter.sport = new RegExp(safeSport, 'i');
        }

        const players = await PlayerAvailability.find(filter).sort({ createdAt: -1 }).limit(50);

        return NextResponse.json({ success: true, count: players.length, data: players });
    } catch (error) {
        console.error('Sports API Error:', error);
        return NextResponse.json({ success: false, error: 'Failed to fetch players' }, { status: 500 });
    }
}

export async function POST(request) {
    try {
        const body = await request.json();

        // Basic validation
        if (!body.name || !body.contactNumber || !body.city || !body.sport || !body.availableTime) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        await dbConnect();

        const player = await PlayerAvailability.create(body);

        return NextResponse.json({ success: true, data: player });
    } catch (error) {
        console.error('Sports API Error:', error);
        return NextResponse.json({ success: false, error: error.message || 'Failed to register player' }, { status: 500 });
    }
}
