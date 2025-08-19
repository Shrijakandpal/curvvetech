import express from 'express';
import auth from '../middleware/auth.js';
import Device from '../models/Device.js';

const router = express.Router();

router.post('/', auth, async (req, res) => {
  try {
    const { name, type, status } = req.body;

    if (!name || !type) {
      return res.status(400).json({ message: "Name and type are required" });
    }

    const device = new Device({
      userId: req.user.id,
      name,
      type,
      status: status || "OFF",
    });

    await device.save();
    res.status(201).json({ message: "Device registered successfully", device });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.get('/', auth, async (req, res) => {
  try {
    const { type, status } = req.query;

    const filters = { userId: req.user.id };
    if (type) filters.type = type;
    if (status) filters.status = status;

    const devices = await Device.find(filters);
    res.json(devices);
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.patch('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    let device = await Device.findOne({ _id: id, userId: req.user.id });
    if (!device) {
      return res.status(404).json({ message: "Device not found" });
    }

    device = await Device.findByIdAndUpdate(id, req.body, { new: true });
    res.json({ message: "Device updated successfully", device });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const device = await Device.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!device) {
      return res.status(404).json({ message: "Device not found" });
    }

    res.json({ message: "Device removed successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});


router.post('/:id/heartbeat', auth, async (req, res) => {
  try {
    const { id } = req.params;

    const device = await Device.findOneAndUpdate(
      { _id: id, userId: req.user.id },
      { last_active_at: new Date() },  
      { new: true }
    );

    if (!device) {
      return res.status(404).json({ message: "Device not found" });
    }

    res.json({ message: "Heartbeat updated", device });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

export default router;
