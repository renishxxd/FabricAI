// responseParser.js
// Validates the JSON response from the Ollama fabric analysis model.
// Returns { valid: boolean, errors?: string[], parsed?: any }

// Minimal schema expected:
// {
//   overall_condition: string,
//   inspection_summary: string,
//   defects_detected: [
//     {
//       defect_name: string,
//       location: string,
//       visual_evidence: string,
//       severity: "Low" | "Medium" | "High"
//     }
//   ]
// }

export function validateAnalysisResponse(data) {
  const errors = [];

  // Must be an object
  if (typeof data !== "object" || data === null) {
    errors.push("Response is not a valid object");
    return { valid: false, errors };
  }

  // Required top‑level fields
  const requiredTop = ["overall_condition", "inspection_summary", "defects_detected"];
  requiredTop.forEach((key) => {
    if (!(key in data)) {
      errors.push(`Missing required top-level field "${key}"`);
    }
  });

  // Type checks for top‑level fields
  if ("overall_condition" in data && typeof data.overall_condition !== "string") {
    errors.push("overall_condition must be a string");
  }
  if ("inspection_summary" in data && typeof data.inspection_summary !== "string") {
    errors.push("inspection_summary must be a string");
  }

  // defects_detected must be an array with at most 3 items
  if (Array.isArray(data.defects_detected)) {
    if (data.defects_detected.length > 3) {
      errors.push("defects_detected exceeds maximum of 3 items");
    }
    data.defects_detected.forEach((defect, idx) => {
      if (typeof defect !== "object" || defect === null) {
        errors.push(`defect #${idx + 1} is not an object`);
        return;
      }
      const requiredDefect = ["defect_name", "location", "visual_evidence", "severity"];
      requiredDefect.forEach((k) => {
        if (!(k in defect)) {
          errors.push(`defect #${idx + 1} missing "${k}"`);
        }
      });
      if ("severity" in defect && !["Low", "Medium", "High"].includes(defect.severity)) {
        errors.push(`defect #${idx + 1} has invalid severity value`);
      }
    });
  } else {
    errors.push("defects_detected should be an array");
  }

  if (errors.length) {
    return { valid: false, errors };
  }
  return { valid: true, parsed: data };
}
