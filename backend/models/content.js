import mongoose from "mongoose";

const contentSchema = new mongoose.Schema({
  prompt: { type: String, required: true },
  generatedText: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const Content = mongoose.model("Content", contentSchema);
export default Content;
