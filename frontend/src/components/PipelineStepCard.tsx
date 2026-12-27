import React from 'react';
import { LucideIcon, CheckCircle2, Cpu, Sparkles } from 'lucide-react';

interface PipelineStepCardProps {
  stepNumber: number;
  title: string;
  category: 'Classical ML' | 'Quantum ML' | 'Hybrid Interface';
  description: string;
  icon: LucideIcon;
  details?: Record<string, any>;
  isActive?: boolean;
  isCompleted?: boolean;
}

export const PipelineStepCard: React.FC<PipelineStepCardProps> = ({
  stepNumber,
  title,
  category,
  description,
  icon: Icon,
  details,
  isActive = false,
  isCompleted = true,
}) => {
  const isQuantum = category === 'Quantum ML';
  const isHybrid = category === 'Hybrid Interface';

  const categoryColor = isQuantum
    ? 'bg-quantum-100 text-quantum-700 border-quantum-200'
    : isHybrid
    ? 'bg-purple-100 text-purple-700 border-purple-200'
    : 'bg-agri-100 text-agri-700 border-agri-200';

  const borderColor = isActive
    ? isQuantum
      ? 'border-quantum-500 ring-2 ring-quantum-100'
      : 'border-agri-500 ring-2 ring-agri-100'
    : 'border-slate-200';

  return (
    <div className={`p-4 rounded-xl border bg-white shadow-xs transition-all ${borderColor}`}>
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center space-x-2">
          <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
            {stepNumber}
          </span>
          <span className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${categoryColor}`}>
            {category}
          </span>
        </div>
        <div className="flex items-center space-x-1.5">
          {isQuantum && (
            <span className="flex items-center text-[10px] text-quantum-600 bg-quantum-50 px-1.5 py-0.5 rounded border border-quantum-200">
              <Cpu className="w-3 h-3 mr-0.5" /> Hilbert Space
            </span>
          )}
          {isCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-500" />}
        </div>
      </div>

      <div className="flex items-start space-x-3 mt-2">
        <div className={`p-2.5 rounded-lg shrink-0 ${isQuantum ? 'bg-quantum-50 text-quantum-600' : 'bg-agri-50 text-agri-600'}`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-sm font-bold text-slate-800">{title}</h4>
          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{description}</p>
        </div>
      </div>

      {details && Object.keys(details).length > 0 && (
        <div className="mt-3 pt-3 border-t border-slate-100 grid grid-cols-2 gap-2 text-xs">
          {Object.entries(details).map(([k, v]) => (
            <div key={k} className="bg-slate-50 p-2 rounded border border-slate-100">
              <span className="text-[10px] text-slate-400 block font-medium uppercase tracking-wider">{k}</span>
              <span className="text-xs font-semibold text-slate-800 truncate block font-mono">
                {typeof v === 'number' ? (Number.isInteger(v) ? v : v.toFixed(4)) : Array.isArray(v) ? `[${v.length} items]` : String(v)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
