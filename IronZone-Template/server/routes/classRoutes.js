import express from 'express';
import Class from '../models/class.js';
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const classes = await Class.find();
    res.json(classes);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching classes' });
  }
});

export default router;
