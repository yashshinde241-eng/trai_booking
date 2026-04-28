import mongoose from 'mongoose';

const bookedBerthSchema = new mongoose.Schema({
  trainId:   { type: String, required: true },
  classCode: { type: String, required: true },
  coach:     { type: String, required: true },
  berth:     { type: String, required: true },  // e.g. "M5", "S2"
  pnr:       { type: String, required: true },
  username:  { type: String, required: true },
});

// Unique constraint — same berth can't be booked twice
bookedBerthSchema.index({ trainId: 1, classCode: 1, coach: 1, berth: 1 }, { unique: true });

export default mongoose.model('BookedBerth', bookedBerthSchema);
