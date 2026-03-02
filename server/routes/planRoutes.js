import express from 'express';
import mongoose from 'mongoose';
import Plan from '../models/plan.js';

const router = express.Router();

// Static fallback data — returned instantly when DB is unavailable
const FALLBACK_PLANS = [
  {
    _id: 'starter',
    name: 'Starter',
    tagline: 'Perfect to get going',
    price: '29',
    currency: '$',
    period: 'per month',
    badge: null,
    featured: false,
    features: [
      { text: 'Gym floor access (5 AM – 11 PM)', active: true },
      { text: '2 group classes per week', active: true },
      { text: 'Locker room access', active: true },
      { text: 'App-based workout tracking', active: true },
      { text: 'Personal trainer sessions', active: false },
      { text: 'Nutrition coaching', active: false },
      { text: 'Body composition scans', active: false },
    ],
  },
  {
    _id: 'pro',
    name: 'Pro',
    tagline: 'Our most popular plan',
    price: '59',
    currency: '$',
    period: 'per month',
    badge: 'Most Popular',
    featured: true,
    features: [
      { text: 'Unlimited gym access', active: true },
      { text: 'Unlimited group classes', active: true },
      { text: '4 PT sessions per month', active: true },
      { text: 'Body composition scans', active: true },
      { text: 'Priority class booking', active: true },
      { text: 'Nutrition coaching', active: false },
      { text: 'Dedicated wellness coach', active: false },
    ],
  },
  {
    _id: 'elite',
    name: 'Elite',
    tagline: 'Full transformation package',
    price: '99',
    currency: '$',
    period: 'per month',
    badge: null,
    featured: false,
    features: [
      { text: 'Unlimited gym access', active: true },
      { text: 'Unlimited group classes', active: true },
      { text: '8 PT sessions per month', active: true },
      { text: 'Monthly body composition scans', active: true },
      { text: 'Dedicated nutrition coach', active: true },
      { text: 'Priority class booking', active: true },
      { text: 'Dedicated wellness coach', active: true },
    ],
  },
];

router.get('/', async (req, res) => {
  // If MongoDB is not connected, return static data immediately (no timeout wait)
  const dbState = mongoose.connection.readyState;
  if (dbState !== 1) {
    return res.json(FALLBACK_PLANS);
  }

  try {
    const plans = await Plan.find();
    res.json(plans.length ? plans : FALLBACK_PLANS);
  } catch (err) {
    res.json(FALLBACK_PLANS);
  }
});

export default router;
