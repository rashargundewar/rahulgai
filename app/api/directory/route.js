import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Address from '@/models/Address';

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const query = searchParams.get('q');

        await dbConnect();

        let filter = {};
        if (query) {
            // Escape special characters for regex search to prevent crashes on inputs like "(555)"
            const safeQuery = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            const regex = new RegExp(safeQuery, 'i');

            filter = {
                $or: [
                    { name: regex },
                    { email: regex },
                    { phone: regex },
                    { city: regex },
                    { state: regex }
                ]
            };
        }

        // Fetch addresses, sorted by newest first
        const addresses = await Address.find(filter).sort({ createdAt: -1 }).limit(50);

        return NextResponse.json({ success: true, count: addresses.length, data: addresses });
    } catch (error) {
        console.error('Directory API Error:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch directory' },
            { status: 500 }
        );
    }
}
