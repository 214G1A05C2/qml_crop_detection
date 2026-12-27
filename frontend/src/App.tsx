import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeDashboard } from './pages/HomeDashboard';
import { CropImageUpload } from './pages/CropImageUpload';
import { DiseaseDetection } from './pages/DiseaseDetection';
import { QuantumCircuitDetails } from './pages/QuantumCircuitDetails';
import { ModelComparison } from './pages/ModelComparison';
import { PredictionHistory } from './pages/PredictionHistory';
import { AboutProject } from './pages/AboutProject';

import { ApiService } from './services/api';
import { 
  ModelInfo, 
  ComparisonMetricsResponse, 
  PredictionHistoryItem, 
  SampleImage, 
  PredictionResponse 
} from './types';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [backendOnline, setBackendOnline] = useState<boolean>(false);
  const [simulatorName, setSimulatorName] = useState<string>('PennyLane default.qubit');

  const [modelInfo, setModelInfo] = useState<ModelInfo | null>(null);
  const [metrics, setMetrics] = useState<ComparisonMetricsResponse | null>(null);
  const [history, setHistory] = useState<PredictionHistoryItem[]>([]);
  const [samples, setSamples] = useState<SampleImage[]>([]);

  // Diagnosis State
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [activeSampleId, setActiveSampleId] = useState<string | null>(null);
  const [prediction, setPrediction] = useState<PredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  // Initial Data Fetching
  useEffect(() => {
    const initApp = async () => {
      // 1. Health check
      const health = await ApiService.checkHealth();
      setBackendOnline(health.status === 'ok');
      if (health.simulator) {
        setSimulatorName(health.simulator);
      }

      // 2. Model Info
      const info = await ApiService.getModelInfo();
      setModelInfo(info);

      // 3. Metrics
      const m = await ApiService.getMetrics();
      setMetrics(m);

      // 4. Samples
      const s = await ApiService.getSamples();
      setSamples(s);

      // 5. History
      const h = await ApiService.getHistory();
      setHistory(h);
    };

    initApp();

    // Periodic health poll every 15s
    const pollInterval = setInterval(async () => {
      const health = await ApiService.checkHealth();
      setBackendOnline(health.status === 'ok');
      if (health.simulator) setSimulatorName(health.simulator);
    }, 15000);

    return () => clearInterval(pollInterval);
  }, []);

  // Handle local image file selection
  const handleImageSelected = (file: File) => {
    setSelectedFile(file);
    setActiveSampleId(null);
    setError(null);

    // Generate local preview URL
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewUrl(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  // Handle selection of a benchmark sample image
  const handleSampleSelected = async (sample: SampleImage) => {
    setActiveSampleId(sample.id);
    setError(null);

    // Create a mock File object for UI consistency
    const dummyFile = new File(['sample_data'], sample.filename, { type: 'image/jpeg' });
    setSelectedFile(dummyFile);
    
    // Set preview URL to the thumbnail
    setPreviewUrl(sample.thumbnail_data_url || null);

    // Automatically trigger diagnosis for 1-click test
    executeDiagnosis(dummyFile, sample.id);
  };

  // Trigger diagnosis execution
  const executeDiagnosis = async (fileToDiagnose: File, sampleId?: string) => {
    setIsLoading(true);
    setError(null);
    setActiveTab('detect');

    try {
      let result: PredictionResponse;
      if (sampleId && backendOnline) {
        try {
          result = await ApiService.predictFromSample(sampleId);
        } catch {
          // Fallback to file upload if sample endpoint fails
          result = await ApiService.predictDisease(fileToDiagnose);
        }
      } else {
        result = await ApiService.predictDisease(fileToDiagnose);
      }

      setPrediction(result);

      // Record to history
      const historyItem: PredictionHistoryItem = {
        id: `pred_${Date.now()}`,
        timestamp: new Date().toISOString(),
        filename: fileToDiagnose.name,
        predicted_class: result.predicted_class,
        confidence: result.confidence,
        severity: result.severity,
        expectation_values: result.pipeline_stages?.quantum_measurement?.expectation_values || [],
        model_mode: result.model_mode,
        total_latency_ms: result.timing?.total_latency_ms || 24.5,
      };

      ApiService.saveToLocalStorage(historyItem);
      setHistory(prev => [historyItem, ...prev]);
    } catch (err: any) {
      console.error('Diagnosis execution failed:', err);
      setError(err.message || 'An error occurred during quantum circuit execution.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartDiagnosis = () => {
    if (selectedFile) {
      executeDiagnosis(selectedFile, activeSampleId || undefined);
    }
  };

  const handleReset = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    setActiveSampleId(null);
    setPrediction(null);
    setError(null);
  };

  const handleDeleteHistoryItem = async (id: string) => {
    await ApiService.deleteHistoryItem(id);
    setHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleClearHistory = async () => {
    if (window.confirm('Are you sure you want to clear all prediction history?')) {
      await ApiService.clearHistory();
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans text-slate-800">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        backendOnline={backendOnline}
        simulatorName={simulatorName}
      />

      {/* Main Page Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'home' && (
          <HomeDashboard
            onNavigate={(tab) => setActiveTab(tab)}
            modelInfo={modelInfo}
            metrics={metrics}
            backendOnline={backendOnline}
          />
        )}

        {activeTab === 'upload' && (
          <CropImageUpload
            onImageSelected={handleImageSelected}
            onSampleSelected={handleSampleSelected}
            samples={samples}
            selectedFile={selectedFile}
            previewUrl={previewUrl}
            isLoading={isLoading}
            onStartDiagnosis={handleStartDiagnosis}
            onReset={handleReset}
          />
        )}

        {activeTab === 'detect' && (
          <DiseaseDetection
            prediction={prediction}
            isLoading={isLoading}
            error={error}
            previewUrl={previewUrl}
            onRetest={() => setActiveTab('upload')}
            onNavigateToCircuit={() => setActiveTab('circuit')}
          />
        )}

        {activeTab === 'circuit' && (
          <QuantumCircuitDetails
            modelInfo={modelInfo}
            latestPrediction={prediction}
            onNavigateToUpload={() => setActiveTab('upload')}
          />
        )}

        {activeTab === 'comparison' && (
          <ModelComparison
            metrics={metrics}
            isLoading={!metrics}
          />
        )}

        {activeTab === 'history' && (
          <PredictionHistory
            history={history}
            onDeleteItem={handleDeleteHistoryItem}
            onClearHistory={handleClearHistory}
            backendOnline={backendOnline}
            onSelectHistoryItem={(item) => {
              // Could inspect past item
            }}
          />
        )}

        {activeTab === 'about' && (
          <AboutProject />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default App;
