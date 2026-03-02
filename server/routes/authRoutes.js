import express from 'express';
import mongoose from 'mongoose';

const router = express.Router();

// Simple User schema for auth
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true, required: true },
    dob: String,
    password: String, // NOTE: In production, always hash passwords with bcrypt
    createdAt: { type: Date, default: Date.now }
});

const User = mongoose.models.User || mongoose.model('User', userSchema);

// POST /api/auth/register
router.post('/register', async (req, res) => {
    try {
        const { name, email, dob, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required.' });
        }
        const existing = await User.findOne({ email });
        if (existing) {
            return res.status(409).json({ message: 'An account with this email already exists.' });
        }
        const user = new User({ name, email, dob, password });
        await user.save();
        res.status(201).json({ message: 'Account created successfully.', user: { name, email } });
    } catch (err) {
        console.error('Register error:', err);
        res.status(500).json({ message: 'Server error during registration.' });
    }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({ message: 'Email and password are required.' });
        }
        const user = await User.findOne({ email, password });
        if (!user) {
            return res.status(401).json({ message: 'Invalid email or password.' });
        }
        res.json({ message: 'Login successful.', user: { name: user.name, email: user.email } });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ message: 'Server error during login.' });
    }
});

export default router;
