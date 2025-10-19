import express from 'express';
import { analyzeFile } from '../controllers/aicontroller.js';
import { protect } from '../middleware/authmiddleware.js';

const router = express.Router();
router.post('/analyze', protect, analyzeFile);

export default router;
