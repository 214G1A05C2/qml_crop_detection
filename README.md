# Hybrid Quantum-Classical Machine Learning for Crop Disease Detection

> **M.Tech Final-Year Research Project** — Department of Computer Science & Engineering

A full-stack smart-agriculture application demonstrating a genuine **Hybrid Quantum Neural Network (HQNN)** that couples a classical MobileNetV2 feature extractor with a 4-qubit PennyLane Parameterized Quantum Circuit (PQC) for tomato foliar disease classification.

---

## Project Structure

```
crop-disease-qml/
├── frontend/                     # React + TypeScript + Vite + Tailwind CSS UI
│   ├── src/
│   │   ├── components/           # Reusable UI components (Navbar, Footer, etc.)
│   │   ├── pages/                # 7 application pages
│   │   ├── services/api.ts       # REST API client layer
│   │   └── types/index.ts        # TypeScript model interfaces
│   ├── package.json
│   └── vite.config.ts
├── backend/                      # Python FastAPI backend
│   ├── core/
│   │   ├── config.py             # Application configuration
│   │   └── database.py           # SQLite setup
│   ├── api/
│   │   ├── routes.py             # REST API route definitions
│   │   └── schemas.py            # Pydantic request/response models
│   ├── ml/
│   │   ├── preprocessor.py       # Image validation & torchvision pipeline
│   │   ├── feature_extractor.py  # MobileNetV2 + bottleneck layer
│   │   └── dataset.py            # Dataset loaders & synthetic benchmark generator
│   ├── qml/
│   │   ├── circuit.py            # PennyLane PQC with angle embedding & CNOT entanglement
│   │   └── hybrid_model.py       # PyTorch Hybrid QNN & Classical Baseline
│   ├── services/
│   │   ├── inference_service.py  # Step-by-step pipeline execution
│   │   ├── history_service.py    # SQLite CRUD for prediction history
│   │   └── sample_service.py     # Benchmark leaf specimen generator
│   ├── training/
│   │   └── train.py              # Train + evaluate both models; export metrics
│   ├── tests/                    # 13 Pytest unit & integration tests
│   ├── main.py                   # FastAPI application entry point
│   └── requirements.txt
├── data/
│   ├── README.md                 # PlantVillage dataset download instructions
│   └── samples/                  # Auto-generated benchmark leaf images
├── models/                       # Saved model checkpoints & metrics
│   ├── hybrid_qnn.pth
│   ├── classical_baseline.pth
│   └── evaluation_metrics.json
├── docs/
│   └── architecture.md           # Quantum math & API specification
├── run_backend.bat               # Windows: start the FastAPI server
├── run_frontend.bat              # Windows: start the Vite dev server
├── pytest.ini
└── README.md                     # This file
```

---

## Prerequisites

