import express from 'express';
import Booking from '../models/Booking.js';

const router = express.Router();

// POST /api/bookings — save a new booking from the contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, service, message } = req.body;

    // Basic validation
    if (!name || !email || !service || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    const booking = await Booking.create({ name, email, service, message });

    res.status(201).json({
      success: true,
      message: 'Booking saved successfully.',
      data: booking,
    });
  } catch (err) {
    console.error('Booking save error:', err.message);
    res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
});

// GET /api/bookings — list all bookings (admin use)
router.get('/', async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json({ success: true, count: bookings.length, data: bookings });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;
