import React, { useState } from 'react';
import { Cpu, Info, Sliders, Layers, Sparkles, Orbit } from 'lucide-react';

interface QuantumCircuitVisualizerProps {
  qubits?: number;
  angles?: number[];
  expectationValues?: number[];
  layersCount?: number;
  asciiDiagram?: string;
}

export const QuantumCircuitVisualizer: React.FC<QuantumCircuitVisualizerProps> = ({
  qubits = 4,
  angles = [1.254, -0.682, 0.941, -1.821],
  expectationValues = [0.72, -0.45, 0.81, -0.63],
  layersCount = 2,
  asciiDiagram,
}) => {
  const [selectedWire, setSelectedWire] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'visual' | 'ascii'>('visual');

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
      {/* Header bar */}
      <div className="bg-slate-900 text-white px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-lg bg-quantum-500/20 border border-quantum-500/40 flex items-center justify-center text-quantum-300">
            <Orbit className="w-5 h-5 animate-spin" style={{ animationDuration: '12s' }} />
          </div>
          <div>
            <h3 className="font-bold text-base tracking-tight flex items-center space-x-2">
              <span>Parameterized Quantum Circuit (PQC)</span>
              <span className="text-[10px] bg-quantum-600/60 px-2 py-0.5 rounded text-quantum-200 border border-quantum-500/40 font-mono">
                PennyLane default.qubit
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              {qubits} Qubits · {layersCount} Entangling Layers · Angle Embedding & Pauli-Z Observables
            </p>
          </div>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-slate-800 p-0.5 rounded-lg border border-slate-700 text-xs">
          <button
            onClick={() => setActiveTab('visual')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              activeTab === 'visual'
                ? 'bg-quantum-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Graphical Circuit
          </button>
          <button
            onClick={() => setActiveTab('ascii')}
            className={`px-3 py-1 rounded font-medium transition-all ${
              activeTab === 'ascii'
                ? 'bg-quantum-600 text-white shadow-xs'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            PennyLane ASCII
          </button>
        </div>
      </div>

      {activeTab === 'visual' ? (
        <div className="p-6">
          {/* Wire Legend */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 mb-6 pb-4 border-b border-slate-100">
            <div className="flex items-center space-x-1.5">
              <span className="w-3.5 h-3.5 rounded bg-emerald-100 border border-emerald-400 text-emerald-800 flex items-center justify-center text-[9px] font-bold">RY</span>
              <span>Input Angle Encoding</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3.5 h-3.5 rounded bg-quantum-100 border border-quantum-400 text-quantum-800 flex items-center justify-center text-[9px] font-bold">Rot</span>
              <span>Parameterized Variational Gate</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3.5 h-3.5 rounded-full bg-slate-800 text-white flex items-center justify-center text-[9px]">●</span>
              <span>CNOT Entanglement</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3.5 h-3.5 rounded bg-amber-100 border border-amber-400 text-amber-800 flex items-center justify-center text-[9px] font-bold">⟨Z⟩</span>
              <span>Pauli-Z Measurement</span>
            </div>
          </div>

          {/* Interactive Circuit Canvas */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[680px] space-y-6">
              {Array.from({ length: qubits }).map((_, wire) => {
                const angle = angles[wire] ?? 0;
                const expectation = expectationValues[wire] ?? 0;
                const isSelected = selectedWire === wire;

                return (
                  <div
                    key={wire}
                    onClick={() => setSelectedWire(isSelected ? null : wire)}
                    className={`relative flex items-center py-2 px-3 rounded-xl transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-quantum-50/70 border border-quantum-300'
                        : 'hover:bg-slate-50 border border-transparent'
                    }`}
                  >
                    {/* Qubit Label */}
                    <div className="w-16 shrink-0 flex items-center space-x-2">
                      <span className="font-mono font-bold text-sm text-slate-800">
                        |q_{wire}⟩
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">|0⟩</span>
                    </div>

                    {/* Quantum Wire Line */}
                    <div className="relative flex-1 flex items-center">
                      <div className="absolute inset-x-0 h-0.5 bg-slate-300"></div>

                      {/* Gate 1: RY Encoding Gate */}
                      <div className="relative z-10 ml-6 flex flex-col items-center group">
                        <div className="w-14 h-10 rounded-lg bg-emerald-50 border-2 border-emerald-500 shadow-xs flex flex-col items-center justify-center text-emerald-800 font-mono text-xs font-bold hover:scale-105 transition-transform">
                          <span>RY</span>
                          <span className="text-[9px] text-emerald-600 font-normal">
                            θ_{wire}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 mt-1">
                          {angle.toFixed(2)} rad
                        </span>
                      </div>

                      {/* Spacer wire */}
                      <div className="w-6"></div>

                      {/* Gate 2: Variational Rot Gate Layer 1 */}
                      <div className="relative z-10 flex flex-col items-center group">
                        <div className="w-16 h-10 rounded-lg bg-quantum-50 border-2 border-quantum-500 shadow-xs flex flex-col items-center justify-center text-quantum-800 font-mono text-xs font-bold hover:scale-105 transition-transform">
                          <span>Rot</span>
                          <span className="text-[9px] text-quantum-600 font-normal">
                            L1_w{wire}
                          </span>
                        </div>
                        <span className="text-[10px] text-quantum-600 font-mono mt-1">3 weights</span>
                      </div>

                      {/* Gate 3: Entangling CNOT Indicator */}
                      <div className="relative z-10 mx-6 flex flex-col items-center">
                        <div className="w-6 h-6 rounded-full bg-slate-900 border-2 border-white text-white flex items-center justify-center text-xs shadow-xs">
                          {wire % 2 === 0 ? '●' : '⊕'}
                        </div>
                        <span className="text-[9px] text-slate-400 mt-2 font-mono">
                          {wire % 2 === 0 ? `ctrl→${(wire + 1) % qubits}` : `target`}
                        </span>
                      </div>

                      {/* Gate 4: Variational Rot Gate Layer 2 */}
                      <div className="relative z-10 flex flex-col items-center group">
                        <div className="w-16 h-10 rounded-lg bg-quantum-50 border-2 border-quantum-500 shadow-xs flex flex-col items-center justify-center text-quantum-800 font-mono text-xs font-bold hover:scale-105 transition-transform">
                          <span>Rot</span>
                          <span className="text-[9px] text-quantum-600 font-normal">
                            L2_w{wire}
                          </span>
                        </div>
                        <span className="text-[10px] text-quantum-600 font-mono mt-1">3 weights</span>
                      </div>

                      {/* Spacer wire */}
                      <div className="flex-1"></div>

                      {/* Gate 5: Measurement Observable */}
                      <div className="relative z-10 mr-4 flex flex-col items-center">
                        <div className="w-14 h-10 rounded-lg bg-amber-50 border-2 border-amber-500 shadow-xs flex flex-col items-center justify-center text-amber-900 font-mono text-xs font-bold">
                          <span>⟨Z_{wire}⟩</span>
                          <span className="text-[9px] text-amber-700">Pauli-Z</span>
                        </div>
                        <span className={`text-[11px] font-mono font-bold mt-1 ${expectation >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
                          {expectation >= 0 ? `+${expectation.toFixed(3)}` : expectation.toFixed(3)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Wire Inspection Panel */}
          {selectedWire !== null && (
            <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 animate-fadeIn">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-1.5">
                  <Sliders className="w-4 h-4 text-quantum-600" />
                  <span>Qubit Wire |q_{selectedWire}⟩ State Breakdown</span>
                </h4>
                <button
                  onClick={() => setSelectedWire(null)}
                  className="text-xs text-slate-400 hover:text-slate-600"
                >
                  Close
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-500 text-[10px] block font-medium">ENCODED FEATURE ANGLE</span>
                  <span className="font-mono text-sm font-bold text-emerald-700">
                    θ_{selectedWire} = {angles[selectedWire]?.toFixed(4)} rad
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Rotated about Y-axis: RY(θ)|0⟩</p>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-500 text-[10px] block font-medium">PAULI-Z EXPECTATION VALUE</span>
                  <span className={`font-mono text-sm font-bold ${expectationValues[selectedWire] >= 0 ? 'text-emerald-700' : 'text-rose-700'}`}>
                    ⟨Z_{selectedWire}⟩ = {expectationValues[selectedWire]?.toFixed(4)}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Bounded in [-1.0, +1.0]</p>
                </div>
                <div className="p-2.5 bg-white rounded-lg border border-slate-200">
                  <span className="text-slate-500 text-[10px] block font-medium">SIMULATION STATE SUBSPACE</span>
                  <span className="font-mono text-sm font-bold text-quantum-700">
                    2^{qubits} = 16 Complex Amplitudes
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Full entangled density matrix</p>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* ASCII Circuit Diagram View */
        <div className="p-6">
          <div className="bg-slate-950 text-emerald-400 p-5 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 leading-relaxed shadow-inner">
            <pre>
              {asciiDiagram || `
q0: ──RY(θ0)──Rot(L1_w0)──╭●────────────╭X──Rot(L2_w0)──╭●────────────╭X──┤ ⟨Z⟩
q1: ──RY(θ1)──Rot(L1_w1)──╰X──╭●────────│───Rot(L2_w1)──╰X──╭●────────│───┤ ⟨Z⟩
q2: ──RY(θ2)──Rot(L1_w2)──────╰X──╭●────│───Rot(L2_w2)──────╰X──╭●────│───┤ ⟨Z⟩
q3: ──RY(θ3)──Rot(L1_w3)──────────╰X────╰●──Rot(L2_w3)──────────╰X────╰●──┤ ⟨Z⟩
              `}
            </pre>
          </div>
          <p className="text-xs text-slate-500 mt-3 flex items-center space-x-1.5">
            <Info className="w-3.5 h-3.5 text-quantum-600" />
            <span>
              Real circuit generated dynamically by PennyLane <code className="font-mono bg-slate-100 px-1 py-0.5 rounded text-slate-700">qml.draw(qnode)</code> with StronglyEntanglingLayers.
            </span>
          </p>
        </div>
      )}
    </div>
  );
};
