import axios from 'axios';

const GEMINI_API_URL = process.env.GEMINI_API_URL;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

export async function analyzeReportWithGemini({ fileUrl }) {
  const prompt = `
You are a health report assistant. Analyze this file: ${fileUrl}.
Return English summary, Roman Urdu explanation, doctor questions, and nutrition tips.
`;

  const res = await axios.post(
    GEMINI_API_URL,
    { input: prompt, fileUrl },
    {
      headers: {
        Authorization: `Bearer ${GEMINI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );

  return res.data || {};
}
