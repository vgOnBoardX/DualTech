import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import bookingRoutes from '../server/routes/bookings.js';

dotenv.config();

const app = express();

// Middleware
app.use(cors({ origin: process.env.CLIENT_URL || '*' }));
app.use(express.json());

// Routes
app.use('/api/bookings', bookingRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', db: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' });
});

// MongoDB connection options
const mongooseOptions = {
  serverSelectionTimeoutMS: 10000,
  socketTimeoutMS: 45000,
};

// Connect to MongoDB (but don't block for serverless)
if (process.env.MONGODB_URI) {
  mongoose.connect(process.env.MONGODB_URI, mongooseOptions).catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });
}

// Export for Vercel serverless
export default app;
