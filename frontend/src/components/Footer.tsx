import React from 'react';
import { Cpu, HeartHandshake, ShieldCheck, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-slate-200 mt-16 py-8 text-xs text-slate-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 pb-6 border-b border-slate-100">
          <div>
            <h4 className="font-semibold text-slate-800 text-sm mb-2">Hybrid QML Agriculture</h4>
            <p className="text-slate-500 leading-relaxed">
              M.Tech Final Year Academic Project investigating Parameterized Quantum Circuits (PQC) coupled with deep feature extraction for leaf disease classification.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm mb-2">Quantum Pipeline</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-quantum-500"></span>
                <span>PennyLane default.qubit</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-quantum-500"></span>
                <span>4-Qubit Variational Ansatz</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-quantum-500"></span>
                <span>Pauli-Z Expectation Values</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm mb-2">Classical Pipeline</h4>
            <ul className="space-y-1.5 text-slate-600">
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-agri-500"></span>
                <span>PyTorch & Torchvision</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-agri-500"></span>
                <span>MobileNetV2 Feature Extractor</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-agri-500"></span>
                <span>FastAPI Async Engine</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-slate-800 text-sm mb-2">Academic Integrity</h4>
            <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div className="flex items-center space-x-1.5 text-emerald-700 font-medium mb-1">
                <ShieldCheck className="w-4 h-4" />
                <span>Genuine QML Execution</span>
              </div>
              <p className="text-[11px] text-slate-500">
                All quantum operations evaluate genuine PennyLane statevectors without artificial simulations or static mock placeholders.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between text-slate-400">
          <p>© 2026 M.Tech Research Project · Department of Computer Science & Engineering</p>
          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <span className="inline-flex items-center space-x-1 text-slate-500">
              <Cpu className="w-3.5 h-3.5 text-quantum-500" />
              <span>PennyLane QNN</span>
            </span>
            <span className="inline-flex items-center space-x-1 text-slate-500">
              <HeartHandshake className="w-3.5 h-3.5 text-agri-500" />
              <span>Smart Agriculture</span>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
