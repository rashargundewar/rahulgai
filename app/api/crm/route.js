import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { Account, Opportunity, Case, Task } from '@/models/CRM';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    await dbConnect();

    try {
        if (type === 'stats') {
            const opportunityCount = await Opportunity.countDocuments({ stage: { $ne: 'Closed' } });
            const caseCount = await Case.countDocuments({ status: { $ne: 'Closed' } });
            const taskCount = await Task.countDocuments({ status: { $ne: 'Completed' } });
            const recentActivity = await Account.find().sort({ createdAt: -1 }).limit(5);

            return NextResponse.json({
                opportunityCount,
                caseCount,
                taskCount,
                recentActivity
            });
        }

        if (type === 'account') {
            const accounts = await Account.find().sort({ createdAt: -1 });
            return NextResponse.json(accounts);
        }

        if (type === 'opportunity') {
            const opportunities = await Opportunity.find().populate('accountId', 'name').sort({ createdAt: -1 });
            return NextResponse.json(opportunities);
        }

        if (type === 'case') {
            const cases = await Case.find().populate('accountId', 'name').sort({ createdAt: -1 });
            return NextResponse.json(cases);
        }

        if (type === 'task') {
            const tasks = await Task.find().sort({ dueDate: 1 });
            return NextResponse.json(tasks);
        }

        return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 });

    } catch (error) {
        console.error('CRM API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch CRM data' }, { status: 500 });
    }
}

export async function POST(request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const body = await request.json();

    await dbConnect();

    try {
        if (type === 'account') {
            const account = await Account.create(body);
            return NextResponse.json(account);
        }
        if (type === 'opportunity') {
            const opportunity = await Opportunity.create(body);
            return NextResponse.json(opportunity);
        }
        if (type === 'case') {
            const newCase = await Case.create(body);
            return NextResponse.json(newCase);
        }
        if (type === 'task') {
            const task = await Task.create(body);
            return NextResponse.json(task);
        }

        return NextResponse.json({ error: 'Invalid type parameter' }, { status: 400 });

    } catch (error) {
        console.error('CRM Create Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function PUT(request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const body = await request.json();

    await dbConnect();

    try {
        if (type === 'opportunity' && body.id) {
            const updated = await Opportunity.findByIdAndUpdate(body.id, { stage: body.stage }, { new: true });
            return NextResponse.json(updated);
        }
        if (type === 'case' && body.id) {
            const updated = await Case.findByIdAndUpdate(body.id, { status: body.status }, { new: true });
            return NextResponse.json(updated);
        }
        if (type === 'task' && body.id) {
            const updated = await Task.findByIdAndUpdate(body.id, { status: body.status }, { new: true });
            return NextResponse.json(updated);
        }

        return NextResponse.json({ error: 'Invalid update request' }, { status: 400 });
    } catch (error) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
