const express = require('express');
const router = express.Router();
const FoodLog = require('../models/FoodLog');
const { getIsConnected, memoryStore } = require('../config/db');

// Get food logs & daily summary
router.get('/logs', async (req, res) => {
  try {
    let logs = [];
    if (getIsConnected()) {
      logs = await FoodLog.find({ userId: 'demo-user-123' }).sort({ loggedAt: -1 });
    } else {
      logs = [...memoryStore.foodLogs];
    }

    // Calculate daily totals
    const summary = logs.reduce(
      (acc, log) => {
        acc.totalCalories += Number(log.calories || 0);
        acc.totalProtein += Number(log.protein || 0);
        acc.totalCarbs += Number(log.carbs || 0);
        acc.totalFat += Number(log.fat || 0);
        acc.totalFiber += Number(log.fiber || 0);
        acc.totalSugar += Number(log.sugar || 0);
        return acc;
      },
      { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0, totalFiber: 0, totalSugar: 0 }
    );

    res.json({
      success: true,
      summary,
      count: logs.length,
      logs
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new food log entry
router.post('/logs', async (req, res) => {
  try {
    const { foodName, calories, protein, carbs, fat, fiber, sugar, servingSize, mealType, aiAnalysis, imageUrl } = req.body;

    const newLogData = {
      userId: 'demo-user-123',
      foodName: foodName || 'Scanned Food Item',
      calories: Number(calories || 0),
      protein: Number(protein || 0),
      carbs: Number(carbs || 0),
      fat: Number(fat || 0),
      fiber: Number(fiber || 0),
      sugar: Number(sugar || 0),
      servingSize: servingSize || '1 serving',
      mealType: mealType || 'Snack',
      loggedAt: new Date(),
      imageUrl: imageUrl || '',
      aiAnalysis: aiAnalysis || ''
    };

    if (getIsConnected()) {
      const createdLog = await FoodLog.create(newLogData);
      return res.status(201).json({ success: true, log: createdLog });
    } else {
      const createdLog = {
        _id: 'log-' + Date.now(),
        ...newLogData,
        loggedAt: newLogData.loggedAt.toISOString()
      };
      memoryStore.foodLogs.unshift(createdLog);
      return res.status(201).json({ success: true, log: createdLog });
    }
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete food log entry
router.delete('/logs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (getIsConnected()) {
      await FoodLog.findByIdAndDelete(id);
    } else {
      memoryStore.foodLogs = memoryStore.foodLogs.filter((item) => item._id !== id);
    }
    res.json({ success: true, message: 'Log deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
