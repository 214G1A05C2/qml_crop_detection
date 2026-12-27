import React, { useRef, useState } from 'react';
import { UploadCloud, Image as ImageIcon, AlertCircle, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';
import { SampleImage } from '../types';

interface ImageDropzoneProps {
  onImageSelected: (file: File) => void;
  onSampleSelected: (sample: SampleImage) => void;
  samples: SampleImage[];
  selectedFile: File | null;
  previewUrl: string | null;
  isLoading: boolean;
}

export const ImageDropzone: React.FC<ImageDropzoneProps> = ({
  onImageSelected,
  onSampleSelected,
  samples,
  selectedFile,
  previewUrl,
  isLoading,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndProcessFile = (file: File) => {
    setErrorMessage(null);
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      setErrorMessage('Invalid file format. Please upload a JPEG, PNG, or WebP crop leaf image.');
      return;
    }

    const maxSizeMB = 10;
    if (file.size > maxSizeMB * 1024 * 1024) {
      setErrorMessage(`File is too large (${(file.size / (1024 * 1024)).toFixed(1)}MB). Maximum allowed size is ${maxSizeMB}MB.`);
      return;
    }

    onImageSelected(file);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  return (
    <div className="space-y-6">
      {/* Upload Box */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all ${
          isDragOver
            ? 'border-agri-500 bg-agri-50/70 scale-[1.01]'
            : previewUrl
            ? 'border-slate-300 bg-white hover:border-agri-400'
            : 'border-slate-300 bg-white hover:border-agri-500 hover:bg-slate-50'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/jpg"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files.length > 0) {
              validateAndProcessFile(e.target.files[0]);
            }
          }}
        />

        {previewUrl ? (
          <div className="flex flex-col items-center">
            <div className="relative w-48 h-48 rounded-xl overflow-hidden shadow-md border border-slate-200 mb-4 group">
              <img
                src={previewUrl}
                alt="Selected leaf preview"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-semibold">
                Click to Replace
              </div>
            </div>
            <div className="flex items-center space-x-2 text-xs font-medium text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>{selectedFile?.name || 'Selected Crop Leaf Image'}</span>
              <span className="text-slate-400">
                ({selectedFile ? `${(selectedFile.size / 1024).toFixed(1)} KB` : ''})
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Click the box to choose a different crop image
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center py-4">
            <div className="w-16 h-16 rounded-2xl bg-agri-50 border border-agri-200 flex items-center justify-center text-agri-600 mb-4 shadow-xs">
              <UploadCloud className="w-8 h-8" />
            </div>
            <h3 className="text-base font-bold text-slate-800">
              Drag & Drop Crop Leaf Image Here
            </h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm">
              Supports JPEG, PNG, or WebP leaf photographs from fields, greenhouses, or PlantVillage benchmarks.
            </p>
            <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-agri-600 text-white text-xs font-semibold shadow-xs hover:bg-agri-700 transition-colors">
              <ImageIcon className="w-4 h-4" />
              <span>Browse Image File</span>
            </div>
            <span className="text-[11px] text-slate-400 mt-3">Maximum file size: 10 MB</span>
          </div>
        )}
      </div>

      {/* Error alert */}
      {errorMessage && (
        <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Pre-packaged Benchmark Samples for 1-Click Evaluation */}
      <div className="pt-2">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-quantum-600" />
            <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Or Select A Benchmark Leaf Sample (1-Click Test)
            </h4>
          </div>
          <span className="text-[11px] text-slate-500">PlantVillage Test Dataset</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {samples.map((sample) => (
            <button
              key={sample.id}
              onClick={() => onSampleSelected(sample)}
              disabled={isLoading}
              className="p-3 rounded-xl border border-slate-200 bg-white hover:border-agri-400 hover:bg-agri-50/40 text-left transition-all group shadow-2xs hover:shadow-xs disabled:opacity-50"
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-agri-700 bg-agri-100/70 px-1.5 py-0.5 rounded">
                  {sample.class_name.replace('Tomato ', '')}
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-agri-600 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-xs font-bold text-slate-800 line-clamp-1">{sample.display_label}</p>
              <p className="text-[10px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                {sample.description}
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
