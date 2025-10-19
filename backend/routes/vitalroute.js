import express from 'express';
import { addVital, getUserVitals } from '../controllers/vitalcontroller.js';
import { protect } from '../middleware/authmiddleware.js';

const router = express.Router();
router.post('/add', protect, addVital);
router.get('/me', protect, getUserVitals);

export default router;
