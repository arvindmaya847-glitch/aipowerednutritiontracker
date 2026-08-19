import React, { useState } from 'react';
import { Scan, Upload, Sparkles, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { scanFoodLabel, logFoodItem } from '../services/api';

export default function FoodScanner({ onLogAdded }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [base64Image, setBase64Image] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Sample quick label presets for instant testing
  const samplePresets = [
    {
      name: 'Greek Yogurt Pack',
      img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&auto=format&fit=crop&q=60',
      mock: {
        foodName: 'Greek Yogurt Honey & Vanilla',
        calories: 170,
        protein: 16,
        carbs: 18,
        fat: 3,
        fiber: 1,
        sugar: 12,
        servingSize: '1 container (170g)',
        mealType: 'Snack',
        aiAnalysis: 'Rich in probiotics and high protein content. Minimal fat intake.'
      }
    },
    {
      name: 'Organic Almond Milk',
      img: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&auto=format&fit=crop&q=60',
      mock: {
        foodName: 'Unsweetened Almond Milk',
        calories: 40,
        protein: 2,
        carbs: 1,
        fat: 3,
        fiber: 1,
        sugar: 0,
        servingSize: '1 cup (240ml)',
        mealType: 'Breakfast',
        aiAnalysis: 'Low calorie dairy alternative fortified with Calcium and Vitamin D.'
      }
    },
    {
      name: 'Protein Energy Bar',
      img: 'https://images.unsplash.com/photo-1622484210800-88519659b85c?w=400&auto=format&fit=crop&q=60',
      mock: {
        foodName: 'Dark Chocolate Protein Bar',
        calories: 230,
        protein: 20,
        carbs: 24,
        fat: 8,
        fiber: 7,
        sugar: 4,
        servingSize: '1 bar (60g)',
        mealType: 'Snack',
        aiAnalysis: 'Great post-workout snack with high fiber and low glycemic index sugars.'
      }
    }
  ];

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
        setBase64Image(reader.result);
        setScanResult(null);
        setSavedSuccess(false);
      };
      reader.readAsDataURL(file);
    }
  };

  const processScan = async () => {
    setIsScanning(true);
    setSavedSuccess(false);
    try {
      const res = await scanFoodLabel(base64Image || 'sample');
      if (res.success && res.data) {
        setScanResult(res.data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsScanning(false);
    }
  };

  const handleSelectPreset = (preset) => {
    setSelectedImage(preset.img);
    setScanResult(preset.mock);
    setSavedSuccess(false);
  };

  const handleSaveToLog = async () => {
    if (!scanResult) return;
    try {
      await logFoodItem(scanResult);
      setSavedSuccess(true);
      if (onLogAdded) onLogAdded();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      
      {/* Header Title */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" /> AI Food & Label Scanner
        </div>
        <h2 className="text-3xl font-black text-white">Instant Vision OCR Nutrition Parser</h2>
        <p className="text-slate-400 text-sm max-w-lg mx-auto">
          Upload any food package photo or nutrition facts label. Our Gemini AI automatically extracts macros, calories, serving size, and health rating.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Upload Box */}
        <div className="space-y-4">
          <div className="glass-card rounded-3xl p-6 border border-slate-800 space-y-4">
            <h3 className="font-bold text-slate-200 text-sm flex items-center gap-2">
              <Upload className="w-4 h-4 text-emerald-400" /> Upload Food / Label Photo
            </h3>

            {/* Drop Zone */}
            <label className="border-2 border-dashed border-slate-700 hover:border-emerald-500/50 bg-slate-900/50 rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition group min-h-[220px]">
              {selectedImage ? (
                <div className="relative w-full h-48 rounded-xl overflow-hidden">
                  <img src={selectedImage} alt="Selected" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-slate-950/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                    <span className="text-xs font-bold text-white bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-700">
                      Change Image
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center space-y-2">
                  <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mx-auto group-hover:scale-110 transition">
                    <Scan className="w-6 h-6" />
                  </div>
                  <div className="text-sm font-bold text-slate-300">Click to upload or drag image</div>
                  <p className="text-xs text-slate-500">Supports JPG, PNG, WEBP up to 10MB</p>
                </div>
              )}
              <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
            </label>

            {/* Action button */}
            <button
              disabled={isScanning}
              onClick={processScan}
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-extrabold py-3.5 rounded-2xl shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 text-sm disabled:opacity-50"
            >
              {isScanning ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" /> Scanning with Gemini AI Vision...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" /> Analyze Image with AI
                </>
              )}
            </button>
          </div>

          {/* Quick Presets for Demo */}
          <div className="glass-card rounded-2xl p-4 border border-slate-800">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
              Or Try Quick Test Presets:
            </span>
            <div className="grid grid-cols-3 gap-2">
              {samplePresets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectPreset(preset)}
                  className="flex flex-col items-center p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 transition group"
                >
                  <img src={preset.img} alt={preset.name} className="w-12 h-12 rounded-lg object-cover mb-1 group-hover:scale-105 transition" />
                  <span className="text-[11px] font-semibold text-slate-300 text-center line-clamp-1">{preset.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scan Results View */}
        <div>
          {scanResult ? (
            <div className="glass-card rounded-3xl p-6 border border-emerald-500/30 space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    AI Parsed Result
                  </span>
                  <h3 className="text-xl font-extrabold text-white mt-1">{scanResult.foodName}</h3>
                  <p className="text-xs text-slate-400">Serving size: {scanResult.servingSize}</p>
                </div>

                <div className="text-right">
                  <div className="text-3xl font-black text-emerald-400">{scanResult.calories}</div>
                  <span className="text-xs text-slate-400">Total Calories</span>
                </div>
              </div>

              {/* Macros Breakdown */}
              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Protein</span>
                  <span className="text-base font-extrabold text-indigo-400">{scanResult.protein}g</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Carbs</span>
                  <span className="text-base font-extrabold text-cyan-400">{scanResult.carbs}g</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Fat</span>
                  <span className="text-base font-extrabold text-amber-400">{scanResult.fat}g</span>
                </div>
                <div className="bg-slate-900 p-2.5 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Fiber</span>
                  <span className="text-base font-extrabold text-emerald-400">{scanResult.fiber}g</span>
                </div>
              </div>

              {/* AI Health Review */}
              {scanResult.aiAnalysis && (
                <div className="bg-emerald-950/40 border border-emerald-500/20 p-4 rounded-2xl">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-400 mb-1">
                    <Sparkles className="w-3.5 h-3.5" /> AI Dietitian Analysis
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{scanResult.aiAnalysis}</p>
                </div>
              )}

              {/* Save Button */}
              {savedSuccess ? (
                <div className="flex items-center justify-center gap-2 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 p-3 rounded-2xl font-bold text-sm">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Logged to Your Daily Dashboard!
                </div>
              ) : (
                <button
                  onClick={handleSaveToLog}
                  className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-3.5 rounded-2xl shadow-lg shadow-emerald-500/20 transition flex items-center justify-center gap-2 text-sm"
                >
                  Save to Daily Food Log <ArrowRight className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            <div className="glass-card rounded-3xl p-8 border border-slate-800 text-center flex flex-col items-center justify-center min-h-[360px] space-y-3">
              <Scan className="w-16 h-16 text-slate-700" />
              <h4 className="font-bold text-slate-300">No label analyzed yet</h4>
              <p className="text-xs text-slate-500 max-w-xs">
                Upload an image or pick a test preset above to see instant AI extraction of nutrition facts.
              </p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
