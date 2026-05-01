# Structured Data Extractor

## Overview
This project extracts structured financial data from unstructured text using an LLM (Gemini).

## Tech Stack
- Node.js
- Express
- Gemini API

## Endpoint
POST /extract

### Request
{
  "text": "input text"
}

### Response
- Extracted fields
- Confidence per field
- Review flag

## Logic
- LLM extracts fields using prompt
- Confidence is generated per field
- If confidence < 0.75 → needs_review = true
- If any field needs review → review_required = true

## How to run
1. npm install
2. Add GEMINI_API_KEY in .env
3. node server.js

## Notes
- Handles missing/ambiguous data
- Always returns all fields