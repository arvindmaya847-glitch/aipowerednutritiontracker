import React from 'react';
import { BarChart3, TrendingUp, Award, ShieldCheck, Sparkles, CheckCircle2 } from 'lucide-react';

export default function Analytics({ summary, userGoals }) {
  const weeklyData = [
    { day: 'Mon', calories: 2150, protein: 135 },
    { day: 'Tue', calories: 1980, protein: 128 },
    { day: 'Wed', calories: 2240, protein: 142 },
    { day: 'Thu', calories: 2100, protein: 130 },
    { day: 'Fri', calories: 2310, protein: 145 },
    { day: 'Sat', calories: 2050, protein: 125 },
    { day: 'Today', calories: summary?.totalCalories || 800, protein: summary?.totalProtein || 54 }
  ];

  const maxCal = 2500;

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Title */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center gap-1.5 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          <BarChart3 className="w-3.5 h-3.5" /> Weekly Health & Macro Intelligence
        </div>
        <h2 className="text-3xl font-black text-white">Nutrition Performance & Trends</h2>
        <p className="text-xs text-slate-400">Weekly calorie distribution, protein consistency, and dietary quality score</p>
      </div>

      {/* Top Health Score Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Diet Score */}
        <div className="glass-card rounded-3xl p-6 border border-emerald-500/30 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Nutri-Score</span>
            <div className="text-3xl font-black text-emerald-400 mt-1">94 / 100</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Grade A+ Balanced Intake</p>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center font-black text-xl">
            A+
          </div>
        </div>

        {/* Protein Target Rate */}
        <div className="glass-card rounded-3xl p-6 border border-indigo-500/30 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Protein Consistency</span>
            <div className="text-3xl font-black text-indigo-400 mt-1">6 / 7 Days</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Met daily target ({userGoals?.protein || 140}g)</p>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <Award className="w-7 h-7" />
          </div>
        </div>

        {/* Calorie Variance */}
        <div className="glass-card rounded-3xl p-6 border border-cyan-500/30 flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Calorie Stability</span>
            <div className="text-3xl font-black text-cyan-400 mt-1">± 4%</div>
            <p className="text-[11px] text-slate-400 mt-0.5">Ideal steady energy maintenance</p>
          </div>
          <div className="h-14 w-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
            <TrendingUp className="w-7 h-7" />
          </div>
        </div>

      </div>

      {/* 7-Day Calorie Bar Chart */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-white text-lg">7-Day Calorie Intake Trend</h3>
            <p className="text-xs text-slate-400">Target line: {userGoals?.calories || 2200} kcal/day</p>
          </div>
          <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
            Optimal Range
          </span>
        </div>

        {/* Custom SVG / CSS Bar Chart */}
        <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-6 pb-2 px-2 border-b border-slate-800">
          {weeklyData.map((item, idx) => {
            const heightPercent = Math.min(100, Math.round((item.calories / maxCal) * 100));
            const isToday = item.day === 'Today';
            return (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <div className="text-[10px] font-bold text-slate-400 group-hover:text-emerald-400 transition">
                  {item.calories}
                </div>
                <div className="w-full bg-slate-900 rounded-t-xl h-full flex items-end p-1 border border-slate-800">
                  <div
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      isToday
                        ? 'bg-gradient-to-t from-emerald-500 to-teal-300 shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-700 group-hover:bg-emerald-500/60'
                    }`}
                    style={{ height: `${heightPercent}%` }}
                  />
                </div>
                <span className={`text-xs font-bold ${isToday ? 'text-emerald-400' : 'text-slate-400'}`}>
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Health Recommendations */}
      <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
        <h3 className="font-bold text-white text-base flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-400" /> AI Dietary Insights & Recommendations
        </h3>
        <div className="space-y-3">
          <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start space-x-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-200">High Fiber Intake Detected</h4>
              <p className="text-xs text-slate-400 mt-0.5">Your breakfast choices (oatmeal & berries) provide 40% of your daily fiber goal in a single meal.</p>
            </div>
          </div>
          <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-start space-x-3">
            <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-slate-200">Optimal Protein Spacing</h4>
              <p className="text-xs text-slate-400 mt-0.5">Consuming 30g+ protein every 4 hours maximizes muscle protein synthesis and keeps satiety high.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
