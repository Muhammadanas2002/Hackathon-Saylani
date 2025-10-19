import mongoose from 'mongoose';

const vitalSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: Date,
  bp: String,
  sugar: Number,
  weight: Number,
  notes: String,
  createdAt: { type: Date, default: Date.now }
});

const Vital = mongoose.models.Vital || mongoose.model('Vital', vitalSchema);
export default Vital;
