import React from 'react';
import { Loader2, CheckCircle2, Circle } from 'lucide-react';

/**
 * LoadingState displays sequential progress messages for the analysis workflow.
 * @param {{ phase: number }} props.phase – 0: Preparing image, 1: Sending image, 2: Analyzing fabric, 3: Processing results
 */
export default function LoadingState({ phase = 0 }) {
  const steps = [
    'Preparing image',
    'Sending image to Qwen3‑VL',
    'Analyzing fabric',
    'Processing inspection results',
  ];

  return (
    <div className="flex flex-col items-center space-y-4 py-8">
      <Loader2 className="w-10 h-10 animate-spin text-teal-600" />
      <div className="w-full max-w-md space-y-2">
        {steps.map((label, idx) => (
          <div key={idx} className="flex items-center gap-2 text-sm">
            {phase > idx ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            ) : phase === idx ? (
              <Circle className="w-4 h-4 text-teal-500 animate-pulse" />
            ) : (
              <Circle className="w-4 h-4 text-slate-300" />
            )}
            <span className={phase === idx ? 'font-medium text-teal-600' : 'text-slate-600'}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
