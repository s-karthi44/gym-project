import express from 'express';
import Plan from '../models/plan.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const plans = await Plan.find();
    res.json(plans);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching plans' });
  }
});

export default router;
