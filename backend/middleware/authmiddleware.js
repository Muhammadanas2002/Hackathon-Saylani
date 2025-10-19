import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/usermodel.js';

export const protect = asyncHandler(async (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith('Bearer ')) {
    res.status(401);
    throw new Error('Token missing');
  }
  const token = auth.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    if (!req.user) throw new Error('User not found');
    next();
  } catch (e) {
    res.status(401);
    throw new Error('Invalid token');
  }
});
