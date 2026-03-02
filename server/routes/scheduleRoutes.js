import express from 'express';
import mongoose from 'mongoose';
import Schedule from '../models/schedule.js';

const router = express.Router();

router.get('/', async (req, res) => {
  if (mongoose.connection.readyState !== 1) {
    return res.json([]); // Client will use its built-in fallback data
  }
  try {
    const schedule = await Schedule.find();
    res.json(schedule);
  } catch (err) {
    res.json([]);
  }
});

export default router;
