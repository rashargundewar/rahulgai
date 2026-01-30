import mongoose from 'mongoose';

// Ensure Account model is registered if not already
import './CRM';

const BillingAccountSchema = new mongoose.Schema({
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', required: true, unique: true },
    totalDue: { type: Number, default: 0 },
    currentBalance: { type: Number, default: 0 },
    delinquencyStatus: { type: String, enum: ['Good', 'Past Due', 'Cancel Pending', 'Cancelled'], default: 'Good' },
    paymentPlan: { type: String, enum: ['Full Pay', 'Quarterly', 'Monthly'], default: 'Full Pay' },
    nextDueDate: Date,
    createdAt: { type: Date, default: Date.now }
});

const InvoiceSchema = new mongoose.Schema({
    billingAccountId: { type: mongoose.Schema.Types.ObjectId, ref: 'BillingAccount', required: true },
    invoiceNumber: { type: String, required: true },
    amount: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ['Unpaid', 'Paid', 'Partial'], default: 'Unpaid' },
    createdAt: { type: Date, default: Date.now }
});

const TransactionSchema = new mongoose.Schema({
    billingAccountId: { type: mongoose.Schema.Types.ObjectId, ref: 'BillingAccount', required: true },
    type: { type: String, enum: ['Charge', 'Payment', 'Adjustment'], required: true },
    amount: { type: Number, required: true },
    description: String,
    date: { type: Date, default: Date.now }
});

export const BillingAccount = mongoose.models.BillingAccount || mongoose.model('BillingAccount', BillingAccountSchema);
export const Invoice = mongoose.models.Invoice || mongoose.model('Invoice', InvoiceSchema);
export const Transaction = mongoose.models.Transaction || mongoose.model('Transaction', TransactionSchema);
