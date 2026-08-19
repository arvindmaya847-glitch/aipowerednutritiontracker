const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, default: 'Alex Morgan' },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  dailyGoals: {
    calories: { type: Number, default: 2200 },
    protein: { type: Number, default: 140 }, // in grams
    carbs: { type: Number, default: 250 },   // in grams
    fat: { type: Number, default: 70 },      // in grams
    fiber: { type: Number, default: 30 },    // in grams
    waterMl: { type: Number, default: 2500 } // in ml
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
