import React from 'react';
import { 
  Activity, 
  Cpu, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Layers, 
  Eye, 
  Sliders, 
  Sparkles, 
  ShieldCheck, 
  FileText,
  RotateCcw,
  Zap
} from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { PredictionResponse } from '../types';
import { PipelineStepCard } from '../components/PipelineStepCard';

interface DiseaseDetectionProps {
  prediction: PredictionResponse | null;
  isLoading: boolean;
  error: string | null;
  previewUrl: string | null;
  onRetest: () => void;
  onNavigateToCircuit: () => void;
}

export const DiseaseDetection: React.FC<DiseaseDetectionProps> = ({
  prediction,
  isLoading,
  error,
  previewUrl,
  onRetest,
  onNavigateToCircuit,
}) => {
  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto py-16 text-center space-y-6">
        <div className="relative w-24 h-24 mx-auto flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-slate-200 border-t-quantum-600 animate-spin"></div>
          <div className="absolute inset-2 rounded-full border-4 border-slate-100 border-b-agri-600 animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
          <Cpu className="w-8 h-8 text-quantum-600 animate-pulse" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-slate-800">
            Executing Hybrid Quantum-Classical Pipeline
          </h3>
          <p className="text-xs text-slate-500 mt-2 max-w-md mx-auto">
            1. Extracting CNN features · 2. Projecting to 4-dim angles · 3. Simulating Parameterized Quantum Circuit on PennyLane <code className="bg-slate-100 px-1 py-0.5 rounded font-mono">default.qubit</code> · 4. Measuring Pauli-Z observables
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto py-12 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center mx-auto">
          <AlertTriangle className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-800">Inference Request Failed</h3>
        <p className="text-xs text-rose-600 bg-rose-50 p-3 rounded-xl border border-rose-200 font-mono">
          {error}
        </p>
        <button
          onClick={onRetest}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Upload Another Image</span>
        </button>
      </div>
    );
  }

  if (!prediction) {
    return (
      <div className="max-w-xl mx-auto py-16 text-center space-y-4 bg-white rounded-3xl border border-slate-200 p-8 shadow-xs">
        <div className="w-16 h-16 rounded-2xl bg-agri-50 text-agri-600 flex items-center justify-center mx-auto">
          <Activity className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-800">No Image Diagnosed Yet</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Upload a crop leaf photograph or select one of the benchmark samples to execute the hybrid quantum machine learning classifier.
        </p>
        <button
          onClick={onRetest}
          className="inline-flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-agri-600 text-white text-xs font-bold hover:bg-agri-700 shadow-md shadow-agri-600/20"
        >
          <span>Go to Image Upload</span>
        </button>
      </div>
    );
  }

  // Format probabilities for Recharts bar chart
  const probabilityChartData = Object.entries(prediction.probabilities || {}).map(([className, prob]) => ({
    name: className.replace('Tomato ', ''),
    fullName: className,
    probability: Math.round(prob * 1000) / 10,
    isPredicted: className === prediction.predicted_class,
  }));

  const isHealthy = prediction.predicted_class.toLowerCase().includes('healthy');

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Banner: Diagnosis Result Summary */}
      <div className={`p-6 sm:p-8 rounded-3xl border shadow-md relative overflow-hidden ${
        isHealthy 
          ? 'bg-gradient-to-r from-emerald-900 to-slate-900 border-emerald-700/50 text-white' 
          : 'bg-gradient-to-r from-rose-950 via-slate-900 to-quantum-950 border-rose-800/50 text-white'
      }`}>
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center space-x-5">
            {previewUrl && (
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-white/20 shrink-0 shadow-md">
                <img src={previewUrl} alt="Analyzed Crop Leaf" className="w-full h-full object-cover" />
              </div>
            )}
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                  isHealthy ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}>
                  {prediction.severity} Severity
                </span>
                <span className="text-[11px] text-slate-300 flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Latency: {prediction.timing.total_latency_ms.toFixed(1)} ms</span>
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                {prediction.predicted_class}
              </h2>
              <p className="text-xs text-slate-300">
                Hybrid QNN Confidence: <span className="font-bold text-white text-sm">{(prediction.confidence * 100).toFixed(2)}%</span>
                <span className="text-slate-400 ml-2">({prediction.model_mode === 'trained_hybrid_qnn' ? 'Trained Model Checkpoint' : 'Demo Execution'})</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
            <button
              onClick={onNavigateToCircuit}
              className="flex-1 lg:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white backdrop-blur-sm transition-all"
            >
              <Cpu className="w-4 h-4 text-quantum-300" />
              <span>Inspect Circuit State</span>
            </button>
            <button
              onClick={onRetest}
              className="flex-1 lg:flex-initial inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-slate-100 text-xs font-bold transition-all"
            >
              <RotateCcw className="w-4 h-4" />
              <span>New Diagnosis</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid: Probability Distribution & Agronomic Treatment */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Probabilities Bar Chart */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900">Softmax Posterior Probabilities</h3>
              <p className="text-xs text-slate-500">Evaluated from Quantum Measurement Expectation Vector ⟨Z⟩</p>
            </div>
            <span className="text-[11px] font-mono font-bold text-quantum-700 bg-quantum-50 px-2 py-0.5 rounded border border-quantum-200">
              4 Classes
            </span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={probabilityChartData} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <XAxis type="number" domain={[0, 100]} unit="%" tick={{ fontSize: 10, fill: '#64748b' }} />
                <YAxis dataKey="name" type="category" tick={{ fontSize: 11, fill: '#334155', fontWeight: 600 }} />
                <Tooltip
                  formatter={(value: any) => [`${value}%`, 'Confidence']}
                  labelFormatter={(name) => `Class: ${name}`}
                />
                <Bar dataKey="probability" radius={[0, 6, 6, 0]}>
                  {probabilityChartData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.isPredicted ? (isHealthy ? '#16a34a' : '#8b5cf6') : '#cbd5e1'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 grid grid-cols-2 gap-3 text-xs">
            <div className="p-2.5 bg-slate-50 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-medium">QUANTUM INFERENCE TIME</span>
              <span className="font-mono font-bold text-slate-800">
                {prediction.timing.quantum_circuit_ms.toFixed(2)} ms
              </span>
            </div>
            <div className="p-2.5 bg-slate-50 rounded-xl">
              <span className="text-slate-400 text-[10px] block font-medium">FEATURE EXTRACTION TIME</span>
              <span className="font-mono font-bold text-slate-800">
                {prediction.timing.feature_extraction_ms.toFixed(2)} ms
              </span>
            </div>
          </div>
        </div>

        {/* Agronomic Management & Farmer Guidance */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <ShieldCheck className="w-5 h-5 text-agri-600" />
              <h3 className="text-sm font-bold text-slate-900">Agronomic Management & Action Plan</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {prediction.treatment.description}
            </p>

            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-agri-50/70 border border-agri-200 text-xs">
                <span className="font-bold text-agri-900 block mb-1">Recommended Cultural Practice:</span>
                <p className="text-agri-800 leading-relaxed text-[11px]">{prediction.treatment.management}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs">
                <span className="font-bold text-emerald-900 block mb-1">Biological / Organic Solution:</span>
                <p className="text-emerald-800 leading-relaxed text-[11px]">{prediction.treatment.organic_solution}</p>
              </div>

              {prediction.treatment.chemical_option && (
                <div className="p-3.5 rounded-xl bg-amber-50/70 border border-amber-200 text-xs">
                  <span className="font-bold text-amber-900 block mb-1">Targeted Chemical Control:</span>
                  <p className="text-amber-800 leading-relaxed text-[11px]">{prediction.treatment.chemical_option}</p>
                </div>
              )}
            </div>
          </div>

          <p className="text-[10px] text-slate-400 mt-4 border-t pt-2">
            Guidance based on standard agricultural extension pathology recommendations.
          </p>
        </div>
      </div>

      {/* Complete Step-by-Step Pipeline Diagnostics */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xs">
        <div className="mb-6">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-quantum-600" />
            <h3 className="text-base font-bold text-slate-900">
              Detailed 6-Stage Processing Pipeline Inspection
            </h3>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Exact mathematical activations recorded at each component of the hybrid quantum-classical architecture during this diagnosis.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Stage 1: Preprocessing */}
          <PipelineStepCard
            stepNumber={1}
            title="Image Preprocessing"
            category="Classical ML"
            description="Input image validation, RGB channel extraction, bilinear interpolation to 224×224 pixels, and channel-wise normalization."
            icon={Eye}
            details={{
              "Original Resolution": `${prediction.pipeline_stages.preprocessing.original_size[0]}×${prediction.pipeline_stages.preprocessing.original_size[1]}`,
              "Target Resolution": "224×224 px",
              "Normalization": prediction.pipeline_stages.preprocessing.normalization,
              "Tensor Channels": prediction.pipeline_stages.preprocessing.channels,
            }}
          />

          {/* Stage 2: Feature Extraction */}
          <PipelineStepCard
            stepNumber={2}
            title="Deep Feature Extraction"
            category="Classical ML"
            description="MobileNetV2 inverted residual blocks extract spatial feature maps, followed by global average pooling."
            icon={Layers}
            details={{
              "Backbone Architecture": prediction.pipeline_stages.feature_extraction.backbone,
              "Feature Vector Size": `${prediction.pipeline_stages.feature_extraction.output_features_count} dims`,
              "Sample Norm": prediction.pipeline_stages.feature_extraction.sample_features.slice(0, 3).map(v => v.toFixed(3)).join(', ') + '...',
            }}
          />

          {/* Stage 3: Dimensionality Reduction */}
          <PipelineStepCard
            stepNumber={3}
            title="Quantum Feature Bottleneck"
            category="Hybrid Interface"
            description="Linear bottleneck layer projects high-dimensional features into 4 continuous rotation angles scaled via Tanh to [-π, π]."
            icon={Sliders}
            details={{
              "Input Dimensions": prediction.pipeline_stages.dimension_reduction.input_dim,
              "Projected Wires": `${prediction.pipeline_stages.dimension_reduction.reduced_dim} qubits`,
              "Angle 0 (θ0)": `${prediction.pipeline_stages.dimension_reduction.angles_radians[0]?.toFixed(3)} rad`,
              "Angle 1 (θ1)": `${prediction.pipeline_stages.dimension_reduction.angles_radians[1]?.toFixed(3)} rad`,
            }}
          />

          {/* Stage 4: Quantum State Preparation */}
          <PipelineStepCard
            stepNumber={4}
            title="Angle Embedding Preparation"
            category="Quantum ML"
            description="Applies RY rotation gates on initial ground state |0000⟩ to prepare parameterized state |ψ(θ)⟩."
            icon={Cpu}
            details={{
              "Encoding Method": prediction.pipeline_stages.quantum_encoding.encoding_type,
              "Initial State": "|0000⟩ Ground",
              "Superposition": "16 Basis Amplitudes",
              "Hilbert Dimension": "2^4 = 16",
            }}
          />

          {/* Stage 5: Parameterized Quantum Circuit Execution */}
          <PipelineStepCard
            stepNumber={5}
            title="Variational Circuit Execution"
            category="Quantum ML"
            description="2 layers of parameterized single-qubit Rot gates interleaved with CNOT ring entangling operations."
            icon={Sparkles}
            details={{
              "Simulator Device": prediction.pipeline_stages.quantum_execution.simulator,
              "Circuit Layers": prediction.pipeline_stages.quantum_execution.layers,
              "Total Quantum Gates": prediction.pipeline_stages.quantum_execution.total_gates,
              "Execution Time": `${prediction.pipeline_stages.quantum_execution.execution_time_ms.toFixed(2)} ms`,
            }}
          />

          {/* Stage 6: Measurement & Classification */}
          <PipelineStepCard
            stepNumber={6}
            title="Pauli-Z Readout & Decision"
            category="Hybrid Interface"
            description="Calculates expectation values ⟨Z_i⟩ on each wire and feeds the 4D measurement vector to the final classification head."
            icon={CheckCircle2}
            details={{
              "Observables": prediction.pipeline_stages.quantum_measurement.observable,
              "⟨Z0⟩, ⟨Z1⟩": `${prediction.pipeline_stages.quantum_measurement.expectation_values[0]?.toFixed(3)}, ${prediction.pipeline_stages.quantum_measurement.expectation_values[1]?.toFixed(3)}`,
              "⟨Z2⟩, ⟨Z3⟩": `${prediction.pipeline_stages.quantum_measurement.expectation_values[2]?.toFixed(3)}, ${prediction.pipeline_stages.quantum_measurement.expectation_values[3]?.toFixed(3)}`,
              "Predicted Decision": prediction.pipeline_stages.classification.decision,
            }}
          />
        </div>
      </div>
    </div>
  );
};
