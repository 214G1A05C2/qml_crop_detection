import React from 'react';
import { 
  UploadCloud, 
  Sparkles, 
  ArrowRight, 
  ShieldAlert, 
  FileCheck, 
  Cpu, 
  Sprout,
  RefreshCw
} from 'lucide-react';
import { ImageDropzone } from '../components/ImageDropzone';
import { SampleImage } from '../types';

interface CropImageUploadProps {
  onImageSelected: (file: File) => void;
  onSampleSelected: (sample: SampleImage) => void;
  samples: SampleImage[];
  selectedFile: File | null;
  previewUrl: string | null;
  isLoading: boolean;
  onStartDiagnosis: () => void;
  onReset: () => void;
}

export const CropImageUpload: React.FC<CropImageUploadProps> = ({
  onImageSelected,
  onSampleSelected,
  samples,
  selectedFile,
  previewUrl,
  isLoading,
  onStartDiagnosis,
  onReset,
}) => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Title Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-agri-100 text-agri-800 text-xs font-semibold">
          <UploadCloud className="w-3.5 h-3.5" />
          <span>Foliar Disease Diagnostic Portal</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Upload Crop Leaf Specimen
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
          Provide a high-resolution photograph of a crop leaf. The hybrid quantum-classical neural network will extract spatial representations and encode them into quantum states for pathology classification.
        </p>
      </div>

      {/* Main Upload Box */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <ImageDropzone
          onImageSelected={onImageSelected}
          onSampleSelected={onSampleSelected}
          samples={samples}
          selectedFile={selectedFile}
          previewUrl={previewUrl}
          isLoading={isLoading}
        />

        {/* Action Controls */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 flex items-center space-x-2">
            <FileCheck className="w-4 h-4 text-emerald-600" />
            <span>Supported: JPG, PNG, WebP · Max 10MB · Resized to 224×224 automatically</span>
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            {selectedFile && (
              <button
                type="button"
                onClick={onReset}
                disabled={isLoading}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-100 text-xs font-semibold transition-colors disabled:opacity-50"
              >
                Reset
              </button>
            )}

            <button
              type="button"
              onClick={onStartDiagnosis}
              disabled={!selectedFile || isLoading}
              className={`flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-6 py-2.5 rounded-xl font-bold text-xs text-white shadow-md transition-all ${
                selectedFile && !isLoading
                  ? 'bg-gradient-to-r from-agri-600 to-quantum-600 hover:from-agri-700 hover:to-quantum-700 shadow-agri-600/20 hover:scale-[1.02]'
                  : 'bg-slate-300 cursor-not-allowed shadow-none'
              }`}
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Executing Quantum Pipeline...</span>
                </>
              ) : (
                <>
                  <Cpu className="w-4 h-4" />
                  <span>Execute Hybrid QML Diagnosis</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Recommended Leaf Imaging Guidelines */}
      <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 text-xs text-slate-600">
        <h4 className="font-bold text-slate-800 text-sm mb-3 flex items-center space-x-2">
          <Sprout className="w-4 h-4 text-agri-600" />
          <span>Specimen Photography Protocol for Optimal Detection</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <span className="font-semibold text-slate-900 block mb-1">Single Leaf in Focus</span>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Center the affected leaf against a neutral background (hand, paper, or soil) to minimize extraneous background clutter.
            </p>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <span className="font-semibold text-slate-900 block mb-1">Diffuse Lighting</span>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Capture under natural diffuse daylight without harsh flash reflections to retain true chromatic lesion properties.
            </p>
          </div>
          <div className="bg-white p-3.5 rounded-xl border border-slate-200">
            <span className="font-semibold text-slate-900 block mb-1">Visible Lesion Detail</span>
            <p className="text-slate-500 leading-relaxed text-[11px]">
              Ensure symptoms like chlorotic halos, concentric rings, or necrotic spots are sharp and unblurred.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
