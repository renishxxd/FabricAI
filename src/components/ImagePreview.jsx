import React, { useState } from 'react';
import { Trash2, RefreshCw, Maximize2, X, FileImage } from 'lucide-react';

export default function ImagePreview({ image, onRemove, onReplace }) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!image) return null;

  return (
    <>
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs">
        {/* Preview Container */}
        <div className="relative bg-slate-900 flex items-center justify-center min-h-[320px] max-h-[460px] overflow-hidden group">
          <img
            src={image.previewUrl}
            alt={image.name}
            className="w-full h-full object-contain max-h-[460px]"
          />

          {/* Overlay Actions */}
          <div className="absolute top-3 right-3 flex items-center gap-2 bg-slate-900/80 backdrop-blur-xs p-1.5 rounded-lg border border-slate-700/60 opacity-90 group-hover:opacity-100 transition-opacity">
            <button
              onClick={() => setIsFullscreen(true)}
              className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              title="Expand preview"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
            <button
              onClick={onReplace}
              className="p-1.5 rounded text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
              title="Replace image"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onRemove}
              className="p-1.5 rounded text-rose-400 hover:text-rose-300 hover:bg-rose-950/40 transition-colors"
              title="Remove image"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-xs px-2.5 py-1 rounded text-xs text-slate-300 font-mono border border-slate-700/60">
            {image.dimensions ? `${image.dimensions.width} × ${image.dimensions.height} px` : 'Fabric Swatch'}
          </div>
        </div>

        {/* Metadata Footer */}
        <div className="p-4 bg-white border-t border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center shrink-0 border border-teal-100">
              <FileImage className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h4 className="text-sm font-semibold text-slate-900 truncate" title={image.name}>
                {image.name}
              </h4>
              <p className="text-xs text-slate-500">
                {image.formattedSize} • {image.type.toUpperCase().replace('IMAGE/', '')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onReplace}
              className="px-3 py-1.5 text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg border border-slate-200 transition-colors"
            >
              Replace
            </button>
            <button
              onClick={onRemove}
              className="px-3 py-1.5 text-xs font-medium text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded-lg border border-rose-200 transition-colors"
            >
              Remove
            </button>
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 flex flex-col items-center justify-center p-6 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-6xl flex items-center justify-between text-white pb-3">
            <span className="text-sm font-semibold truncate">{image.name}</span>
            <button
              onClick={() => setIsFullscreen(false)}
              className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="relative max-h-[85vh] max-w-full overflow-auto rounded-lg">
            <img
              src={image.previewUrl}
              alt={image.name}
              className="max-h-[85vh] w-auto object-contain rounded"
            />
          </div>
        </div>
      )}
    </>
  );
}
