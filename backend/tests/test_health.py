from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def test_health_check_endpoint():
    response = client.get("/api/health")
    assert response.status_code == 200
    data = response.json()
    assert data["status"] == "ok"
    assert "PennyLane default.qubit" in data["simulator"]
    assert data["num_qubits"] == 4
    assert data["qubit_wires"] == [0, 1, 2, 3]
