import mongoose from 'mongoose';

const aiInsightSchema = new mongoose.Schema({
  fileId: { type: mongoose.Schema.Types.ObjectId, ref: 'File', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  summaryEnglish: String,
  summaryRomanUrdu: String,
  doctorQuestions: [String],
  nutritionTips: [String],
  rawResponse: Object,
  createdAt: { type: Date, default: Date.now }
});

const AiInsight =
  mongoose.models.AiInsight || mongoose.model('AiInsight', aiInsightSchema);
export default AiInsight;
