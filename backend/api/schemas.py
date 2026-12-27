from pydantic import BaseModel, Field
from typing import Dict, List, Optional, Any

class HealthResponse(BaseModel):
    status: str
    simulator: str
    device: str
    version: str
    num_qubits: int
    qubit_wires: List[int]

class TreatmentInfo(BaseModel):
    description: str
    management: str
    organic_solution: str
    chemical_option: Optional[str] = None

class PreprocessingStage(BaseModel):
    original_size: List[int]
    processed_size: List[int]
    normalization: str
    channels: int

class FeatureExtractionStage(BaseModel):
    backbone: str
    output_features_count: int
    sample_features: List[float]

class DimensionReductionStage(BaseModel):
    input_dim: int
    reduced_dim: int
    scaling_method: str
    angles_radians: List[float]

class QuantumEncodingStage(BaseModel):
    encoding_type: str
    angles: List[float]
    state_vector_summary: str

class QuantumExecutionStage(BaseModel):
    simulator: str
    qubits: int
    layers: int
    total_gates: int
    gate_breakdown: Dict[str, int]
    execution_time_ms: float

class QuantumMeasurementStage(BaseModel):
    observable: str
    expectation_values: List[float]

class ClassificationStage(BaseModel):
    logits: List[float]
    softmax_probabilities: Dict[str, float]
    decision: str

class PipelineStagesModel(BaseModel):
    preprocessing: PreprocessingStage
    feature_extraction: FeatureExtractionStage
    dimension_reduction: DimensionReductionStage
    quantum_encoding: QuantumEncodingStage
    quantum_execution: QuantumExecutionStage
    quantum_measurement: QuantumMeasurementStage
    classification: ClassificationStage

class TimingInfo(BaseModel):
    classical_preprocessing_ms: float
    feature_extraction_ms: float
    quantum_circuit_ms: float
    total_latency_ms: float

class PredictionResponse(BaseModel):
    success: bool
    predicted_class: str
    confidence: float
    probabilities: Dict[str, float]
    severity: str
    treatment: TreatmentInfo
    pipeline_stages: PipelineStagesModel
    timing: TimingInfo
    model_mode: str
    timestamp: str

class ModelInfoResponse(BaseModel):
    model_name: str
    architecture_type: str
    qubits: int
    circuit_layers: int
    ansatz: str
    backend_device: str
    trainable_quantum_params: int
    trainable_classical_params: int
    total_params: int
    classes: List[str]
    circuit_diagram_ascii: str
    entanglement_type: str
    observables: List[str]
    is_trained: bool

class PerClassMetric(BaseModel):
    class_name: str
    precision: float
    recall: float
    f1: float
    support: int

class ConfusionMatrixModel(BaseModel):
    labels: List[str]
    matrix: List[List[int]]

class ModelMetricSet(BaseModel):
    model_name: str
    model_type: str
    accuracy: float
    macro_precision: float
    macro_recall: float
    macro_f1: float
    loss: float
    avg_inference_latency_ms: float
    parameter_count: int
    confusion_matrix: ConfusionMatrixModel
    per_class: List[PerClassMetric]

class ComparisonMetricsResponse(BaseModel):
    dataset_name: str
    test_samples_count: int
    evaluation_date: str
    hybrid_model: ModelMetricSet
    classical_baseline: ModelMetricSet
    scientific_summary: str

class PredictionHistoryItem(BaseModel):
    id: str
    timestamp: str
    filename: str
    predicted_class: str
    confidence: float
    severity: str
    expectation_values: List[float]
    model_mode: str
    total_latency_ms: float

class SampleImageModel(BaseModel):
    id: str
    filename: str
    class_name: str
    display_label: str
    thumbnail_data_url: str
    description: str
