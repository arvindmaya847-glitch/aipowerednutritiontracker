const express = require('express');
const router = express.Router();
const multer = require('multer');
const { analyzeFoodImage, askNutritionCoach } = require('../services/geminiService');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

// Scan food / nutrition facts label image
router.post('/scan-label', upload.single('image'), async (req, res) => {
  try {
    let imageBuffer = null;
    let mimeType = 'image/jpeg';

    if (req.file) {
      imageBuffer = req.file.buffer;
      mimeType = req.file.mimetype;
    } else if (req.body.base64Image) {
      const matches = req.body.base64Image.match(/^data:(.+);base64,(.+)$/);
      if (matches) {
        mimeType = matches[1];
        imageBuffer = Buffer.from(matches[2], 'base64');
      } else {
        imageBuffer = Buffer.from(req.body.base64Image, 'base64');
      }
    }

    if (!imageBuffer) {
      // Return simulated scan if no image buffer sent
      const simulatedResult = await analyzeFoodImage(Buffer.from('dummy'));
      return res.json({
        success: true,
        data: simulatedResult
      });
    }

    const analysisResult = await analyzeFoodImage(imageBuffer, mimeType);
    res.json({
      success: true,
      data: analysisResult
    });
  } catch (error) {
    console.error('Error scanning label:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// AI Nutrition Coach Chat endpoint
router.post('/coach', async (req, res) => {
  try {
    const { prompt, userStats } = req.body;
    if (!prompt) {
      return res.status(400).json({ success: false, message: 'Prompt is required' });
    }

    const reply = await askNutritionCoach(prompt, [], userStats);
    res.json({
      success: true,
      reply
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
