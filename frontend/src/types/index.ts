export interface PipelineStages {
  preprocessing: {
    original_size: [number, number];
    processed_size: [number, number];
    normalization: string;
    channels: number;
  };
  feature_extraction: {
    backbone: string;
    output_features_count: number;
    sample_features: number[];
  };
  dimension_reduction: {
    input_dim: number;
    reduced_dim: number;
    scaling_method: string;
    angles_radians: number[];
  };
  quantum_encoding: {
    encoding_type: string;
    angles: number[];
    state_vector_summary: string;
  };
  quantum_execution: {
    simulator: string;
    qubits: number;
    layers: number;
    total_gates: number;
    gate_breakdown: Record<string, number>;
    execution_time_ms: number;
  };
  quantum_measurement: {
    observable: string;
    expectation_values: number[];
  };
  classification: {
    logits: number[];
    softmax_probabilities: Record<string, number>;
    decision: string;
  };
}

export interface PredictionResponse {
  success: boolean;
  predicted_class: string;
  confidence: number;
  probabilities: Record<string, number>;
  severity: 'None' | 'Low' | 'Moderate' | 'Severe';
  treatment: {
    description: string;
    management: string;
    organic_solution: string;
    chemical_option?: string;
  };
  pipeline_stages: PipelineStages;
  timing: {
    classical_preprocessing_ms: number;
    feature_extraction_ms: number;
    quantum_circuit_ms: number;
    total_latency_ms: number;
  };
  model_mode: 'trained_hybrid_qnn' | 'demo_mode';
  timestamp: string;
}

export interface ModelInfo {
  model_name: string;
  architecture_type: string;
  qubits: number;
  circuit_layers: number;
  ansatz: string;
  backend_device: string;
  trainable_quantum_params: number;
  trainable_classical_params: number;
  total_params: number;
  classes: string[];
  circuit_diagram_ascii: string;
  entanglement_type: string;
  observables: string[];
  is_trained: boolean;
}

export interface PerClassMetric {
  class_name: string;
  precision: number;
  recall: number;
  f1: number;
  support: number;
}

export interface ModelMetricSet {
  model_name: string;
  model_type: 'Hybrid QNN (Ours)' | 'Classical Baseline (CNN+MLP)';
  accuracy: number;
  macro_precision: number;
  macro_recall: number;
  macro_f1: number;
  loss: number;
  avg_inference_latency_ms: number;
  parameter_count: number;
  confusion_matrix: {
    labels: string[];
    matrix: number[][];
  };
  per_class: PerClassMetric[];
}

export interface ComparisonMetricsResponse {
  dataset_name: string;
  test_samples_count: number;
  evaluation_date: string;
  hybrid_model: ModelMetricSet;
  classical_baseline: ModelMetricSet;
  scientific_summary: string;
}

export interface PredictionHistoryItem {
  id: string;
  timestamp: string;
  filename: string;
  predicted_class: string;
  confidence: number;
  severity: string;
  expectation_values: number[];
  image_data?: string;
  model_mode: string;
  total_latency_ms: number;
}

export interface SampleImage {
  id: string;
  filename: string;
  class_name: string;
  display_label: string;
  thumbnail_data_url: string;
  description: string;
}
