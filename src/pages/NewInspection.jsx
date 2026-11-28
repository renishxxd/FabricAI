import React, { useState } from 'react';
import ImageUploader from '../components/ImageUploader.jsx';
import ImagePreview from '../components/ImagePreview.jsx';
import LoadingState from '../components/LoadingState.jsx';
import { analyzeFabricImage } from '../services/ollamaService.js';
import { validateAnalysisResponse } from '../utils/responseParser.js';

export default function NewInspection({
  image,
  onImageSelected,
  onAddInspection,
  ollamaStatus,
  setOllamaStatus,
}) {
  const [errorMsg, setErrorMsg] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [phase, setPhase] = useState(0); // 0: preparing, 1: sending, 2: analyzing, 3: processing

  const handleAnalyze = async () => {
    if (!image) {
      setErrorMsg('Please upload a fabric image before analysis.');
      return;
    }
    if (!ollamaStatus?.connected) {
      setErrorMsg('Ollama server is not reachable. Check connection and CORS settings.');
      return;
    }
    if (!ollamaStatus?.hasModel) {
      setErrorMsg('Required model qwen3-vl:2b is not loaded in Ollama. Pull it first.');
      return;
    }

    setIsAnalyzing(true);
    setErrorMsg(null);
    setPhase(0);

    // Phase 0 – preparing image (conversion to base64 handled inside service)
    setPhase(1);
    const result = await analyzeFabricImage(image.file);
    setPhase(2);
    if (!result.success) {
      setErrorMsg(`Analysis failed: ${result.error}`);
      setIsAnalyzing(false);
      return;
    }

    // Validate JSON structure
    const validation = validateAnalysisResponse(result.data);
    setPhase(3);
    if (!validation.valid) {
      setErrorMsg(`Invalid analysis response: ${validation.errors.join(' | ')}`);
      setIsAnalyzing(false);
      return;
    }

    const parsed = validation.parsed;
    const defectCount = Array.isArray(parsed.defects_detected) ? parsed.defects_detected.length : 0;
    const inspectionRecord = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      filename: image.name,
      previewUrl: image.previewUrl,
      defectCount,
      overall_condition: parsed.overall_condition,
      analysis: parsed,
    };

    onAddInspection(inspectionRecord);
    setIsAnalyzing(false);
  };

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold text-slate-900">New Fabric Inspection</h2>

      {errorMsg && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-md text-sm">
          {errorMsg}
        </div>
      )}

      {!image ? (
        <ImageUploader onImageSelected={onImageSelected} onError={setErrorMsg} />
      ) : (
        <ImagePreview
          image={image}
          onRemove={() => onImageSelected(null)}
          onReplace={() => onImageSelected(null)}
        />
      )}

      {image && (
        <div className="flex items-center gap-4 mt-4">
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className={`px-5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
              isAnalyzing ? 'bg-teal-300 cursor-not-allowed' : 'bg-teal-600 hover:bg-teal-500 text-white'
            }`}
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Fabric'}
          </button>
        </div>
      )}

      {isAnalyzing && <LoadingState phase={phase} />}
    </div>
  );
}
