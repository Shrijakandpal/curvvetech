import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connectDB from './config/db.js';
import authRoutes from './routes/auth.js';
import auth from './middleware/auth.js';
import deviceRoutes from './routes/device.js';
import logRoutes from './routes/logs.js';
import rateLimit, { ipKeyGenerator } from 'express-rate-limit';
import cron from 'node-cron';
import Device from './models/Device.js';

const app = express();
connectDB();
app.use(express.json());

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 100,
  message: { success: false, message: "Too many requests, please try again later." },
  keyGenerator: (req) => req.user?.id || ipKeyGenerator(req)
});

app.use('/api/auth', authRoutes);
app.use('/api/devices', auth, limiter, deviceRoutes);
app.use('/api/devices', auth, limiter, logRoutes);

app.get('/api/protected', auth, (req, res) => {
  res.json({ message: `Hello ${req.user.id}, you accessed a protected route!` });
});

cron.schedule('0 * * * *', async () => {
  try {
    const cutoff = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const result = await Device.updateMany(
      { last_active_at: { $lt: cutoff }, active: true },
      { $set: { active: false } }
    );
    console.log(`${result.modifiedCount} devices deactivated automatically`);
  } catch (err) {
    console.error("Error in auto-deactivate job:", err.message);
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app;
