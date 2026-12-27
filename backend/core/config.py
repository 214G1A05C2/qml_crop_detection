from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
BACKEND_DIR = PROJECT_ROOT / "backend"
DATA_DIR = PROJECT_ROOT / "data"
MODELS_DIR = PROJECT_ROOT / "models"
SAMPLES_DIR = DATA_DIR / "samples"
DATABASE_PATH = BACKEND_DIR / "crop_history.db"

# Create directories if they don't exist
DATA_DIR.mkdir(parents=True, exist_ok=True)
MODELS_DIR.mkdir(parents=True, exist_ok=True)
SAMPLES_DIR.mkdir(parents=True, exist_ok=True)

class Settings:
    PROJECT_NAME: str = "Hybrid Quantum-Classical Crop Disease Detection"
    VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    
    # QML Architecture Configuration
    NUM_QUBITS: int = 4
    CIRCUIT_LAYERS: int = 2
    QUANTUM_DEVICE: str = "default.qubit"
    IMAGE_SIZE: int = 224
    
    # Target Crop Disease Classes (Tomato foliar pathology benchmark)
    CLASSES: list[str] = [
        "Tomato Healthy",
        "Tomato Early Blight",
        "Tomato Late Blight",
        "Tomato Bacterial Spot"
    ]
    
    # Path to saved model weights
    HYBRID_MODEL_PATH: Path = MODELS_DIR / "hybrid_qnn.pth"
    CLASSICAL_MODEL_PATH: Path = MODELS_DIR / "classical_baseline.pth"
    METRICS_FILE_PATH: Path = MODELS_DIR / "evaluation_metrics.json"

settings = Settings()
