const mongoose = require('mongoose');

// In-memory storage fallback if MongoDB instance is unavailable
const memoryStore = {
  users: [],
  foodLogs: [
    {
      _id: 'log-1',
      userId: 'demo-user-123',
      foodName: 'Oatmeal with Blueberries & Honey',
      calories: 320,
      protein: 12,
      carbs: 58,
      fat: 6,
      fiber: 8,
      sugar: 14,
      servingSize: '1 bowl (250g)',
      mealType: 'Breakfast',
      loggedAt: new Date(Date.now() - 4 * 3600 * 1000).toISOString(),
      aiAnalysis: 'High fiber, heart-healthy breakfast rich in antioxidants.'
    },
    {
      _id: 'log-2',
      userId: 'demo-user-123',
      foodName: 'Grilled Chicken Breast Bowl with Quinoa',
      calories: 480,
      protein: 42,
      carbs: 45,
      fat: 10,
      fiber: 6,
      sugar: 3,
      servingSize: '1 plate (350g)',
      mealType: 'Lunch',
      loggedAt: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
      aiAnalysis: 'Lean protein powerhouse with slow-digesting complex carbs.'
    }
  ]
};

let isConnectedToMongo = false;

const connectDB = async () => {
  try {
    const connStr = process.env.MONGODB_URI || 'mongodb://localhost:27017/nutrition_db';
    await mongoose.connect(connStr, {
      serverSelectionTimeoutMS: 2000
    });
    isConnectedToMongo = true;
    console.log(`✅ Connected to MongoDB: ${mongoose.connection.host}`);
  } catch (error) {
    isConnectedToMongo = false;
    console.warn(`⚠️ MongoDB connection warning (${error.message}). Operating with in-memory fallback store.`);
  }
};

const getIsConnected = () => isConnectedToMongo;

module.exports = { connectDB, getIsConnected, memoryStore };
