require("dotenv").config();
const { HfInference } = require("@huggingface/inference");

const hf = new HfInference(process.env.HUGGINGFACE_API_KEY);

exports.summarizeText = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim().length === 0) {
      return res.status(400).json({ message: "Text is required" });
    }

    if (text.length < 50) {
      return res.status(400).json({ message: "Text too short" });
    }

    const result = await hf.summarization({
      model: "facebook/bart-large-cnn",
      inputs: text
    });

    res.json({
      summary: result.summary_text,
      model: "facebook/bart-large-cnn"
    });

  } catch (error) {
    console.error("FULL ERROR:", error);
    res.status(500).json({
      message: "Error summarizing text",
      error: error.message
    });
  }
};