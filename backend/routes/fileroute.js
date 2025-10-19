import express from 'express';
import { uploadSingle, listUserFiles } from '../controllers/filecontroller.js';
import { protect } from '../middleware/authmiddleware.js';

const router = express.Router();
router.post('/upload', protect, uploadSingle);
router.get('/me', protect, listUserFiles);

export default router;
