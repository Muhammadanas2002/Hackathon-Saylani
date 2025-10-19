import asyncHandler from 'express-async-handler';
import multer from 'multer';
import { storage } from '../config/cloudnary.js';
import File from '../models/filemodel.js';

const upload = multer({ storage });

export const uploadSingle = [
  upload.single('file'),
  asyncHandler(async (req, res) => {
    if (!req.file) throw new Error('File required');
    const fileUrl = req.file.path || req.file.secure_url;
    const file = await File.create({
      userId: req.user.id,
      fileUrl,
      fileName: req.file.originalname,
      fileType: req.file.mimetype.includes('pdf') ? 'pdf' : 'image'
    });
    res.json(file);
  })
];

export const listUserFiles = asyncHandler(async (req, res) => {
  const files = await File.find({ userId: req.user.id }).sort({ uploadedAt: -1 });
  res.json(files);
});
