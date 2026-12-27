import React from 'react';

interface ConfusionMatrixProps {
  labels: string[];
  matrix: number[][];
  title: string;
  variant?: 'quantum' | 'classical';
}

export const ConfusionMatrixChart: React.FC<ConfusionMatrixProps> = ({
  labels,
  matrix,
  title,
  variant = 'quantum',
}) => {
  // Compute maximum cell value to normalize color intensity
  const flatValues = matrix.flat();
  const maxValue = Math.max(...flatValues, 1);
  const totalSamples = flatValues.reduce((a, b) => a + b, 0);

  // Calculate overall diagonal accuracy
  const correctPredictions = matrix.reduce((acc, row, i) => acc + (row[i] || 0), 0);
  const accuracy = (correctPredictions / (totalSamples || 1)) * 100;

  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="font-bold text-slate-800 text-sm">{title}</h4>
          <p className="text-xs text-slate-500">True Class vs Predicted Class Distribution</p>
        </div>
        <div className="text-right">
          <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
            N = {totalSamples} samples
          </span>
          <span className={`block text-xs font-bold mt-1 ${variant === 'quantum' ? 'text-quantum-600' : 'text-agri-600'}`}>
            Accuracy: {accuracy.toFixed(2)}%
          </span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[340px]">
          {/* Column Header: Predicted Class */}
          <div className="text-center text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
            Predicted Class
          </div>

          <div className="flex">
            {/* Row Header: True Class */}
            <div className="w-24 shrink-0 flex items-center justify-center -rotate-90 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              True Class
            </div>

            <div className="flex-1">
              {/* Column labels */}
              <div className="grid grid-cols-4 gap-1.5 mb-1.5">
                {labels.map((label, idx) => (
                  <div
                    key={idx}
                    className="text-center text-[10px] font-medium text-slate-600 truncate px-1"
                    title={label}
                  >
                    {label.replace('Tomato ', '')}
                  </div>
                ))}
              </div>

              {/* Grid cells */}
              <div className="space-y-1.5">
                {matrix.map((row, rowIdx) => (
                  <div key={rowIdx} className="grid grid-cols-4 gap-1.5 items-center">
                    {row.map((val, colIdx) => {
                      const isDiagonal = rowIdx === colIdx;
                      const intensity = val / maxValue;

                      let bgClass = '';
                      if (variant === 'quantum') {
                        if (isDiagonal) {
                          bgClass = intensity > 0.6 ? 'bg-quantum-600 text-white' : 'bg-quantum-500 text-white';
                        } else {
                          bgClass = val > 0 ? 'bg-quantum-100 text-quantum-900' : 'bg-slate-50 text-slate-400';
                        }
                      } else {
                        if (isDiagonal) {
                          bgClass = intensity > 0.6 ? 'bg-agri-600 text-white' : 'bg-agri-500 text-white';
                        } else {
                          bgClass = val > 0 ? 'bg-emerald-100 text-emerald-900' : 'bg-slate-50 text-slate-400';
                        }
                      }

                      return (
                        <div
                          key={colIdx}
                          className={`h-12 rounded-lg flex flex-col items-center justify-center font-mono transition-transform hover:scale-105 shadow-2xs ${bgClass}`}
                          title={`True: ${labels[rowIdx]} -> Pred: ${labels[colIdx]}: ${val}`}
                        >
                          <span className="font-bold text-xs">{val}</span>
                          <span className="text-[9px] opacity-80">
                            {((val / (row.reduce((a, b) => a + b, 0) || 1)) * 100).toFixed(0)}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
        <span className="flex items-center space-x-1">
          <span className={`w-2.5 h-2.5 rounded ${variant === 'quantum' ? 'bg-quantum-600' : 'bg-agri-600'}`}></span>
          <span>Diagonal = Correct Predictions</span>
        </span>
        <span>Off-Diagonal = Misclassifications</span>
      </div>
    </div>
  );
};
