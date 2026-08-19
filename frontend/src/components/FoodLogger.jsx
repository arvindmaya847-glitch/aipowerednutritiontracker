import React, { useState } from 'react';
import { PlusCircle, Utensils, CheckCircle2, Sparkles } from 'lucide-react';
import { logFoodItem } from '../services/api';

export default function FoodLogger({ onLogAdded }) {
  const [formData, setFormData] = useState({
    foodName: '',
    calories: '',
    protein: '',
    carbs: '',
    fat: '',
    fiber: '',
    servingSize: '1 serving',
    mealType: 'Lunch'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const quickPresets = [
    { foodName: 'Avocado Toast & Eggs', calories: 380, protein: 16, carbs: 32, fat: 22, fiber: 7, mealType: 'Breakfast', servingSize: '2 slices' },
    { foodName: 'Grilled Chicken Caesar Salad', calories: 420, protein: 38, carbs: 12, fat: 24, fiber: 4, mealType: 'Lunch', servingSize: '1 large bowl' },
    { foodName: 'Whey Protein Shake', calories: 160, protein: 30, carbs: 4, fat: 2, fiber: 1, mealType: 'Snack', servingSize: '1 scoop (35g)' },
    { foodName: 'Salmon & Quinoa Bowl', calories: 540, protein: 42, carbs: 48, fat: 18, fiber: 6, mealType: 'Dinner', servingSize: '1 bowl (400g)' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.foodName || !formData.calories) return;

    setIsSubmitting(true);
    try {
      await logFoodItem({
        foodName: formData.foodName,
        calories: Number(formData.calories),
        protein: Number(formData.protein || 0),
        carbs: Number(formData.carbs || 0),
        fat: Number(formData.fat || 0),
        fiber: Number(formData.fiber || 0),
        servingSize: formData.servingSize,
        mealType: formData.mealType,
        aiAnalysis: 'Manually logged meal item.'
      });
      setSavedSuccess(true);
      if (onLogAdded) onLogAdded();
      setFormData({
        foodName: '',
        calories: '',
        protein: '',
        carbs: '',
        fat: '',
        fiber: '',
        servingSize: '1 serving',
        mealType: 'Lunch'
      });
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSelectPreset = (preset) => {
    setFormData({
      foodName: preset.foodName,
      calories: preset.calories,
      protein: preset.protein,
      carbs: preset.carbs,
      fat: preset.fat,
      fiber: preset.fiber,
      servingSize: preset.servingSize,
      mealType: preset.mealType
    });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-2xl font-black text-white">Log Custom Meal</h2>
        <p className="text-xs text-slate-400">Add food items directly or pick from quick presets</p>
      </div>

      {/* Quick Presets */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {quickPresets.map((preset, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleSelectPreset(preset)}
            className="p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 text-left transition"
          >
            <span className="text-xs font-bold text-slate-200 block truncate">{preset.foodName}</span>
            <span className="text-[10px] text-emerald-400 font-medium">{preset.calories} kcal • {preset.protein}g P</span>
          </button>
        ))}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
        
        {savedSuccess && (
          <div className="flex items-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 p-3 rounded-2xl font-bold text-xs">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Meal logged successfully to your daily dashboard!
          </div>
        )}

        <div>
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">Food / Meal Name *</label>
          <input
            type="text"
            required
            placeholder="e.g. Grilled Chicken Wrap"
            value={formData.foodName}
            onChange={(e) => setFormData({ ...formData, foodName: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">Meal Category</label>
            <select
              value={formData.mealType}
              onChange={(e) => setFormData({ ...formData, mealType: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="Breakfast">Breakfast</option>
              <option value="Lunch">Lunch</option>
              <option value="Dinner">Dinner</option>
              <option value="Snack">Snack</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1">Serving Size</label>
            <input
              type="text"
              placeholder="e.g. 1 bowl, 250g"
              value={formData.servingSize}
              onChange={(e) => setFormData({ ...formData, servingSize: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-emerald-500"
            />
          </div>
        </div>

        {/* Nutritional values grid */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
          <div>
            <label className="text-[11px] font-bold text-amber-400 uppercase block mb-1">Calories *</label>
            <input
              type="number"
              required
              placeholder="kcal"
              value={formData.calories}
              onChange={(e) => setFormData({ ...formData, calories: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-400 font-extrabold"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-indigo-400 uppercase block mb-1">Protein (g)</label>
            <input
              type="number"
              placeholder="0"
              value={formData.protein}
              onChange={(e) => setFormData({ ...formData, protein: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-indigo-400 font-extrabold"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-cyan-400 uppercase block mb-1">Carbs (g)</label>
            <input
              type="number"
              placeholder="0"
              value={formData.carbs}
              onChange={(e) => setFormData({ ...formData, carbs: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-cyan-400 font-extrabold"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-amber-500 uppercase block mb-1">Fat (g)</label>
            <input
              type="number"
              placeholder="0"
              value={formData.fat}
              onChange={(e) => setFormData({ ...formData, fat: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-amber-500 font-extrabold"
            />
          </div>
          <div>
            <label className="text-[11px] font-bold text-emerald-400 uppercase block mb-1">Fiber (g)</label>
            <input
              type="number"
              placeholder="0"
              value={formData.fiber}
              onChange={(e) => setFormData({ ...formData, fiber: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-emerald-400 font-extrabold"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-3 rounded-2xl shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 text-sm mt-4"
        >
          <PlusCircle className="w-4 h-4" /> Save Meal Entry
        </button>

      </form>
    </div>
  );
}
