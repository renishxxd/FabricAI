// src/prompts/fabricAnalysisPrompt.js
// Simplified prompt for Qwen3-VL image analysis.
// Returns a concise JSON with only essential fields.

export const FABRIC_ANALYSIS_PROMPT = `You are a textile inspection analyst.
Analyze the uploaded fabric image and report ONLY visible defects as JSON with this exact schema (no markdown, no extra fields):
{
  "overall_condition": "Good / Defective / Uncertain",
  "inspection_summary": "One short sentence summarizing the image.",
  "defects_detected": [
    {
      "defect_name": "Short name",
      "location": "Approximate location",
      "visual_evidence": "Short visible observation",
      "severity": "Low | Medium | High"
    }
    // Up to a maximum of 3 defect objects. If no defects are visible, return an empty array.
  ]
}
Only include defects that are clearly visible. Keep all descriptions concise.`;
