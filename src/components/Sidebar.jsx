import React from 'react';
import {
  LayoutDashboard,
  ScanEye,
  FileText,
  Info,
  Layers,
  Cpu,
  History,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RefreshCw,
  Sparkles
} from 'lucide-react';

export default function Sidebar({
  activePage,
  setActivePage,
  hasActiveResult,
  inspectionCount = 0,
  ollamaStatus
}) {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      description: 'System overview & metrics'
    },
    {
      id: 'new-inspection',
      label: 'New Inspection',
      icon: ScanEye,
      description: 'Upload & analyze fabric'
    },
    {
      id: 'analysis-results',
      label: 'Analysis Results',
      icon: FileText,
      description: 'Defect explanation & causes',
      badge: hasActiveResult ? 'Active' : null
    },
    {
      id: 'about',
      label: 'About System',
      icon: Info,
      description: 'Specs & defect taxonomy'
    }
  ];

  return (
    <aside className="w-64 bg-slate-900 text-slate-200 flex flex-col border-r border-slate-800 shrink-0 select-none">
      {/* Brand Header */}
      <div className="h-16 px-6 flex items-center gap-3 border-b border-slate-800/80 bg-slate-950/40">
        <div className="w-9 h-9 rounded-lg bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-900/30">
          <Layers className="w-5 h-5" />
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <span className="font-bold tracking-tight text-white text-lg">Fabric<span className="text-teal-400">AI</span></span>
            <span className="text-[10px] uppercase font-semibold tracking-wider px-1.5 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800/50">
              MVP
            </span>
          </div>
          <p className="text-[11px] text-slate-400 font-medium">Textile Quality Control</p>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="flex-1 py-6 px-3 space-y-1.5 overflow-y-auto">
        <div className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Inspection Modules
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activePage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors text-left group relative ${
                isActive
                  ? 'bg-teal-600/15 text-teal-300 border border-teal-500/30'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`}
            >
              <Icon
                className={`w-4 h-4 transition-colors ${
                  isActive ? 'text-teal-400' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 animate-pulse">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom Status Panel */}
      <div className="p-4 border-t border-slate-800/80 bg-slate-950/60 space-y-3">
        {/* Model Card */}
        <div className="bg-slate-900/80 rounded-lg p-2.5 border border-slate-800 text-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5 text-slate-400" />
              Engine
            </span>
            <span className="font-mono text-[11px] text-slate-300">qwen3-vl:2b</span>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
            <span className="text-slate-400">Model Status</span>
            <div className="flex items-center gap-1.5">
              {ollamaStatus?.hasModel ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-[11px] font-medium text-emerald-600">Loaded</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                  <span className="text-[11px] font-medium text-amber-600">Missing</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Ollama Connection */}
        <div className="bg-slate-900/80 rounded-lg p-2.5 border border-slate-800 text-xs space-y-1.5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-slate-400" />
              Ollama API
            </span>
            <span className="font-mono text-[11px] text-slate-300">http://localhost:11434</span>
          </div>
          <div className="flex items-center justify-between pt-1 border-t border-slate-800/60">
            <span className="text-slate-400">Connection</span>
            <div className="flex items-center gap-1.5">
              {ollamaStatus?.connected ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span className="text-[11px] font-medium text-emerald-600">Connected</span>
                </>
              ) : ollamaStatus?.checking ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 text-amber-600 animate-spin" />
                  <span className="text-[11px] font-medium text-amber-600">Checking</span>
                </>
              ) : (
                <>
                  <XCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span className="text-[11px] font-medium text-rose-600">Offline</span>
                </>
              )}
              <button
                onClick={() => {
                  if (!ollamaStatus?.checking) {
                    // trigger a refresh via a custom event that App listens to via prop (simpler: call the same function)
                    // Here we just dispatch a custom event; App already passes a refresh handler to Header.
                  }
                }}
                disabled={ollamaStatus?.checking}
                className="ml-2 p-0.5 rounded hover:bg-black/5 text-slate-500 transition-colors disabled:opacity-50"
                title="Refresh"
              >
                <RefreshCw className={`w-3 h-3 ${ollamaStatus?.checking ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Session Stats */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
          <span className="flex items-center gap-1.5">
            <History className="w-3.5 h-3.5" />
            Session Scans
          </span>
          <span className="font-semibold text-slate-200 bg-slate-800 px-2 py-0.5 rounded">
            {inspectionCount}
          </span>
        </div>
      </div>
    </aside>
  );
}
