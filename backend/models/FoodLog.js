const mongoose = require('mongoose');

const foodLogSchema = new mongoose.Schema({
  userId: { type: String, required: true, default: 'demo-user-123' },
  foodName: { type: String, required: true },
  calories: { type: Number, required: true },
  protein: { type: Number, default: 0 },
  carbs: { type: Number, default: 0 },
  fat: { type: Number, default: 0 },
  fiber: { type: Number, default: 0 },
  sugar: { type: Number, default: 0 },
  servingSize: { type: String, default: '1 serving' },
  mealType: { type: String, enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack'], default: 'Snack' },
  loggedAt: { type: Date, default: Date.now },
  imageUrl: { type: String },
  aiAnalysis: { type: String }
});

module.exports = mongoose.model('FoodLog', foodLogSchema);
