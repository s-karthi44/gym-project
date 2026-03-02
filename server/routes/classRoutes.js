import express from 'express';
import mongoose from 'mongoose';
import Class from '../models/class.js';

const router = express.Router();

router.get('/', async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.json([]); // Client will use its built-in fallback data
  }
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (err) {
    res.json([]);
  }
});

export default router;
