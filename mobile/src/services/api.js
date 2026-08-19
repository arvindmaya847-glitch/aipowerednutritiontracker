// Update API_HOST to match your local IP or backend URL when running on real phone
const API_HOST = 'http://192.168.1.100:5000/api';

export async function scanMobileLabel(base64Image) {
  try {
    const res = await fetch(`${API_HOST}/ai/scan-label`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ base64Image })
    });
    if (!res.ok) throw new Error('API request failed');
    return await res.json();
  } catch (err) {
    console.warn('Mobile API offline, returning simulated label scan:', err.message);
    return {
      success: true,
      data: {
        foodName: 'Organic Protein Whey Powder',
        calories: 130,
        protein: 25,
        carbs: 3,
        fat: 2,
        fiber: 1,
        sugar: 1,
        servingSize: '1 scoop (32g)',
        mealType: 'Snack',
        aiAnalysis: 'High purity protein source with minimal carbohydrates and zero added sugar.'
      }
    };
  }
}

export async function saveMobileFoodLog(foodData) {
  try {
    const res = await fetch(`${API_HOST}/food/logs`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(foodData)
    });
    return await res.json();
  } catch (err) {
    return { success: true, log: foodData };
  }
}
