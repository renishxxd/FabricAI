import React from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Eye,
  Activity
} from 'lucide-react';

export default function AnalysisResults({ inspection, onStartNew }) {
  if (!inspection) {
    return (
      <div className="p-8 max-w-4xl mx-auto text-center text-slate-500">
        <div className="w-16 h-16 mx-auto rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mb-4">
          <HelpCircle className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-semibold text-slate-800 mb-2">No Inspection Selected</h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto mb-6">
          No inspection data is currently loaded. Start a new inspection or select one from the dashboard.
        </p>
        <button
          onClick={onStartNew}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-sm font-medium transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          Start New Inspection
        </button>
      </div>
    );
  }

  const analysis = inspection.analysis || inspection;
  const overallCondition = analysis.overall_condition || inspection.overall_condition || 'Uncertain';
  const inspectionSummary = analysis.inspection_summary || '';
  const defectsDetected = Array.isArray(analysis.defects_detected) ? analysis.defects_detected : [];
  const previewUrl = inspection.previewUrl;
  const filename = inspection.filename;
  const timestamp = inspection.timestamp;

  const getConditionBadge = (condition) => {
    const cond = String(condition).toLowerCase();
    if (cond.includes('good')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
          <CheckCircle2 className="w-3.5 h-3.5" />
          {condition}
        </span>
      );
    }
    if (cond.includes('defect')) {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
          <AlertTriangle className="w-3.5 h-3.5" />
          {condition}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 border border-amber-200">
        <HelpCircle className="w-3.5 h-3.5" />
        {condition}
      </span>
    );
  };

  const getSeverityBadge = (severity) => {
    const sev = String(severity).toLowerCase();
    if (sev === 'high') {
      return (
        <span className="px-2 py-0.5 rounded text-xs font-semibold bg-rose-100 text-rose-700 border border-rose-200">
          High Severity
        </span>
      );
    }
    if (sev === 'medium') {
      return (
        <span className="px-2 py-0.5 rounded text-xs font-semibold bg-amber-100 text-amber-700 border border-amber-200">
          Medium Severity
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 text-slate-700 border border-slate-200">
        Low Severity
      </span>
    );
  };

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-bold text-slate-900">Inspection Results</h2>
            {getConditionBadge(overallCondition)}
          </div>
          {filename && (
            <p className="text-xs text-slate-500 mt-1">
              File: <span className="font-mono text-slate-700">{filename}</span>
              {timestamp && ` • Scanned at ${new Date(timestamp).toLocaleString()}`}
            </p>
          )}
        </div>


        <button
          onClick={onStartNew}
          className="inline-flex items-center gap-2 px-4 py-2 bg-teal-600 hover:bg-teal-500 text-white rounded-lg text-sm font-medium transition-colors shadow-xs"
        >
          <ArrowLeft className="w-4 h-4" />
          Analyze Another Image
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {previewUrl && (
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-slate-200/80 p-4 shadow-xs space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Eye className="w-4 h-4 text-slate-400" />
                Fabric Sample
              </h3>
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-100 aspect-square flex items-center justify-center">
                <img
                  src={previewUrl}
                  alt={filename || 'Fabric swatch'}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        )}

        <div className={previewUrl ? 'lg:col-span-2 space-y-6' : 'lg:col-span-3 space-y-6'}>
          <div className="bg-white rounded-xl border border-slate-200/80 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                <Activity className="w-4 h-4 text-teal-600" />
                Assessment Overview
              </span>
              <span className="text-xs text-slate-500">
                Overall: <strong className="text-slate-800">{overallCondition}</strong>
              </span>
            </div>


            <div>
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">
                Inspection Summary
              </h4>
              <p className="text-sm text-slate-800 leading-relaxed bg-slate-50 p-3.5 rounded-lg border border-slate-100">
                {inspectionSummary || 'No summary provided.'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-600" />
                Detected Defects ({defectsDetected.length})
              </h3>
            </div>

            {defectsDetected.length === 0 ? (
              <div className="bg-white rounded-xl border border-dashed border-slate-200 p-8 text-center shadow-xs">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <h4 className="text-sm font-semibold text-slate-800 mb-1">
                  No visible defects detected.
                </h4>
                <p className="text-xs text-slate-500">
                  The model did not observe any structural or surface abnormalities in this sample.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {defectsDetected.map((defect, idx) => (
                  <div
                    key={idx}
                    className="bg-white rounded-xl border border-slate-200/80 p-5 shadow-xs hover:border-slate-300 transition-all space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 text-xs font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <h4 className="text-sm font-bold text-slate-900">
                          {defect.defect_name || 'Unnamed Defect'}
                        </h4>
                      </div>
                      {getSeverityBadge(defect.severity)}
                    </div>


                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                      <div className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-600 block">Approximate Location</strong>
                          <span className="text-slate-800">{defect.location || 'Not specified'}</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                        <Eye className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-slate-600 block">Visual Evidence</strong>
                          <span className="text-slate-800">{defect.visual_evidence || 'None observed'}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
