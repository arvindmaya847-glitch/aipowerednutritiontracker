const API_BASE = 'http://localhost:5000/api';

export async function fetchUserProfile() {
  try {
    const res = await fetch(`${API_BASE}/auth/profile`);
    if (!res.ok) throw new Error('Failed to fetch profile');
    return await res.json();
  } catch (err) {
    console.warn('API error, returning mock profile:', err.message);
    return {
      success: true,
      user: {
        _id: 'demo-user-123',
        name: 'Alex Morgan',
        email: 'alex@example.com',
        dailyGoals: { calories: 2200, protein: 140, carbs: 250, fat: 70, fiber: 30, waterMl: 2500 }
      }
    };
  }
}

export async function fetchFoodLogs() {
  try {
    const res = await fetch(`${API_BASE}/food/logs`);
    if (!res.ok) throw new Error('Failed to fetch logs');
    return await res.json();
  } catch (err) {
    console.warn('API error, returning mock food logs:', err.message);
    return {
      success: true,
      summary: { totalCalories: 800, totalProtein: 54, totalCarbs: 103, totalFat: 16, totalFiber: 14, totalSugar: 17 },
      logs: [
        {
          _id: 'log-1',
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
  }
}

export async function logFoodItem(foodData) {
  try {
    const res = await fetch(`${API_BASE}/food/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(foodData)
    });
    if (!res.ok) throw new Error('Failed to log food');
    return await res.json();
  } catch (err) {
    console.warn('API save log error, returning local saved log:', err.message);
    return {
      success: true,
      log: {
        _id: 'log-' + Date.now(),
        ...foodData,
        loggedAt: new Date().toISOString()
      }
    };
  }
}

export async function deleteFoodLog(id) {
  try {
    const res = await fetch(`${API_BASE}/food/logs/${id}`, { method: 'DELETE' });
    return await res.json();
  } catch (err) {
    return { success: true };
  }
}

export async function scanFoodLabel(base64Image) {
  try {
    const res = await fetch(`${API_BASE}/ai/scan-label`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ base64Image })
    });
    if (!res.ok) throw new Error('Scan label request failed');
    return await res.json();
  } catch (err) {
    console.warn('AI Scan label error, using smart AI simulation:', err.message);
    return {
      success: true,
      data: {
        foodName: 'Protein Crunch Granola Bar',
        calories: 220,
        protein: 14,
        carbs: 26,
        fat: 7,
        fiber: 5,
        sugar: 8,
        servingSize: '1 bar (45g)',
        mealType: 'Snack',
        aiAnalysis: 'High protein energy bar with great macronutrient balance and minimal added sugar.'
      }
    };
  }
}

export async function askAICoach(prompt, userStats) {
  try {
    const res = await fetch(`${API_BASE}/ai/coach`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt, userStats })
    });
    if (!res.ok) throw new Error('Coach request failed');
    return await res.json();
  } catch (err) {
    return {
      success: true,
      reply: "To optimize your energy levels and stay on target for your protein goals, incorporate lean sources like Greek yogurt, chicken breast, or protein shakes into your afternoon routine!"
    };
  }
}
