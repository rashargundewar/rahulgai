import mongoose from 'mongoose';

const PlayerAvailabilitySchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Please provide a name'],
        maxlength: [60, 'Name cannot be more than 60 characters'],
    },
    contactNumber: {
        type: String,
        required: [true, 'Please provide a contact number'],
    },
    city: {
        type: String,
        required: [true, 'Please provide a city'],
        index: true,
    },
    sport: {
        type: String,
        required: [true, 'Please provide a sport'],
        index: true,
    },
    availableTime: {
        type: String, // Free text for flexibility e.g. "Weekends", "Mon-Fri 6PM"
        required: [true, 'Please provide available time'],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.PlayerAvailability || mongoose.model('PlayerAvailability', PlayerAvailabilitySchema);
