import React from 'react';
import {
  Scan,
  Sparkles,
  Layers,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  Eye,
  FileQuestion,
  History,
  Info
} from 'lucide-react';

const DEFECT_CATEGORIES = [
  { id: 1, name: 'Holes & Tears', desc: 'Structural voids, punctures, or torn yarn grids in the weave.', tag: 'Structural' },
  { id: 2, name: 'Broken Yarn', desc: 'Individual severed warp or weft strands under tension.', tag: 'Yarn' },
  { id: 3, name: 'Missing Yarn', desc: 'Gaps caused by missing ends or picks in weaving.', tag: 'Yarn' },
  { id: 4, name: 'Loose Threads', desc: 'Unsecured ends protruding above the fabric plane.', tag: 'Surface' },
  { id: 5, name: 'Snags', desc: 'Loops pulled or snagged from the base fabric weave.', tag: 'Surface' },
  { id: 6, name: 'Oil Stains', desc: 'Lubricant, grease, or machine oil contamination.', tag: 'Contamination' },
  { id: 7, name: 'Dirt Marks', desc: 'Dust, environmental soil, or handling smudges.', tag: 'Contamination' },
  { id: 8, name: 'Uneven Weaving', desc: 'Inconsistent density, reed marks, or irregular tension.', tag: 'Weaving' },
  { id: 9, name: 'Colour Variation', desc: 'Dye streakiness, shading, or localized fading.', tag: 'Dyeing' },
  { id: 10, name: 'Other Abnormalities', desc: 'Crease marks, knots, slubs, or localized foreign matter.', tag: 'General' },
];

export default function Dashboard({
  onStartInspection,
  ollamaStatus,
  inspections = [],
  onSelectInspection
}) {
  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* Hero Welcome Card */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-8 text-white shadow-md relative overflow-hidden border border-slate-700/60">
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/10 border border-teal-400/30 text-teal-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-teal-400" />
            Automated Vision-Language Quality Control
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white mb-3">
            Real-Time AI Fabric Inspection System
          </h2>
          <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-6">
            FabricAI utilizes the local <span className="text-teal-300 font-semibold">Qwen3-VL 2B</span> vision-language model to inspect fabric textures, analyze weave abnormalities, identify localized defects, and produce actionable corrective recommendations directly on your device.
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={onStartInspection}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white font-medium text-sm transition-all shadow-md shadow-teal-900/40 active:scale-95"
            >
              <Scan className="w-4 h-4" />
              Start New Inspection
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <div className="flex items-center gap-2 text-xs text-slate-300 bg-slate-800/80 px-3.5 py-2 rounded-lg border border-slate-700">
              <span
                className={`w-2 h-2 rounded-full ${
                  ollamaStatus?.connected ? 'bg-emerald-400' : 'bg-rose-400'
                }`}
              />
              <span>Engine: <strong className="text-white font-mono">qwen3-vl:2b</strong></span>
              <span className="text-slate-500">|</span>
              <span className="text-slate-400">
                {ollamaStatus?.connected ? 'Ollama Ready' : 'Ollama Offline'}
              </span>
            </div>
          </div>
        </div>

        {/* Decorative Grid Graphic */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none hidden lg:block">
          <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" stroke="currentColor">
            <defs>
              <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100" height="100" fill="url(#grid)" />
          </svg>
        </div>
      </div>

      {/* System Status & Engine Health */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0 border border-teal-100">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Active Vision Model
            </h4>
            <p className="text-sm font-bold text-slate-900 font-mono">Qwen3-VL 2B</p>
            <p className="text-xs text-slate-500 mt-1">
              Locally hosted on Ollama endpoint <code className="text-[11px] font-mono text-slate-600">/api/chat</code>
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs flex items-start gap-4">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border ${
              ollamaStatus?.connected
                ? 'bg-emerald-50 text-emerald-600 border-emerald-100'
                : 'bg-rose-50 text-rose-600 border-rose-100'
            }`}
          >
            {ollamaStatus?.connected ? (
              <CheckCircle2 className="w-5 h-5" />
            ) : (
              <AlertTriangle className="w-5 h-5" />
            )}
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Ollama Connection
            </h4>
            <p className="text-sm font-bold text-slate-900">
              {ollamaStatus?.connected ? 'Online & Listening' : 'Service Unreachable'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Target port: <span className="font-mono">11434</span> (Browser fetch API)
            </p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200/80 shadow-xs flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
            <History className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
              Current Session Scans
            </h4>
            <p className="text-sm font-bold text-slate-900">
              {inspections.length} {inspections.length === 1 ? 'Inspection' : 'Inspections'}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              Stored in local browser session memory
            </p>
          </div>
        </div>
      </div>

      {/* Supported Defect Taxonomy Explanation */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Supported Defect Categories
            </h3>
            <p className="text-xs text-slate-500">
              Qwen3-VL 2B is prompted to strictly identify real visual anomalies across 10 textile defect types
            </p>
          </div>
          <span className="text-xs font-medium px-2.5 py-1 rounded bg-slate-100 text-slate-700 border border-slate-200">
            10 Classes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 pt-2">
          {DEFECT_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="p-3.5 rounded-lg border border-slate-200/90 bg-slate-50/50 hover:bg-white hover:border-teal-500/40 hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className="text-xs font-bold text-slate-800">{cat.name}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-200 text-slate-700 font-medium">
                    {cat.tag}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 leading-snug">
                  {cat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Inspections or Empty State */}
      <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-900">
            Recent Inspections in Current Session
          </h3>
          {inspections.length > 0 && (
            <span className="text-xs text-slate-500">
              Click any item to view complete defect report
            </span>
          )}
        </div>

        {inspections.length === 0 ? (
          <div className="text-center py-12 px-4 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
            <div className="w-12 h-12 mx-auto rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-3">
              <Eye className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-semibold text-slate-800 mb-1">
              No Inspections Performed Yet
            </h4>
            <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
              Upload a fabric swatch image to begin genuine visual inspection using Qwen3-VL 2B.
            </p>
            <button
              onClick={onStartInspection}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-500 text-white text-xs font-semibold transition-colors shadow-xs"
            >
              <Scan className="w-3.5 h-3.5" />
              Start First Inspection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {inspections.map((insp) => (
              <div
                key={insp.id}
                onClick={() => onSelectInspection(insp)}
                className="group border border-slate-200 rounded-lg p-3 hover:border-teal-500 hover:shadow-xs transition-all cursor-pointer bg-white flex items-center gap-3"
              >
                <img
                  src={insp.previewUrl}
                  alt={insp.filename}
                  className="w-14 h-14 object-cover rounded-md bg-slate-100 shrink-0 border border-slate-200"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <h5 className="text-xs font-semibold text-slate-800 truncate group-hover:text-teal-600">
                      {insp.filename}
                    </h5>
                  </div>
                  <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-1">
                    <span>{new Date(insp.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span>•</span>
                    <span
                      className={`font-medium ${
                        insp.defectCount > 0 ? 'text-amber-600' : 'text-emerald-600'
                      }`}
                    >
                      {insp.defectCount} {insp.defectCount === 1 ? 'defect' : 'defects'}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-teal-600 group-hover:translate-x-0.5 transition-all" />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
