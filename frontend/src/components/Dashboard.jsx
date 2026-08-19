import React from 'react';
import { Scan, Flame, Dumbbell, Wheat, Droplet, Sparkles, Trash2, Plus, ArrowUpRight } from 'lucide-react';

export default function Dashboard({ summary, logs, userGoals, onOpenScanner, onOpenLogger, onDeleteLog, onOpenCoach }) {
  const calories = summary?.totalCalories || 0;
  const targetCalories = userGoals?.calories || 2200;
  const calPercent = Math.min(Math.round((calories / targetCalories) * 100), 100);

  const protein = summary?.totalProtein || 0;
  const targetProtein = userGoals?.protein || 140;

  const carbs = summary?.totalCarbs || 0;
  const targetCarbs = userGoals?.carbs || 250;

  const fat = summary?.totalFat || 0;
  const targetFat = userGoals?.fat || 70;

  const fiber = summary?.totalFiber || 0;
  const targetFiber = userGoals?.fiber || 30;

  return (
    <div className="space-y-8">
      
      {/* Top Banner & Quick Actions */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/20 p-6 md:p-8 shadow-2xl">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm mb-2">
              <Sparkles className="w-4 h-4 animate-pulse" /> AI Daily Nutrition Overview
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Good day, Alex! 👋
            </h1>
            <p className="text-slate-300 mt-1 max-w-xl text-sm sm:text-base">
              You've logged <span className="text-emerald-400 font-bold">{calories} kcal</span> today. 
              {calories < targetCalories ? ` You need ${targetCalories - calories} kcal more to meet your target.` : " You've reached your daily calorie goal!"}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={onOpenScanner}
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-3 rounded-2xl font-extrabold shadow-lg shadow-emerald-500/25 transition-all transform hover:-translate-y-0.5 text-sm"
            >
              <Scan className="w-5 h-5" />
              Scan Food Label with AI
            </button>
            <button
              onClick={onOpenLogger}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 px-4 py-3 rounded-2xl font-bold transition-all text-sm"
            >
              <Plus className="w-4 h-4 text-emerald-400" />
              Add Meal
            </button>
            <button
              onClick={onOpenCoach}
              className="flex items-center gap-2 bg-teal-500/10 hover:bg-teal-500/20 text-teal-300 border border-teal-500/30 px-4 py-3 rounded-2xl font-bold transition-all text-sm"
            >
              <Sparkles className="w-4 h-4" />
              Ask AI Coach
            </button>
          </div>
        </div>
      </div>

      {/* Main Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Calorie Goal Big Card */}
        <div className="glass-card rounded-3xl p-6 border border-slate-800 flex flex-col justify-between relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-bold text-slate-200 text-base">Energy Consumption</h3>
                <p className="text-xs text-slate-400">Daily Target: {targetCalories} kcal</p>
              </div>
            </div>
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-800 text-emerald-400 border border-slate-700">
              {calPercent}% Completed
            </span>
          </div>

          <div className="my-4 text-center">
            <div className="text-5xl font-black text-white tracking-tight">
              {calories} <span className="text-lg font-bold text-slate-400">/ {targetCalories} kcal</span>
            </div>
            <p className="text-xs text-slate-400 mt-1">Remaining: {Math.max(0, targetCalories - calories)} kcal</p>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="w-full bg-slate-800 h-3.5 rounded-full overflow-hidden p-0.5 border border-slate-700">
              <div
                className="bg-gradient-to-r from-amber-500 via-emerald-400 to-teal-400 h-full rounded-full transition-all duration-500 shadow-md shadow-emerald-500/20"
                style={{ width: `${calPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Macronutrients Grid */}
        <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-4">
          
          {/* Protein */}
          <div className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-indigo-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Protein</span>
              <Dumbbell className="w-4 h-4" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{protein}g</div>
              <p className="text-xs text-slate-400">Target: {targetProtein}g</p>
            </div>
            <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-indigo-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round((protein / targetProtein) * 100))}%` }}
              />
            </div>
          </div>

          {/* Carbs */}
          <div className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-cyan-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Carbs</span>
              <Wheat className="w-4 h-4" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{carbs}g</div>
              <p className="text-xs text-slate-400">Target: {targetCarbs}g</p>
            </div>
            <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-cyan-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round((carbs / targetCarbs) * 100))}%` }}
              />
            </div>
          </div>

          {/* Fats */}
          <div className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-amber-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Fat</span>
              <Droplet className="w-4 h-4" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{fat}g</div>
              <p className="text-xs text-slate-400">Target: {targetFat}g</p>
            </div>
            <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-amber-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round((fat / targetFat) * 100))}%` }}
              />
            </div>
          </div>

          {/* Fiber */}
          <div className="glass-card rounded-2xl p-4 border border-slate-800 flex flex-col justify-between">
            <div className="flex items-center justify-between text-emerald-400 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Fiber</span>
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{fiber}g</div>
              <p className="text-xs text-slate-400">Target: {targetFiber}g</p>
            </div>
            <div className="mt-3 w-full bg-slate-800 h-2 rounded-full overflow-hidden">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-500"
                style={{ width: `${Math.min(100, Math.round((fiber / targetFiber) * 100))}%` }}
              />
            </div>
          </div>

        </div>

      </div>

      {/* Today's Food Journal Section */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              Today's Food Journal
              <span className="text-xs bg-slate-800 text-emerald-400 px-2.5 py-0.5 rounded-full border border-slate-700 font-semibold">
                {logs.length} Meals Logged
              </span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">Real-time log of scanned & added meals</p>
          </div>

          <button
            onClick={onOpenLogger}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 hover:text-emerald-300 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl transition"
          >
            <Plus className="w-3.5 h-3.5" /> Log Custom Meal
          </button>
        </div>

        {logs.length === 0 ? (
          <div className="text-center py-12 border-2 border-dashed border-slate-800 rounded-2xl">
            <Scan className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <h3 className="font-bold text-slate-300">No meals logged yet today</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              Scan a nutrition label with AI camera or pick a meal to start tracking your daily calories.
            </p>
            <button
              onClick={onOpenScanner}
              className="mt-4 bg-emerald-500 text-slate-950 px-4 py-2 rounded-xl text-xs font-extrabold hover:bg-emerald-400 transition"
            >
              Scan Food Label
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {logs.map((item) => (
              <div
                key={item._id}
                className="group flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition"
              >
                <div className="flex items-start space-x-3">
                  <div className="h-10 w-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-emerald-400 text-xs shrink-0 mt-0.5">
                    {item.mealType?.[0] || 'S'}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <h4 className="font-bold text-slate-200 text-sm">{item.foodName}</h4>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-400 border border-slate-700">
                        {item.mealType}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Serving: <span className="text-slate-300">{item.servingSize || '1 portion'}</span>
                    </p>
                    {item.aiAnalysis && (
                      <p className="text-[11px] text-emerald-400/90 mt-1 flex items-center gap-1 font-medium bg-emerald-500/5 px-2 py-1 rounded-lg border border-emerald-500/10">
                        <Sparkles className="w-3 h-3 text-emerald-400 shrink-0" />
                        {item.aiAnalysis}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end space-x-4 mt-3 sm:mt-0 pt-3 sm:pt-0 border-t sm:border-t-0 border-slate-800/80">
                  <div className="text-right">
                    <div className="text-base font-extrabold text-white">{item.calories} <span className="text-xs font-medium text-slate-400">kcal</span></div>
                    <div className="text-[11px] text-slate-400 space-x-1.5 font-medium">
                      <span className="text-indigo-400">P:{item.protein}g</span>
                      <span>•</span>
                      <span className="text-cyan-400">C:{item.carbs}g</span>
                      <span>•</span>
                      <span className="text-amber-400">F:{item.fat}g</span>
                    </div>
                  </div>

                  <button
                    onClick={() => onDeleteLog(item._id)}
                    className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 transition"
                    title="Delete log"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
