import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import mongoose from 'mongoose';
import Booking from '../models/Booking.js';

const router = express.Router();
const LOCAL_BOOKINGS_FILE = path.join(process.cwd(), 'data', 'bookings.json');

const isDbConnected = () => mongoose.connection.readyState === 1;

async function saveBookingLocally({ name, email, service, message }) {
  await fs.mkdir(path.dirname(LOCAL_BOOKINGS_FILE), { recursive: true });

  let bookings = [];
  try {
    bookings = JSON.parse(await fs.readFile(LOCAL_BOOKINGS_FILE, 'utf8'));
  } catch {
    // file missing or empty — start fresh
  }

  const booking = {
    _id: `local-${Date.now()}`,
    name,
    email,
    service,
    message,
    status: 'pending',
    createdAt: new Date().toISOString(),
  };

  bookings.push(booking);
  await fs.writeFile(LOCAL_BOOKINGS_FILE, JSON.stringify(bookings, null, 2));
  return booking;
}

// POST /api/bookings — save a new booking from the contact form
router.post('/', async (req, res) => {
  try {
    const { name, email, service, message } = req.body;

    // Basic validation
    if (!name || !email || !service || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    let booking;

    if (isDbConnected()) {
      booking = await Booking.create({ name, email, service, message });
    } else {
      try {
        booking = await saveBookingLocally({ name, email, service, message });
        console.warn('MongoDB offline — booking saved to data/bookings.json');
      } catch (localErr) {
        console.error('Local booking save error:', localErr.message);
        return res.status(503).json({
          success: false,
          message: 'Database is unavailable. Please try again later.',
        });
      }
    }

    return res.status(201).json({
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
    if (isDbConnected()) {
      const bookings = await Booking.find().sort({ createdAt: -1 });
      return res.json({ success: true, count: bookings.length, data: bookings });
    }

    if (process.env.NODE_ENV !== 'production') {
      try {
        const bookings = JSON.parse(await fs.readFile(LOCAL_BOOKINGS_FILE, 'utf8'));
        return res.json({ success: true, count: bookings.length, data: bookings });
      } catch {
        return res.json({ success: true, count: 0, data: [] });
      }
    }

    res.status(503).json({ success: false, message: 'Database is unavailable.' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

export default router;

