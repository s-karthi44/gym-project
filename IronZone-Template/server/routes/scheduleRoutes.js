import express from 'express';
import Schedule from '../models/schedule.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const schedule = await Schedule.find();
    res.json(schedule);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching schedule' });
  }
});

export default router;
