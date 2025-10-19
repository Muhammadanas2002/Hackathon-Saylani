import asyncHandler from 'express-async-handler';
import jwt from 'jsonwebtoken';
import User from '../models/usermodel.js';

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password) throw new Error('Email and password required');

  const exists = await User.findOne({ email });
  if (exists) throw new Error('User already exists');

  const user = await User.create({ name, email, password });
  res.json({ id: user._id, name, email, token: generateToken(user._id) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) throw new Error('Invalid credentials');
  res.json({ id: user._id, name: user.name, email, token: generateToken(user._id) });
});
