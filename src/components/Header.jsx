import React from 'react';
import { RefreshCw, CheckCircle2, AlertTriangle, XCircle, Sparkles, Info } from 'lucide-react';

export default function Header({
  activePage,
  ollamaStatus,
  onRefreshStatus,
  isRefreshing
}) {
  const getPageTitle = () => {
    switch (activePage) {
      case 'dashboard':
        return {
          title: 'Quality Inspection Dashboard',
          subtitle: 'Textile defect monitoring and analysis overview'
        };
      case 'new-inspection':
        return {
          title: 'New Fabric Inspection',
          subtitle: 'Upload fabric swatch for automated Qwen3-VL 2B defect detection'
        };
      case 'analysis-results':
        return {
          title: 'Defect Analysis & Diagnosis',
          subtitle: 'Detailed findings, severity classifications, and corrective actions'
        };
      case 'about':
        return {
          title: 'System Specifications & Taxonomy',
          subtitle: 'Architecture details, model integration, and defect classifications'
        };
      default:
        return { title: 'FabricAI', subtitle: 'Automated Textile Inspection' };
    }
  };

  const { title, subtitle } = getPageTitle();

  return (
    <header className="h-16 bg-white border-b border-slate-200/90 px-8 flex items-center justify-between shrink-0 shadow-xs">
      {/* Title & Context */}
      <div>
        <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-tight">
          {title}
        </h1>
        <p className="text-xs text-slate-500 font-normal">
          {subtitle}
        </p>
      </div>

      {/* Dynamic Status Badges */}
      <div className="flex items-center gap-3">
        {/* Model Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200/80 text-xs">
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span className="text-slate-500">Model:</span>
          <span className="font-semibold text-slate-800 font-mono">Qwen3-VL 2B</span>
          {ollamaStatus?.hasModel ? (
            <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-medium bg-emerald-100 text-emerald-800 border border-emerald-200">
              Loaded
            </span>
          ) : (
            <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-medium bg-amber-100 text-amber-800 border border-amber-200">
              Missing
            </span>
          )}
        </div>

        {/* Ollama Connection Badge */}
        <div
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-colors ${
            ollamaStatus?.connected
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200/80'
              : ollamaStatus?.checking
              ? 'bg-amber-50 text-amber-800 border-amber-200/80'
              : 'bg-rose-50 text-rose-800 border-rose-200/80'
          }`}
        >
          {ollamaStatus?.connected ? (
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          ) : ollamaStatus?.checking ? (
            <RefreshCw className="w-3.5 h-3.5 text-amber-600 animate-spin" />
          ) : (
            <XCircle className="w-3.5 h-3.5 text-rose-600" />
          )}

          <div className="flex items-center gap-1.5">
            <span className="font-medium">Ollama:</span>
            <span className="font-semibold">
              {ollamaStatus?.connected
                ? 'Connected (11434)'
                : ollamaStatus?.checking
                ? 'Connecting...'
                : 'Disconnected'}
            </span>
          </div>

          <button
            onClick={onRefreshStatus}
            disabled={isRefreshing}
            title="Refresh Ollama connection status"
            className="ml-1 p-0.5 rounded hover:bg-black/5 text-slate-500 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-3 h-3 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Connection guidance when offline or model missing */}
      {!ollamaStatus?.connected && (
        <div className="absolute top-16 left-0 right-0 bg-rose-50 border border-rose-200 text-rose-800 p-3 text-sm rounded-b-lg shadow-md">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
            <div>
              <p className="font-medium mb-1">Unable to reach Ollama.</p>
              <p className="mb-2">
                Ensure the Ollama server is running locally and that your browser is allowed to make CORS requests from <code className="font-mono">http://localhost:5173</code>.
              </p>
              <pre className="bg-rose-100 p-2 rounded font-mono text-xs overflow-x-auto">
$env:OLLAMA_ORIGINS="http://localhost:5173"
ollama serve
              </pre>
              <p className="mt-1 text-xs">If Ollama was already running, stop it first, then restart with the above environment variable.</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
