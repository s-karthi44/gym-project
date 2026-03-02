import express from 'express';
import Contact from '../models/contact.js';
const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const newMsg = new Contact(req.body);
    await newMsg.save();
    res.status(201).json({ message: 'Message received successfully!' });
  } catch (err) {
    res.status(500).json({ message: 'Error saving contact message' });
  }
});

export default router;
