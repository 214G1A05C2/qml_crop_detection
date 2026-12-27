import React from 'react';
import { 
  Cpu, 
  Orbit, 
  Layers, 
  Sliders, 
  Atom, 
  BookOpen, 
  CheckCircle2, 
  Activity,
  ArrowRight
} from 'lucide-react';
import { QuantumCircuitVisualizer } from '../components/QuantumCircuitVisualizer';
import { ModelInfo, PredictionResponse } from '../types';

interface QuantumCircuitDetailsProps {
  modelInfo: ModelInfo | null;
  latestPrediction: PredictionResponse | null;
  onNavigateToUpload: () => void;
}

export const QuantumCircuitDetails: React.FC<QuantumCircuitDetailsProps> = ({
  modelInfo,
  latestPrediction,
  onNavigateToUpload,
}) => {
  const qubits = modelInfo?.qubits ?? 4;
  const layers = modelInfo?.circuit_layers ?? 2;
  const angles = latestPrediction?.pipeline_stages.quantum_encoding.angles ?? [1.254, -0.682, 0.941, -1.821];
  const expectationValues = latestPrediction?.pipeline_stages.quantum_measurement.expectation_values ?? [0.724, -0.451, 0.812, -0.635];

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-quantum-100 text-quantum-800 text-xs font-semibold mb-2">
            <Orbit className="w-3.5 h-3.5" />
            <span>PennyLane QML Architecture</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Parameterized Quantum Circuit (PQC) Specification
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mt-1">
            Genuine PennyLane variational ansatz implementation utilizing angle embedding, single-qubit rotations, and closed-ring CNOT entanglement for crop pathology classification.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onNavigateToUpload}
            className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-agri-600 text-white font-bold text-xs hover:bg-agri-700 shadow-sm"
          >
            <span>Test Leaf on Circuit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Actual Circuit Visualizer */}
      <QuantumCircuitVisualizer
        qubits={qubits}
        angles={angles}
        expectationValues={expectationValues}
        layersCount={layers}
        asciiDiagram={modelInfo?.circuit_diagram_ascii}
      />

      {/* Circuit Parameters & Technical Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
            Quantum Device
          </span>
          <span className="text-base font-bold text-slate-800 font-mono">
            {modelInfo?.backend_device || 'default.qubit'}
          </span>
          <p className="text-[11px] text-slate-500 mt-1">Statevector simulator backend</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
            Quantum Parameters
          </span>
          <span className="text-base font-bold text-quantum-600 font-mono">
            {modelInfo?.trainable_quantum_params ?? 24} Weights
          </span>
          <p className="text-[11px] text-slate-500 mt-1">{layers} layers × {qubits} wires × 3 angles</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
            Entanglement Topology
          </span>
          <span className="text-base font-bold text-slate-800">
            Closed Ring CNOT
          </span>
          <p className="text-[11px] text-slate-500 mt-1">q0→q1, q1→q2, q2→q3, q3→q0</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-1">
            Hilbert Subspace
          </span>
          <span className="text-base font-bold text-emerald-600 font-mono">
            2^{qubits} = 16 States
          </span>
          <p className="text-[11px] text-slate-500 mt-1">Simulated quantum state vector</p>
        </div>
      </div>

      {/* Simple Language Explanations of Quantum Principles */}
      <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs">
        <div className="max-w-xl mb-6">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold mb-2">
            <BookOpen className="w-3.5 h-3.5 text-quantum-600" />
            <span>Academic Concepts Made Plain</span>
          </div>
          <h3 className="text-lg font-bold text-slate-900">
            Understanding the Quantum Circuit in Plain Language
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Clear explanations of how each quantum operation contributes to crop disease classification.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Concept 1: Quantum Encoding */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center text-xs font-bold font-mono">1</span>
              <h4 className="font-bold text-sm text-slate-900">Angle Encoding (State Preparation)</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Classical image data cannot be directly input into quantum gates. We map each of the 4 continuous classical feature values &theta;<sub>i</sub> &isin; [-&pi;, +&pi;] into the rotation angle of a single-qubit RY(&theta;<sub>i</sub>) gate. This rotates each qubit out of its ground state |0&#10217; into a quantum superposition state.
            </p>
          </div>

          {/* Concept 2: Parameterized Rotations */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-lg bg-quantum-100 text-quantum-800 flex items-center justify-center text-xs font-bold font-mono">2</span>
              <h4 className="font-bold text-sm text-slate-900">Parameterized Gates (Variational Ansatz)</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Just like classical neural networks have trainable weight matrices W, our quantum circuit has trainable rotation angles w. We use arbitrary single-qubit rotation gates Rot(&phi;, &theta;, &omega;) on each wire. During backpropagation, classical gradient descent adjusts these angles to minimize cross-entropy loss.
            </p>
          </div>

          {/* Concept 3: Quantum Entanglement */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-lg bg-purple-100 text-purple-800 flex items-center justify-center text-xs font-bold font-mono">3</span>
              <h4 className="font-bold text-sm text-slate-900">CNOT Entangling Gates (Non-Classical Correlation)</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              If qubits remained independent, the quantum system could be easily factored classically. By applying Controlled-NOT (CNOT) gates between neighboring qubits in a ring topology, we entangle the qubits. This allows the model to learn complex non-linear interactions and cross-correlations between different leaf lesion characteristics.
            </p>
          </div>

          {/* Concept 4: Measurement & Observables */}
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center space-x-2">
              <span className="w-6 h-6 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center text-xs font-bold font-mono">4</span>
              <h4 className="font-bold text-sm text-slate-900">Pauli-Z Expectation Value Readout</h4>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Quantum states collapse upon measurement. To obtain a smooth, differentiable output for gradient descent, we calculate the mathematical expectation value of the Pauli-Z operator &#10216;Z<sub>i</sub>&#10217; = &#10216;&psi; | Z<sub>i</sub> | &psi;&#10217;. This returns a continuous real number between -1.0 and +1.0 for each qubit, which feeds into the classical classification layer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
