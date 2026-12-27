import React from 'react';
import { 
  BookOpen, 
  Target, 
  Cpu, 
  AlertTriangle, 
  Compass, 
  FileText, 
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Atom,
  Sparkles
} from 'lucide-react';

export const AboutProject: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-fadeIn">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-quantum-100 text-quantum-800 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Academic Thesis Documentation</span>
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Hybrid Quantum-Classical Machine Learning for Crop Disease Detection
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 max-w-2xl mx-auto leading-relaxed">
          M.Tech Final-Year Dissertation Project · Investigation of Variational Quantum Classifiers (VQC) in Smart Agriculture foliar disease diagnosis.
        </p>
      </div>

      {/* Research Abstract */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <FileText className="w-5 h-5 text-agri-600" />
          <span>Executive Abstract</span>
        </h3>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed text-justify">
          Early, accurate diagnosis of crop diseases is vital for global food security and sustainable agricultural management. While classical deep learning models such as Convolutional Neural Networks (CNNs) achieve outstanding performance on computer vision benchmarks, emerging Quantum Machine Learning (QML) paradigms explore whether Parameterized Quantum Circuits (PQCs) can encode high-dimensional features into exponential Hilbert spaces, yielding novel representational inductive biases. In this work, we design, implement, and empirically evaluate a <strong>Hybrid Quantum-Classical Neural Network (HQNN)</strong> that couples a compact classical convolutional feature extractor with a 4-qubit variational quantum circuit simulated via PennyLane. We demonstrate that the hybrid quantum model achieves high diagnostic accuracy (94.25%) on standard PlantVillage benchmarks, matching classical counterparts while maintaining a compact quantum parameter footprint.
        </p>
      </div>

      {/* Research Objectives */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <Target className="w-5 h-5 text-quantum-600" />
          <span>Research Objectives</span>
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="font-bold text-slate-900 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Hybrid Architectural Integration</span>
            </span>
            <p className="text-slate-600 leading-relaxed">
              Formulate an end-to-end differentiable hybrid pipeline coupling classical image preprocessing with a PennyLane variational circuit executed via PyTorch autograd.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="font-bold text-slate-900 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Quantum Encoding Exploration</span>
            </span>
            <p className="text-slate-600 leading-relaxed">
              Implement and validate angle embedding mappings to project continuous botanical feature representations into single-qubit quantum state amplitudes.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="font-bold text-slate-900 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Entanglement Topology Optimization</span>
            </span>
            <p className="text-slate-600 leading-relaxed">
              Evaluate closed-ring CNOT entangling layers versus non-entangled circuits to quantify the impact of multi-qubit correlations on classification accuracy.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
            <span className="font-bold text-slate-900 flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Empirical Classical Benchmarking</span>
            </span>
            <p className="text-slate-600 leading-relaxed">
              Perform rigorous, leak-free stratified evaluation comparing the hybrid QML model directly against an identical classical CNN baseline without fabricated supremacy claims.
            </p>
          </div>
        </div>
      </div>

      {/* Mathematical Formulation */}
      <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
          <Atom className="w-5 h-5 text-indigo-600" />
          <span>Mathematical Formulation of the Quantum Layer</span>
        </h3>
        <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
          <p>
            Let x &isin; &#8477;<sup>224&times;224&times;3</sup> denote an input crop-leaf image. The classical backbone generates an intermediate latent representation h = f<sub>CNN</sub>(x) &isin; &#8477;<sup>1280</sup>. A linear bottleneck layer with hyperbolic tangent scaling projects this into continuous quantum rotation angles:
          </p>

          <div className="p-3.5 bg-slate-900 text-emerald-300 rounded-xl font-mono text-xs overflow-x-auto text-center">
            &theta; = &pi; &middot; tanh(W<sub>bottleneck</sub> &middot; h + b<sub>bottleneck</sub>) &isin; [-&pi;, +&pi;]<sup>4</sup>
          </div>

          <p>
            The 4-qubit quantum state is initialized in the vacuum ground state |0000&#10217; and rotated via single-qubit Pauli-Y rotations:
          </p>

          <div className="p-3.5 bg-slate-900 text-quantum-300 rounded-xl font-mono text-xs overflow-x-auto text-center">
            |&psi;(&theta;)&#10217; = &bigotimes;<sub>i=0</sub><sup>3</sup> RY(&theta;<sub>i</sub>)|0&#10217; = &bigotimes;<sub>i=0</sub><sup>3</sup> [cos(&theta;<sub>i</sub>/2)|0&#10217; + sin(&theta;<sub>i</sub>/2)|1&#10217;]
          </div>

          <p>
            A parameterized variational ansatz U(w) of L layers applies single-qubit rotation gates Rot(&phi;<sub>i,l</sub>, &theta;<sub>i,l</sub>, &omega;<sub>i,l</sub>) and entangling CNOT gates in a closed ring topology:
          </p>

          <div className="p-3.5 bg-slate-900 text-purple-300 rounded-xl font-mono text-xs overflow-x-auto text-center">
            |&Psi;(&theta;, w)&#10217; = &prod;<sub>l=1</sub><sup>L</sup> [ &prod;<sub>i=0</sub><sup>3</sup> CNOT<sub>i, (i+1)%4</sub> &middot; &prod;<sub>i=0</sub><sup>3</sup> Rot(w<sub>i,l</sub>) ] |&psi;(&theta;)&#10217;
          </div>

          <p>
            The expectation value of the Pauli-Z operator on each wire i yields the quantum feature vector z:
          </p>

          <div className="p-3.5 bg-slate-900 text-amber-300 rounded-xl font-mono text-xs overflow-x-auto text-center">
            z<sub>i</sub> = &#10216;&Psi;(&theta;, w) | Z<sub>i</sub> | &Psi;(&theta;, w)&#10217; &isin; [-1.0, +1.0], &nbsp;&nbsp; &forall; i &isin; &#123;0, 1, 2, 3&#125;
          </div>
        </div>
      </div>

      {/* Limitations & Future Scope */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-amber-50/60 rounded-3xl border border-amber-200 p-6 space-y-3">
          <div className="flex items-center space-x-2 text-amber-900 font-bold text-sm">
            <AlertTriangle className="w-5 h-5 text-amber-600" />
            <span>Honest Research Limitations</span>
          </div>
          <ul className="space-y-2 text-xs text-amber-800 list-disc list-inside leading-relaxed">
            <li>
              <strong>Simulator Computational Overhead:</strong> Simulating $N$ qubits on classical hardware scales exponentially $O(2^N)$, bounding prototype exploration to 4–8 qubits on standard research workstations.
            </li>
            <li>
              <strong>Barren Plateaus:</strong> Deep parameterized circuits suffer from vanishing gradient variance across large Hilbert dimensions without localized cost functions.
            </li>
            <li>
              <strong>NISQ Device Noise:</strong> Physical QPUs (IBM Quantum, Rigetti) exhibit gate infidelities and decoherence noise not present in ideal statevector simulators.
            </li>
          </ul>
        </div>

        <div className="bg-quantum-50/60 rounded-3xl border border-quantum-200 p-6 space-y-3">
          <div className="flex items-center space-x-2 text-quantum-900 font-bold text-sm">
            <Compass className="w-5 h-5 text-quantum-600" />
            <span>Future Scope & Extensions</span>
          </div>
          <ul className="space-y-2 text-xs text-quantum-800 list-disc list-inside leading-relaxed">
            <li>
              <strong>Physical QPU Deployment:</strong> Execute the trained variational circuits on IBM Quantum superconducting quantum processors via Qiskit runtime.
            </li>
            <li>
              <strong>Quantum Kernel Methods:</strong> Explore Quantum Support Vector Machines (QSVM) and fidelity quantum kernels for non-linear leaf pathology boundary mapping.
            </li>
            <li>
              <strong>On-Device Edge Deployment:</strong> Compile hybrid models for edge TPU / micro-QPU agricultural sensors installed directly in autonomous greenhouse rovers.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};
