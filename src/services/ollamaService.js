// src/services/ollamaService.js
// This file provides two utilities:
// 1. checkConnection() – existing implementation (kept unchanged).
// 2. analyzeFabricImage(file) – sends a real image to Ollama Qwen3-VL 2B and returns the parsed JSON.

import { FABRIC_ANALYSIS_PROMPT } from '../prompts/fabricAnalysisPrompt.js';

const OLLAMA_BASE_URL = 'http://localhost:11434';
const MODEL_NAME = 'qwen3-vl:2b';
const CHECK_TIMEOUT_MS = 5000; // used by checkConnection (already implemented)
const ANALYZE_TIMEOUT_MS = 180000; // 3 minutes max for image analysis

/**
 * Existing connection check – unchanged from Stage 2.
 */
export async function checkConnection() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), CHECK_TIMEOUT_MS);

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/tags`, {
      method: 'GET',
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!response.ok) {
      return { connected: false, hasModel: false, error: `Ollama responded with status ${response.status}` };
    }
    const data = await response.json();
    if (!data || !Array.isArray(data.models)) {
      return { connected: false, hasModel: false, error: 'Unexpected response format from Ollama tags endpoint.' };
    }
    const modelExists = data.models.some((m) => m.name === MODEL_NAME);
    return { connected: true, hasModel: modelExists };
  } catch (err) {
    let message = err.message || 'Unknown error';
    if (err.name === 'AbortError') {
      message = `Connection timed out after ${CHECK_TIMEOUT_MS / 1000}s`;
    } else if (err instanceof TypeError && err.message.includes('Failed to fetch')) {
      message = 'Unable to reach Ollama – it may be offline or blocked by CORS.';
    }
    return { connected: false, hasModel: false, error: message };
  }
}

/**
 * Convert a File object to a base64 string (without the data URL prefix).
 * @param {File} file
 * @returns {Promise<string>} base64 representation
 */
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result;
      const base64 = dataUrl.replace(/^data:image\/[a-zA-Z+]+;base64,/, '');
      resolve(base64);
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Send the image to Ollama for analysis.
 * @param {File} imageFile – the uploaded fabric image
 * @returns {Promise<{ success: boolean, data?: object, error?: string }>} – parsed JSON on success.
 */
export async function analyzeFabricImage(imageFile) {
  // Basic validation – the upload component already validates, but double‑check.
  if (!imageFile) {
    return { success: false, error: 'No image file provided for analysis.' };
  }

  // Convert to base64 (no prefix).
  let base64Image;
  try {
    base64Image = await fileToBase64(imageFile);
  } catch (e) {
    return { success: false, error: e.message };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), ANALYZE_TIMEOUT_MS);

  const payload = {
    model: MODEL_NAME,
    messages: [
      { role: 'system', content: FABRIC_ANALYSIS_PROMPT },
      { role: 'user', content: 'Analyze this fabric image for visible defects.', images: [base64Image] },
    ],
    stream: false,
    // Disable internal thinking (if supported) and limit output tokens for debugging
    // think: false, // retained as comment
    options: { num_predict: 2048 },
  };

  try {
    const response = await fetch(`${OLLAMA_BASE_URL}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

// Check for HTTP errors
    if (!response.ok) {
      return { success: false, error: `Ollama chat endpoint responded with status ${response.status}` };
    }

    // Parse JSON response
    const json = await response.json();
    // Diagnostic logs (avoid logging image or full thinking content)
    console.log('Ollama response done_reason:', json.done_reason);
    console.log('Ollama response eval_count:', json.eval_count);

    // 1. Detect truncation due to token limit
    if (json.done_reason === 'length') {
      return { success: false, error: 'Model output was truncated. Please retry with a shorter response.' };
    }

    // Extract only the final content (ignore thinking)
    const rawContent = json?.message?.content ?? json?.content ?? null;

    // Log content length and thinking info
    console.log('Ollama content length:', rawContent?.length ?? 0);
    const hasThinking = !!(json.message && json.message.thinking);
    console.log('Ollama thinking exists:', hasThinking);
    if (hasThinking) {
      console.log('Ollama thinking length:', json.message.thinking?.length ?? 0);
    }

    // 2. Empty final response handling
    if (!rawContent) {
      return { success: false, error: 'Ollama returned an empty final response.' };
    }

    // 3. Attempt to parse JSON (model should output JSON)
    // The model is instructed to return pure JSON. Attempt to parse.
    let parsed;
    try {
      parsed = JSON.parse(rawContent);
    } catch (e) {
      // Sometimes the model may wrap JSON in code fences – strip them.
      const stripped = rawContent.replace(/```json\n?|```/g, '').trim();
      try {
        parsed = JSON.parse(stripped);
      } catch (e2) {
        return { success: false, error: 'Failed to parse JSON response from Ollama.' };
      }
    }



    return { success: true, data: parsed };
  } catch (err) {
    clearTimeout(timeoutId);
    let message = err.message || 'Unknown error';
    if (err.name === 'AbortError') {
      message = `Analysis timed out after ${ANALYZE_TIMEOUT_MS / 1000}s`;
    } else if (err instanceof TypeError && err.message.includes('Failed to fetch')) {
      message = 'Network error or CORS issue while contacting Ollama.';
    }
    return { success: false, error: message };
  }
}
