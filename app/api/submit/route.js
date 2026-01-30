import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Address from '@/models/Address';

export async function POST(request) {
    try {
        const body = await request.json();

        // Basic server-side validation
        if (!body.name || !body.street || !body.city || !body.state || !body.zip || !body.country) {
            return NextResponse.json(
                { error: 'Missing required fields' },
                { status: 400 }
            );
        }

        await dbConnect();

        const newEntry = await Address.create(body);

        return NextResponse.json({ success: true, id: newEntry._id });
    } catch (error) {
        console.error('Submission error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
