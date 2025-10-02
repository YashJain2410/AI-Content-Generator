import Content from "../models/content.js";
import { getModel } from "../config/gemini.js";

export const generateContent = async (req, res) => {
  try {
    const { prompt } = req.body;
    const model = getModel();

    // Generate with Gemini
    const result = await model.generateContent(prompt);
    const generatedText = result.response.text();

    // Save to DB
    const newContent = new Content({ prompt, generatedText });
    await newContent.save();

    res.json(newContent);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gemini API error", error: error.message });
  }
};
