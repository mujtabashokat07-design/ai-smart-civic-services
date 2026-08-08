// services/aiService.js
//
// This service sends the citizen's complaint text to an AI model
// (OpenAI GPT or Anthropic Claude — configurable via AI_PROVIDER env var)
// and asks it to return structured JSON: { category, priority, summary }.
//
// The prompt is carefully structured so the model:
//   1. Only picks from a fixed list of categories/priorities (no free text)
//   2. Returns STRICT JSON with no extra commentary (easy to parse)
//   3. Produces a short, actionable one-sentence summary

const axios = require("axios");

const VALID_CATEGORIES = ["Water", "Garbage", "Road", "Electricity", "Drainage", "Other"];
const VALID_PRIORITIES = ["Low", "Medium", "High", "Critical"];

// The system/instruction prompt shared by both providers.
// Keeping this in one place makes it easy to tune the AI's behavior.
function buildPrompt(complaintText) {
  return `You are an AI assistant for a city government's civic complaint system.

A citizen has submitted the following complaint:
"""
${complaintText}
"""

Analyze the complaint and classify it. Respond with ONLY a valid JSON object
(no markdown, no code fences, no explanation) in exactly this format:

{
  "category": "<one of: Water, Garbage, Road, Electricity, Drainage, Other>",
  "priority": "<one of: Low, Medium, High, Critical>",
  "summary": "<a short, actionable one-sentence summary of the issue>"
}

Guidelines:
- "category" must classify the core civic issue (choose the closest match).
- "priority" should reflect urgency and public safety risk:
  - Critical: immediate danger to life/safety (e.g. live wire down, gas leak, major road collapse)
  - High: significant disruption or fast-worsening issue (e.g. major water leak blocking traffic)
  - Medium: real problem but not urgent (e.g. pothole, garbage pile-up)
  - Low: minor/cosmetic issue
- "summary" must be under 15 words, action-oriented, and in plain English.
- Return ONLY the JSON object, nothing else.`;
}

// Attempts to safely parse the AI's raw text response into JSON,
// even if the model wraps it in code fences or adds stray whitespace.
function safeParseJSON(rawText) {
  const cleaned = rawText
    .trim()
    .replace(/^```json/i, "")
    .replace(/^```/, "")
    .replace(/```$/, "")
    .trim();

  return JSON.parse(cleaned);
}

// Validates & normalizes the AI's output so bad/unexpected values
// never make it into the database.
function normalizeResult(result, fallbackText) {
  const category = VALID_CATEGORIES.includes(result.category) ? result.category : "Other";
  const priority = VALID_PRIORITIES.includes(result.priority) ? result.priority : "Medium";
  const summary =
    typeof result.summary === "string" && result.summary.trim().length > 0
      ? result.summary.trim()
      : fallbackText.slice(0, 80);

  return { category, priority, summary };
}

// --- Provider 1: OpenAI ---
async function callOpenAI(complaintText) {
  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: buildPrompt(complaintText) }],
      temperature: 0.2, // low temperature = more consistent/predictable classification
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      timeout: 15000,
    }
  );

  const rawText = response.data.choices[0].message.content;
  return safeParseJSON(rawText);
}

// --- Provider 2: Anthropic Claude ---
async function callClaude(complaintText) {
  const response = await axios.post(
    "https://api.anthropic.com/v1/messages",
    {
      model: "claude-sonnet-4-6",
      max_tokens: 300,
      messages: [{ role: "user", content: buildPrompt(complaintText) }],
    },
    {
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "Content-Type": "application/json",
      },
      timeout: 15000,
    }
  );

  const rawText = response.data.content[0].text;
  return safeParseJSON(rawText);
}

// Simple keyword-based fallback used ONLY if the AI call fails
// (e.g. no API key configured, network error). Keeps the app usable in dev/demo mode.
function keywordFallback(complaintText) {
  const text = complaintText.toLowerCase();
  let category = "Other";
  if (/water|leak|pipe|tap/.test(text)) category = "Water";
  else if (/garbage|trash|waste|dump/.test(text)) category = "Garbage";
  else if (/road|pothole|street|traffic/.test(text)) category = "Road";
  else if (/electric|power|wire|outage|transformer/.test(text)) category = "Electricity";
  else if (/drain|sewage|sewer|flood/.test(text)) category = "Drainage";

  let priority = "Medium";
  if (/danger|urgent|critical|fire|electrocut|collapse|gas leak/.test(text)) priority = "Critical";
  else if (/block|major|large|burst/.test(text)) priority = "High";
  else if (/minor|small/.test(text)) priority = "Low";

  return {
    category,
    priority,
    summary: complaintText.slice(0, 80),
  };
}

/**
 * Main exported function: analyzes complaint text and returns
 * { category, priority, summary }.
 */
async function analyzeComplaint(complaintText) {
  const provider = (process.env.AI_PROVIDER || "openai").toLowerCase();

  try {
    let result;

    if (provider === "claude" && process.env.ANTHROPIC_API_KEY) {
      result = await callClaude(complaintText);
    } else if (provider === "openai" && process.env.OPENAI_API_KEY) {
      result = await callOpenAI(complaintText);
    } else {
      throw new Error("No valid AI provider/API key configured");
    }

    return normalizeResult(result, complaintText);
  } catch (error) {
    console.warn("⚠️  AI analysis failed, using keyword fallback:", error.message);
    return keywordFallback(complaintText);
  }
}

module.exports = { analyzeComplaint, VALID_CATEGORIES, VALID_PRIORITIES };