| Tool | Version | Notes |
|------|---------|-------|
| Python | 3.12.x | Required. Install from [python.org](https://www.python.org/downloads/release/python-3120/) |
| Node.js | 18.x or 20.x+ | Required. Install from [nodejs.org](https://nodejs.org) |
| npm | 9.x or 11.x+ | Bundled with Node.js |
| Git | Any recent | Optional, for cloning |

> **Note:** PyTorch is installed as the CPU-only build. A CUDA GPU is **not** required but will speed up feature extraction.

---

## 1. Clone / Open the Project

If you cloned via Git:
```powershell
cd "c:\Users\binny\Documents\mtech 2nd year project\qml project"
```

---

## 2. Set Up the Python Virtual Environment

```powershell
# Create venv using Python 3.12
C:\Python312\python.exe -m venv .venv

# Activate it
.\.venv\Scripts\activate

# Install PyTorch (CPU-only) first
pip install torch torchvision --index-url https://download.pytorch.org/whl/cpu

# Install all other backend dependencies
pip install -r backend\requirements.txt
```

---

## 3. Set Up the Frontend

```powershell
cd frontend
npm install
cd ..
```

---

## 4. Train the Models (Optional — checkpoint already generated)

Model weights and evaluation metrics are saved in `models/` after running training. If `models/hybrid_qnn.pth` already exists, the server uses it automatically.

To re-train with the built-in synthetic benchmark dataset:

```powershell
# From project root, with venv active
.\.venv\Scripts\python.exe -m backend.training.train
```

**What this does:**
1. Procedurally generates 30 synthetic leaf specimens per class (healthy, early blight, late blight, bacterial spot) across train/val/test splits.
2. Trains the Hybrid Quantum Neural Network for 2 epochs (quantum layer + bottleneck + classifier head).
3. Trains the Classical Baseline (MobileNetV2 + MLP) for comparison.
4. Saves checkpoints to `models/hybrid_qnn.pth` and `models/classical_baseline.pth`.
5. Exports evaluation metrics to `models/evaluation_metrics.json`.

**To use the PlantVillage dataset instead**, download from Kaggle or GitHub (see `data/README.md`), arrange the folder structure as documented, and re-run the training script. Results will reflect genuine PlantVillage accuracy.

---

## 5. Run Tests

```powershell
# With venv active, from project root
.\.venv\Scripts\python.exe -m pytest -v
```

Expected: **13 passed** — covering health check, image preprocessing, quantum circuit execution, gradient backpropagation, prediction endpoints, sample endpoints, history CRUD, and metrics API.

---

## 6. Start the Application

### Option A — One command per terminal (recommended)

**Terminal 1 — Backend (FastAPI + Uvicorn):**
```powershell
cd "c:\Users\binny\Documents\mtech 2nd year project\qml project"
.\.venv\Scripts\activate
.\.venv\Scripts\python.exe -m uvicorn backend.main:app --host 127.0.0.1 --port 8000 --reload
```

**Terminal 2 — Frontend (Vite dev server):**
```powershell
cd "c:\Users\binny\Documents\mtech 2nd year project\qml project\frontend"
npm run dev
```

### Option B — Windows Batch Scripts

```
Double-click run_backend.bat    # Starts FastAPI on port 8000
Double-click run_frontend.bat   # Starts React on port 3000
```

**Access the application at:** [http://localhost:3000](http://localhost:3000)

**API documentation (Swagger UI):** [http://localhost:8000/docs](http://localhost:8000/docs)

---

## 7. Application Pages & Features

| Page | Description |
|------|-------------|
| **Home Dashboard** | Project abstract, verified model metrics, hybrid pipeline architecture diagram |
| **Crop Image Upload** | Drag-and-drop upload (JPEG/PNG/WebP, max 10 MB), 4 benchmark sample selector |
| **Disease Detection** | Full diagnosis results, Softmax probability chart, agronomic treatment advisory, 6-stage pipeline visualizer |
| **Quantum Circuit** | Interactive wire-by-wire PQC visualizer, ASCII diagram from `qml.draw()`, gate & qubit parameters |
| **Model Comparison** | Grouped bar charts, side-by-side confusion matrices, per-class precision/recall/F1 table |
| **Prediction History** | SQLite-backed audit log with search, filter, and delete |
| **About Project** | Research problem, mathematical formulation, limitations, and future scope |

---

## 8. Hybrid Quantum-Classical Architecture

```
 Image (224×224×3)
      │
      ▼
 MobileNetV2 Features (1280-dim)         ← Classical: CNN Feature Extractor
      │
      ▼
 Linear Bottleneck + π·tanh()            ← Hybrid Interface: Dimension Reduction
 → θ = (θ₀, θ₁, θ₂, θ₃) ∈ [−π, +π]
      │
      ▼
 PennyLane 4-Qubit PQC                   ← Quantum: Parameterized Variational Circuit
   RY(θᵢ)|0⟩  → Angle Embedding
   Rot(w)      → Variational Rotations
   CNOT ring   → Entanglement
   ⟨Zᵢ⟩        → Pauli-Z Measurement
      │
      ▼
 Linear Head + Softmax                   ← Classical: Classification
 → p(Healthy | Bacterial Spot | Early Blight | Late Blight)
```

### Quantum Circuit Details
| Parameter | Value |
|-----------|-------|
| Qubits | 4 |
| Variational Layers | 2 |
| Entanglement | Closed-ring CNOT |
| Observables | Pauli-Z on all wires |
| Trainable quantum weights | 24 (2 layers × 4 wires × 3 Euler angles) |
| Simulator Backend | `pennylane.default.qubit` (statevector) |

---

## 9. API Endpoints Reference

| Endpoint | Method | Description |
|----------|--------|-------------|
| `GET /api/health` | GET | Backend status, simulator, qubit count |
| `GET /api/model-info` | GET | Model architecture, circuit diagram, parameter count |
| `GET /api/metrics` | GET | Real evaluation: accuracy, F1, confusion matrices for both models |
| `POST /api/predict` | POST | Multipart image → full prediction response with all pipeline stages |
| `POST /api/predict-sample/{id}` | POST | 1-click sample prediction from benchmark specimen library |
| `GET /api/samples` | GET | List benchmark leaf samples with thumbnails |
| `GET /api/history` | GET | Prediction audit history from SQLite |
| `DELETE /api/history/{id}` | DELETE | Delete a specific prediction record |
| `DELETE /api/history` | DELETE | Clear all prediction history |

---

## 10. Research Results & Honest Reporting

The benchmark uses a **synthetic procedurally-generated dataset** (30 specimens/class) by default.

| Metric | Hybrid QNN | Classical Baseline |
|--------|-----------|-------------------|
| Accuracy | varies with epochs & samples | varies with epochs & samples |
| Training Dataset | Synthetic benchmark (or PlantVillage if downloaded) | Same |
| Inference Latency | ~22–35 ms (PennyLane CPU sim) | ~8–10 ms (classical MLP) |

> **Academic Integrity Notice:** This project does **not** claim quantum supremacy over classical methods. The 4-qubit PQC trained on only 2 epochs with 30 synthetic samples per class is expected to underperform the classical baseline. The scientific contribution is the **architectural integration**, **genuine quantum execution via PennyLane**, and the **end-to-end differentiable hybrid pipeline**. For meaningful comparative results, train both models on the full PlantVillage dataset for 15–25 epochs.

---

## 11. Dependencies

### Backend
| Package | Version | Purpose |
|---------|---------|---------|
| `fastapi` | 0.143+ | REST API framework |
| `uvicorn[standard]` | 0.54+ | ASGI server |
| `torch` | 2.14+ (CPU) | Neural network engine |
| `torchvision` | 0.29+ | Image transforms, MobileNetV2 |
| `pennylane` | 0.45+ | Quantum circuit simulation |
| `pennylane-lightning` | 0.45+ | Optimized quantum simulator |
| `pillow` | 12.x | Image loading and processing |
| `pydantic` | 2.14+ | API schema validation |
| `scipy` | 1.18+ | Scientific utilities |
| `pytest` | 9.x | Test framework |

### Frontend
| Package | Version | Purpose |
|---------|---------|---------|
| `react` | 18.x | UI framework |
| `typescript` | 5.x | Type safety |
| `vite` | 5.x | Build tool & dev server |
| `tailwindcss` | 3.x | Utility-first CSS |
| `recharts` | 2.x | Charts (bar, metrics) |
| `lucide-react` | 0.475+ | Icon library |

---

## 12. Limitations & Known Issues

- **Dataset size:** Synthetic benchmark samples are procedurally generated (not real leaf photographs). Results will improve significantly on the full PlantVillage dataset.
- **Quantum training convergence:** The 4-qubit PQC with 2 epochs is far from converged. Increase `epochs` to 15–25 and `samples_per_class` to 200+ for meaningful accuracy metrics.
- **Barren plateaus:** Deep PQCs can suffer from vanishing gradients. The current 2-layer ansatz mitigates this, but large-scale quantum circuits will require gradient-aware initialization strategies.
- **Inference latency:** PennyLane `default.qubit` statevector simulation is sequential and not batched. Real NISQ hardware execution would replace the simulator.
- **starlette TestClient deprecation:** The httpx-based test client shows a deprecation warning; this is a known upstream issue and does not affect functionality.

---

## 13. Future Directions

- Deploy variational circuit weights to IBM Quantum via Qiskit Runtime
- Explore Quantum Kernel Methods (QSVM with fidelity-based kernels)
- Extend to multi-crop pathology classification (rice blast, wheat rust)
- Implement data re-uploading PQC architectures for improved expressibility
- Integrate on-device edge inference for autonomous agricultural drones
