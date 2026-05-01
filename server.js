const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const getPrompt = require("./prompt");
const { processFields } = require("./utils");

dotenv.config();

const app = express();
app.use(bodyParser.json());

const PORT = 3000;

app.post("/extract", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "Text is required" });
    }

    const prompt = getPrompt(text);

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    let rawText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

    // clean markdown if present
    rawText = rawText.replace(/```json|```/g, "").trim();

    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch {
      parsed = {};
    }

    // default structure (important for missing fields)
    const defaultFields = {
      vendor_name: { value: null, confidence: 0 },
      amount: { value: null, confidence: 0 },
      currency: { value: null, confidence: 0 },
      date: { value: null, confidence: 0 },
      category: { value: null, confidence: 0 },
      description: { value: null, confidence: 0 },
      invoice_id: { value: null, confidence: 0 },
    };

    const mergedFields = { ...defaultFields, ...parsed };

    const result = processFields(mergedFields);

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});