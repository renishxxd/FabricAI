import React, { useState } from 'react';
import {
  Info,
  Terminal,
  Cpu,
  ShieldAlert,
  Copy,
  Check,
  Code2,
  ExternalLink,
  Layers
} from 'lucide-react';

export default function About() {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const powershellCorsCommand = `$env:OLLAMA_ORIGINS="http://localhost:5173"\nollama serve`;
  const pullCommand = `ollama pull qwen3-vl:2b`;

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      {/* Overview Card */}
      <div className="bg-white rounded-xl border border-slate-200/90 p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border border-teal-100">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">
              About FabricAI Inspection System
            </h2>
            <p className="text-xs text-slate-500">
              Direct-to-Ollama browser-native quality control MVP
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600 leading-relaxed">
          FabricAI is a specialized textile manufacturing inspection tool developed to analyze fabric swatches, rolls, and woven products in real-time. By connecting directly from your browser to a local Ollama instance running the <strong className="text-slate-800">Qwen3-VL 2B</strong> vision-language model, images never leave your local environment.
        </p>
      </div>

      {/* Model & Architecture */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-slate-200/90 p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 text-slate-900 font-bold text-base">
            <Cpu className="w-5 h-5 text-teal-600" />
            <h3>Vision-Language Engine</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            The core analysis is powered by Alibaba's <strong className="text-slate-800">Qwen3-VL 2B</strong>, an efficient multimodal model optimized for visual document understanding, texture analysis, and object inspection.
          </p>
          <div className="pt-2 border-t border-slate-100 space-y-1.5 text-xs text-slate-500">
            <div className="flex justify-between">
              <span>Model ID:</span>
              <span className="font-mono text-slate-800">qwen3-vl:2b</span>
            </div>
            <div className="flex justify-between">
              <span>Parameters:</span>
              <span className="text-slate-800">~2 Billion</span>
            </div>
            <div className="flex justify-between">
              <span>Input Modality:</span>
              <span className="text-slate-800">High-Res Image + Text Prompt</span>
            </div>
            <div className="flex justify-between">
              <span>Output Format:</span>
              <span className="font-mono text-slate-800">Strict JSON</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200/90 p-6 shadow-xs space-y-3">
          <div className="flex items-center gap-2.5 text-slate-900 font-bold text-base">
            <ShieldAlert className="w-5 h-5 text-teal-600" />
            <h3>Defect Classification Rules</h3>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            To ensure reliable manufacturing quality control, the AI master prompt strictly enforces:
          </p>
          <ul className="text-xs text-slate-600 space-y-1.5 list-disc pl-4">
            <li>No hallucinating defects or mistaking weave patterns for flaws</li>
            <li>No confusing surface shadows/lighting with genuine stains</li>
            <li>Hypothesizing causes rather than asserting absolute facts</li>
            <li>Reporting explicit limitations if images are blurry or low-res</li>
          </ul>
        </div>
      </div>

      {/* Windows PowerShell Ollama Setup */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-6 shadow-md border border-slate-800 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Terminal className="w-5 h-5 text-teal-400" />
            <h3 className="font-bold text-base text-white">
              Windows PowerShell Ollama & CORS Configuration
            </h3>
          </div>
          <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-teal-300 border border-slate-700">
            Port 11434
          </span>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          Because this React application runs directly in your browser (<code className="text-teal-300">http://localhost:5173</code>) and communicates directly with Ollama without an intermediary backend, Ollama must allow CORS requests from the Vite development origin.
        </p>

        {/* Command 1 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>1. Download the Qwen3-VL 2B model:</span>
            <button
              onClick={() => copyToClipboard(pullCommand, 1)}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
            >
              {copiedIndex === 1 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedIndex === 1 ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-3 bg-slate-950 rounded-lg text-xs font-mono text-teal-300 overflow-x-auto border border-slate-800">
            {pullCommand}
          </pre>
        </div>

        {/* Command 2 */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>2. Launch Ollama with CORS permissions for Vite in PowerShell:</span>
            <button
              onClick={() => copyToClipboard(powershellCorsCommand, 2)}
              className="inline-flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
            >
              {copiedIndex === 2 ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedIndex === 2 ? 'Copied' : 'Copy'}
            </button>
          </div>
          <pre className="p-3 bg-slate-950 rounded-lg text-xs font-mono text-teal-300 overflow-x-auto border border-slate-800">
            {powershellCorsCommand}
          </pre>
        </div>
      </div>
    </div>
  );
}
