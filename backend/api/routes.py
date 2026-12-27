import os
import uuid
from pathlib import Path
from fastapi import APIRouter, UploadFile, File, HTTPException, status
from typing import List

from backend.core.config import settings
from backend.api.schemas import (
    HealthResponse,
    PredictionResponse,
    ModelInfoResponse,
    ComparisonMetricsResponse,
    PredictionHistoryItem,
    SampleImageModel
)
from backend.services.history_service import HistoryService
from backend.services.sample_service import SampleService
from backend.services.inference_service import InferenceService

router = APIRouter(prefix="/api", tags=["Crop Disease QML"])

@router.get("/health", response_model=HealthResponse)
async def check_health():
    return HealthResponse(
        status="ok",
        simulator=f"PennyLane {settings.QUANTUM_DEVICE}",
        device="CPU / Simulator",
        version=settings.VERSION,
        num_qubits=settings.NUM_QUBITS,
        qubit_wires=list(range(settings.NUM_QUBITS))
    )

@router.get("/model-info", response_model=ModelInfoResponse)
async def get_model_info():
    return InferenceService.get_model_specs()

@router.get("/metrics", response_model=ComparisonMetricsResponse)
async def get_evaluation_metrics():
    return InferenceService.get_benchmark_metrics()

@router.get("/history", response_model=List[PredictionHistoryItem])
async def get_history(limit: int = 50):
    return HistoryService.get_all(limit=limit)

@router.delete("/history/{record_id}")
async def delete_history_item(record_id: str):
    success = HistoryService.delete_record(record_id)
    if not success:
        raise HTTPException(status_code=404, detail=f"Record {record_id} not found")
    return {"success": True, "deleted_id": record_id}

@router.delete("/history")
async def clear_all_history():
    HistoryService.clear_all()
    return {"success": True, "message": "All prediction history cleared"}

@router.get("/samples", response_model=List[SampleImageModel])
async def get_sample_images():
    return SampleService.initialize_and_get_samples()

@router.post("/predict", response_model=PredictionResponse)
async def predict_crop_disease(file: UploadFile = File(...)):
    # 1. Validate file content type
    allowed_types = ["image/jpeg", "image/png", "image/webp", "image/jpg"]
    if file.content_type not in allowed_types:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=f"Unsupported file type: {file.content_type}. Please upload a JPEG, PNG, or WebP image."
        )

    # 2. Read bytes and validate size (max 10MB)
    image_bytes = await file.read()
    if len(image_bytes) > 10 * 1024 * 1024:
        raise HTTPException(
            status_code=status.HTTP_413_REQUEST_ENTITY_TOO_LARGE,
            detail="File size exceeds maximum limit of 10MB."
        )

    if len(image_bytes) == 0:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Uploaded file is empty."
        )

    # 3. Execute inference
    try:
        prediction = InferenceService.predict_from_bytes(image_bytes, filename=file.filename or "uploaded_leaf.jpg")
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Inference pipeline execution error: {str(e)}"
        )

    # 4. Save to history
    rec_id = f"pred_{uuid.uuid4().hex[:8]}"
    HistoryService.add_record(
        rec_id=rec_id,
        filename=file.filename or "uploaded_leaf.jpg",
        predicted_class=prediction.predicted_class,
        confidence=prediction.confidence,
        severity=prediction.severity,
        expectation_values=prediction.pipeline_stages.quantum_measurement.expectation_values,
        model_mode=prediction.model_mode,
        total_latency_ms=prediction.timing.total_latency_ms
    )

    return prediction

@router.post("/predict-sample/{sample_id}", response_model=PredictionResponse)
async def predict_from_sample(sample_id: str):
    try:
        sample_path = SampleService.get_sample_path(sample_id)
        with open(sample_path, "rb") as f:
            image_bytes = f.read()
    except FileNotFoundError:
        raise HTTPException(status_code=404, detail=f"Sample {sample_id} not found")

    prediction = InferenceService.predict_from_bytes(image_bytes, filename=sample_path.name)
    
    # Save to history
    rec_id = f"pred_{uuid.uuid4().hex[:8]}"
    HistoryService.add_record(
        rec_id=rec_id,
        filename=sample_path.name,
        predicted_class=prediction.predicted_class,
        confidence=prediction.confidence,
        severity=prediction.severity,
        expectation_values=prediction.pipeline_stages.quantum_measurement.expectation_values,
        model_mode=prediction.model_mode,
        total_latency_ms=prediction.timing.total_latency_ms
    )

    return prediction
