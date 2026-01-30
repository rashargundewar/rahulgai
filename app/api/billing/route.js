import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import { BillingAccount, Invoice, Transaction } from '@/models/Billing';
import { Account } from '@/models/CRM';

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const id = searchParams.get('id'); // Can be AccountId or BillingAccountId

    await dbConnect();

    try {
        if (type === 'init') {
            // Check for CRM Accounts without Billing Accounts and create them
            const crmAccounts = await Account.find({});
            const stats = { created: 0 };

            for (const acc of crmAccounts) {
                const exists = await BillingAccount.findOne({ accountId: acc._id });
                if (!exists) {
                    await BillingAccount.create({
                        accountId: acc._id,
                        paymentPlan: 'Monthly',
                        nextDueDate: new Date(new Date().setDate(new Date().getDate() + 30))
                    });
                    stats.created++;
                }
            }
            return NextResponse.json(stats);
        }

        if (type === 'account') {
            // Fetch all billing accounts with CRM details
            const accounts = await BillingAccount.find().populate('accountId', 'name email type').sort({ delinquencyStatus: -1 });
            return NextResponse.json(accounts);
        }

        if (type === 'details' && id) {
            const invoices = await Invoice.find({ billingAccountId: id }).sort({ dueDate: 1 });
            const transactions = await Transaction.find({ billingAccountId: id }).sort({ date: -1 });
            return NextResponse.json({ invoices, transactions });
        }

        return NextResponse.json({ error: 'Invalid request' }, { status: 400 });

    } catch (error) {
        console.error('Billing API Error:', error);
        return NextResponse.json({ error: 'Failed to fetch billing data' }, { status: 500 });
    }
}

export async function POST(request) {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const body = await request.json();

    await dbConnect();

    try {
        if (type === 'invoice') {
            // Generate Invoice (Simulated logic typically run by a batch job)
            const { billingAccountId, amount, dueDate } = body;

            // 1. Create Invoice
            const invoice = await Invoice.create({
                billingAccountId,
                invoiceNumber: `INV-${Date.now()}`,
                amount,
                dueDate: new Date(dueDate)
            });

            // 2. Create Transaction (Charge)
            await Transaction.create({
                billingAccountId,
                type: 'Charge',
                amount: amount,
                description: `Invoice #${invoice.invoiceNumber} Generated`
            });

            // 3. Update Account Balance
            await BillingAccount.findByIdAndUpdate(billingAccountId, {
                $inc: { currentBalance: amount, totalDue: amount }
            });

            return NextResponse.json(invoice);
        }

        if (type === 'payment') {
            const { billingAccountId, amount } = body;

            // 1. Create Transaction (Payment)
            await Transaction.create({
                billingAccountId,
                type: 'Payment',
                amount: -amount, // stored as negative to reduce balance in sum simply, or handle logic elsewhere. Standard ledger usually keeps positive and subtracts.
                // Let's stick to: Charge adds to balance, Payment subtracts.
                // So if we use $inc, Payment amount should be negative passed to inc, but Transaction logic might prefer absolute.
                // Let's store Transaction as absolute value but type distinguishes.
                description: 'Online Payment'
            });

            // 2. Update Account
            const account = await BillingAccount.findByIdAndUpdate(billingAccountId, {
                $inc: { currentBalance: -amount, totalDue: -amount }
            }, { new: true });

            // 3. Close oldest unpaid invoices (simple FIFO)
            // In a real system, we'd match exact amounts, but here we just mark paid if balance drops.
            // Simplified: If Current Balance <= 0, mark all as paid.
            if (account.currentBalance <= 0) {
                await Invoice.updateMany(
                    { billingAccountId, status: 'Unpaid' },
                    { status: 'Paid' }
                );
                // Reset Delinquency if paid up
                if (account.delinquencyStatus !== 'Good') {
                    await BillingAccount.findByIdAndUpdate(billingAccountId, { delinquencyStatus: 'Good' });
                }
            }

            return NextResponse.json({ success: true, newBalance: account.currentBalance });
        }

        return NextResponse.json({ error: 'Invalid type' }, { status: 400 });

    } catch (error) {
        console.error('Billing POST Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
