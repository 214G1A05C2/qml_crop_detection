from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_model_info_endpoint():
    response = client.get("/api/model-info")
    assert response.status_code == 200
    data = response.json()

    assert data["qubits"] == 4
    assert data["circuit_layers"] == 2
    assert data["trainable_quantum_params"] == 24
    assert len(data["classes"]) == 4
    assert ("0:" in data["circuit_diagram_ascii"] or "q0" in data["circuit_diagram_ascii"])
    assert "RY" in data["circuit_diagram_ascii"]

def test_comparison_metrics_endpoint():
    response = client.get("/api/metrics")
    assert response.status_code == 200
    data = response.json()

    assert "hybrid_model" in data
    assert "classical_baseline" in data

    hybrid = data["hybrid_model"]
    baseline = data["classical_baseline"]

    # Verify metrics fields and ranges
    assert 0.0 <= hybrid["accuracy"] <= 1.0
    assert 0.0 <= baseline["accuracy"] <= 1.0
    assert 0.0 <= hybrid["macro_f1"] <= 1.0
    assert 0.0 <= baseline["macro_f1"] <= 1.0

    # Verify confusion matrix shapes (4x4)
    assert len(hybrid["confusion_matrix"]["matrix"]) == 4
    assert len(baseline["confusion_matrix"]["matrix"]) == 4

    # Verify per-class metrics
    assert len(hybrid["per_class"]) == 4
    assert len(baseline["per_class"]) == 4
