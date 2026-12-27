import React, { useState } from 'react';
import { 
  History, 
  Trash2, 
  Clock, 
  FileText, 
  Database, 
  Search, 
  Filter, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  Cpu
} from 'lucide-react';
import { PredictionHistoryItem } from '../types';

interface PredictionHistoryProps {
  history: PredictionHistoryItem[];
  onDeleteItem: (id: string) => void;
  onClearHistory: () => void;
  backendOnline: boolean;
  onSelectHistoryItem: (item: PredictionHistoryItem) => void;
}

export const PredictionHistory: React.FC<PredictionHistoryProps> = ({
  history,
  onDeleteItem,
  onClearHistory,
  backendOnline,
  onSelectHistoryItem,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.filename.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.predicted_class.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = selectedFilter === 'All' || item.predicted_class.includes(selectedFilter);
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Title Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-xs font-semibold mb-2">
            <History className="w-3.5 h-3.5" />
            <span>Auditing & Diagnostic Logs</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Prediction Audit History
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 max-w-xl mt-1">
            Historical log of executed leaf diagnoses. {backendOnline ? 'Persisted in backend SQLite database with local cache synchronization.' : 'Stored locally in client browser storage.'}
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl border border-rose-200 text-rose-700 bg-rose-50 hover:bg-rose-100 text-xs font-semibold transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All History</span>
          </button>
        )}
      </div>

      {/* Persistence Note Callout */}
      <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-xs flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2 text-slate-600">
          <Database className="w-4 h-4 text-quantum-600" />
          <span>
            Storage Mechanism: <strong className="text-slate-800">{backendOnline ? 'SQLite Database (/backend/crop_history.db)' : 'Browser LocalStorage'}</strong>
          </span>
        </div>
        <span className="text-slate-400 font-mono text-[11px]">
          Total Records: {history.length}
        </span>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by filename or disease class..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-agri-500 bg-white"
          />
        </div>

        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
          {['All', 'Healthy', 'Bacterial Spot', 'Early Blight', 'Late Blight'].map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedFilter(filter)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedFilter === filter
                  ? 'bg-agri-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* History Table / Empty State */}
      {filteredHistory.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-3 shadow-xs">
          <div className="w-12 h-12 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <History className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-slate-800">No Prediction Records Found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            {searchTerm || selectedFilter !== 'All'
              ? 'No historical predictions match your active filter criteria.'
              : 'Predictions generated during your testing sessions will be logged here with timestamps and quantum expectation measurements.'}
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Timestamp</th>
                  <th className="py-3 px-4">Specimen File</th>
                  <th className="py-3 px-4">Predicted Diagnosis</th>
                  <th className="py-3 px-3 text-center">Confidence</th>
                  <th className="py-3 px-4 text-center">Quantum Measurement ⟨Z⟩</th>
                  <th className="py-3 px-3 text-center">Latency</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {filteredHistory.map((item) => {
                  const isHealthy = item.predicted_class.toLowerCase().includes('healthy');
                  return (
                    <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3.5 px-4 font-mono text-[11px] text-slate-500 whitespace-nowrap">
                        {item.timestamp ? new Date(item.timestamp).toLocaleString() : 'Just now'}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-slate-900 flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="truncate max-w-[160px]" title={item.filename}>
                          {item.filename}
                        </span>
                      </td>
                      <td className="py-3.5 px-4">
                        <span className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          isHealthy 
                            ? 'bg-emerald-100 text-emerald-800' 
                            : 'bg-quantum-100 text-quantum-800'
                        }`}>
                          <span>{item.predicted_class}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-3 text-center font-bold font-mono">
                        {(item.confidence * 100).toFixed(1)}%
                      </td>
                      <td className="py-3.5 px-4 text-center font-mono text-[11px] text-slate-600">
                        {item.expectation_values?.length > 0 ? (
                          <span className="bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                            [{item.expectation_values.map(v => v.toFixed(2)).join(', ')}]
                          </span>
                        ) : (
                          'N/A'
                        )}
                      </td>
                      <td className="py-3.5 px-3 text-center font-mono text-[11px] text-slate-500">
                        {item.total_latency_ms ? `${item.total_latency_ms.toFixed(1)} ms` : '--'}
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onDeleteItem(item.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                          title="Delete record"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
