import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import FoodScanner from './components/FoodScanner';
import FoodLogger from './components/FoodLogger';
import AICoach from './components/AICoach';
import Analytics from './components/Analytics';
import { fetchUserProfile, fetchFoodLogs, deleteFoodLog } from './services/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userGoals, setUserGoals] = useState({ calories: 2200, protein: 140, carbs: 250, fat: 70, fiber: 30 });
  const [summary, setSummary] = useState({ totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0, totalFiber: 0 });
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      const [profileRes, logsRes] = await Promise.all([
        fetchUserProfile(),
        fetchFoodLogs()
      ]);

      if (profileRes?.user?.dailyGoals) {
        setUserGoals(profileRes.user.dailyGoals);
      }

      if (logsRes?.logs) {
        setLogs(logsRes.logs);
        setSummary(logsRes.summary || { totalCalories: 0, totalProtein: 0, totalCarbs: 0, totalFat: 0, totalFiber: 0 });
      }
    } catch (err) {
      console.error('Error loading app data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDeleteLog = async (id) => {
    await deleteFoodLog(id);
    await loadData();
  };

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        userGoals={userGoals}
      />

      {/* Main App Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[400px] space-y-3">
            <div className="w-10 h-10 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
            <p className="text-xs text-slate-400 font-medium">Connecting to NutriAI Backend & AI Services...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <Dashboard
                summary={summary}
                logs={logs}
                userGoals={userGoals}
                onOpenScanner={() => setActiveTab('scanner')}
                onOpenLogger={() => setActiveTab('logger')}
                onOpenCoach={() => setActiveTab('coach')}
                onDeleteLog={handleDeleteLog}
              />
            )}

            {activeTab === 'scanner' && (
              <FoodScanner onLogAdded={loadData} />
            )}

            {activeTab === 'logger' && (
              <FoodLogger onLogAdded={loadData} />
            )}

            {activeTab === 'coach' && (
              <AICoach userGoals={userGoals} />
            )}

            {activeTab === 'analytics' && (
              <Analytics summary={summary} userGoals={userGoals} />
            )}
          </>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 NutriAI — AI Powered Nutrition Tracker & Mobile Scanner</span>
          <span className="text-emerald-500 font-semibold">Powered by React, MongoDB & Gemini AI</span>
        </div>
      </footer>

    </div>
  );
}
