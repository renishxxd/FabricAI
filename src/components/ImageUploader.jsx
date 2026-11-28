import React, { useState, useRef } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle, FileCheck } from 'lucide-react';
import { validateFabricImage, processImageFile, formatBytes } from '../utils/imageUtils';

export default function ImageUploader({ onImageSelected, onError }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files[0]);
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files[0]);
    }
  };

  const handleFiles = async (file) => {
    const validation = validateFabricImage(file);
    if (!validation.valid) {
      if (onError) onError(validation.error);
      return;
    }

    try {
      setIsProcessing(true);
      const processed = await processImageFile(file);
      onImageSelected({
        file,
        name: file.name,
        size: file.size,
        formattedSize: formatBytes(file.size),
        type: file.type || 'image/jpeg',
        lastModified: file.lastModified,
        previewUrl: processed.dataUrl,
        base64: processed.base64,
        dimensions: processed.dimensions
      });
    } catch (err) {
      if (onError) onError(err.message || 'Failed to process selected image file.');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div
      onDragEnter={handleDragEnter}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current?.click()}
      className={`border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer relative ${
        isDragging
          ? 'border-teal-500 bg-teal-50/60 scale-[1.005]'
          : 'border-slate-300 hover:border-teal-600 bg-white hover:bg-slate-50/50'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
        onChange={handleFileInputChange}
        className="hidden"
      />

      <div className="max-w-md mx-auto flex flex-col items-center">
        <div
          className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-colors ${
            isDragging
              ? 'bg-teal-600 text-white shadow-lg shadow-teal-500/20'
              : 'bg-slate-100 text-slate-600 group-hover:bg-teal-50 group-hover:text-teal-600'
          }`}
        >
          {isProcessing ? (
            <div className="w-7 h-7 border-3 border-teal-600 border-t-transparent rounded-full animate-spin" />
          ) : isDragging ? (
            <FileCheck className="w-8 h-8" />
          ) : (
            <UploadCloud className="w-8 h-8 text-slate-700" />
          )}
        </div>

        <h3 className="text-base font-semibold text-slate-900 mb-1">
          {isProcessing
            ? 'Processing image...'
            : isDragging
            ? 'Drop fabric image here'
            : 'Click to upload or drag and drop'}
        </h3>
        <p className="text-sm text-slate-500 mb-4">
          High-resolution photos of fabric swatches, rolls, or garments
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400 font-medium">
          <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-slate-600">
            JPG
          </span>
          <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-slate-600">
            JPEG
          </span>
          <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-slate-600">
            PNG
          </span>
          <span className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-slate-600">
            WEBP
          </span>
          <span className="text-slate-300">•</span>
          <span className="text-slate-500">Max size 10 MB</span>
        </div>
      </div>
    </div>
  );
}
