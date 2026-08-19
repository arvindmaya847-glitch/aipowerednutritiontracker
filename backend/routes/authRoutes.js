const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { getIsConnected, memoryStore } = require('../config/db');

// Get user profile & daily goals
router.get('/profile', async (req, res) => {
  try {
    if (getIsConnected()) {
      let user = await User.findOne({ email: 'user@example.com' });
      if (!user) {
        user = await User.create({
          name: 'Alex Morgan',
          email: 'user@example.com',
          password: 'hashedpassword',
          dailyGoals: { calories: 2200, protein: 140, carbs: 250, fat: 70, fiber: 30, waterMl: 2500 }
        });
      }
      return res.json({ success: true, user });
    } else {
      let user = memoryStore.users[0];
      if (!user) {
        user = {
          _id: 'demo-user-123',
          name: 'Alex Morgan',
          email: 'user@example.com',
          dailyGoals: { calories: 2200, protein: 140, carbs: 250, fat: 70, fiber: 30, waterMl: 2500 }
        };
        memoryStore.users.push(user);
      }
      return res.json({ success: true, user });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update daily nutrition goals
router.put('/goals', async (req, res) => {
  try {
    const { calories, protein, carbs, fat, fiber, waterMl } = req.body;
    const newGoals = { calories, protein, carbs, fat, fiber, waterMl };

    if (getIsConnected()) {
      const user = await User.findOneAndUpdate(
        { email: 'user@example.com' },
        { $set: { dailyGoals: newGoals } },
        { new: true, upsert: true }
      );
      return res.json({ success: true, user });
    } else {
      if (memoryStore.users.length === 0) {
        memoryStore.users.push({
          _id: 'demo-user-123',
          name: 'Alex Morgan',
          email: 'user@example.com',
          dailyGoals: newGoals
        });
      } else {
        memoryStore.users[0].dailyGoals = { ...memoryStore.users[0].dailyGoals, ...newGoals };
      }
      return res.json({ success: true, user: memoryStore.users[0] });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
