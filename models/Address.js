import mongoose from 'mongoose';

const AddressSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    street: {
        type: String,
        required: [true, 'Please provide a street address'],
    },
    city: {
        type: String,
        required: [true, 'Please provide a city'],
    },
    state: {
        type: String,
        required: [true, 'Please provide a state'],
    },
    zip: {
        type: String,
        required: [true, 'Please provide a zip code'],
    },
    country: {
        type: String,
        required: [true, 'Please provide a country'],
        default: 'USA',
    },
    email: {
        type: String,
    },
    phone: {
        type: String,
    },
    preferences: {
        contactViaEmail: { type: Boolean, default: false },
        contactViaPhone: { type: Boolean, default: false },
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.Address || mongoose.model('Address', AddressSchema);
