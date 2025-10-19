import asyncHandler from 'express-async-handler';
import File from '../models/filemodel.js';
import AiInsight from '../models/aiInsight.js';
import { analyzeReportWithGemini } from '../utils/gemini.js';

export const analyzeFile = asyncHandler(async (req, res) => {
  const { fileId } = req.body;
  const file = await File.findById(fileId);
  if (!file) throw new Error('File not found');
  if (file.userId.toString() !== req.user.id) throw new Error('Forbidden');

  const result = await analyzeReportWithGemini({ fileUrl: file.fileUrl });
  const ai = await AiInsight.create({
    fileId,
    userId: req.user.id,
    summaryEnglish: result.summaryEnglish,
    summaryRomanUrdu: result.summaryRomanUrdu,
    doctorQuestions: result.doctorQuestions,
    nutritionTips: result.nutritionTips
  });
  res.json(ai);
});
