const getPrompt = (text) => {
  return `
You are an AI that extracts structured financial data.

Extract the following fields from the text:
- vendor_name
- amount
- currency (ISO format like INR, USD)
- date (YYYY-MM-DD)
- category (food, travel, utilities, software, other)
- description
- invoice_id

Return ONLY valid JSON in this format:

{
  "vendor_name": { "value": "", "confidence": 0 },
  "amount": { "value": 0, "confidence": 0 },
  "currency": { "value": "", "confidence": 0 },
  "date": { "value": "", "confidence": 0 },
  "category": { "value": "", "confidence": 0 },
  "description": { "value": "", "confidence": 0 },
  "invoice_id": { "value": "", "confidence": 0 }
}

Rules:
- Confidence must be between 0 and 1
- If field is missing → value = null and low confidence
- Do NOT return anything except JSON
- Be strict and accurate

Text:
${text}
`;
};

module.exports = getPrompt;