import asyncHandler from 'express-async-handler';
import Vital from '../models/vital.js';

export const addVital = asyncHandler(async (req, res) => {
  const { date, bp, sugar, weight, notes } = req.body;
  const vital = await Vital.create({ userId: req.user.id, date, bp, sugar, weight, notes });
  res.json(vital);
});

export const getUserVitals = asyncHandler(async (req, res) => {
  const vitals = await Vital.find({ userId: req.user.id }).sort({ date: -1 });
  res.json(vitals);
});
