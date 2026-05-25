import { askGemini } from '../services/aiService.js';

export const chat = async (req, res) => {
  try {
    const { prompt } = req.body;

    const result = await askGemini(prompt);

    res.json({ success: true, result });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};
