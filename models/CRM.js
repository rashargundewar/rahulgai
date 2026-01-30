import mongoose from 'mongoose';

const AccountSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: String,
    phone: String,
    type: { type: String, enum: ['Individual', 'Business'], default: 'Individual' },
    industry: String,
    createdAt: { type: Date, default: Date.now }
});

const OpportunitySchema = new mongoose.Schema({
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', required: true },
    name: { type: String, required: true },
    policyType: { type: String, enum: ['Auto', 'Home', 'Life', 'Business'], required: true },
    stage: { type: String, enum: ['Prospecting', 'Quoting', 'Bound', 'Closed'], default: 'Prospecting' },
    premiumAmount: Number,
    createdAt: { type: Date, default: Date.now }
});

const CaseSchema = new mongoose.Schema({
    accountId: { type: mongoose.Schema.Types.ObjectId, ref: 'Account', required: true },
    subject: { type: String, required: true },
    priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
    status: { type: String, enum: ['New', 'Working', 'Closed'], default: 'New' },
    createdAt: { type: Date, default: Date.now }
});

const TaskSchema = new mongoose.Schema({
    subject: { type: String, required: true },
    status: { type: String, enum: ['Not Started', 'In Progress', 'Completed'], default: 'Not Started' },
    dueDate: Date,
    createdAt: { type: Date, default: Date.now }
});

export const Account = mongoose.models.Account || mongoose.model('Account', AccountSchema);
export const Opportunity = mongoose.models.Opportunity || mongoose.model('Opportunity', OpportunitySchema);
export const Case = mongoose.models.Case || mongoose.model('Case', CaseSchema);
export const Task = mongoose.models.Task || mongoose.model('Task', TaskSchema);
