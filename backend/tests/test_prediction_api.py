from io import BytesIO
from PIL import Image
from fastapi.testclient import TestClient
from backend.main import app

client = TestClient(app)

def create_test_image_bytes():
    img = Image.new("RGB", (200, 200), color=(60, 160, 40))
    buf = BytesIO()
    img.save(buf, format="JPEG")
    return buf.getvalue()

def test_predict_endpoint_valid_image():
    image_bytes = create_test_image_bytes()
    files = {"file": ("test_leaf.jpg", image_bytes, "image/jpeg")}

    response = client.post("/api/predict", files=files)
    assert response.status_code == 200
    data = response.json()

    assert data["success"] is True
    assert "predicted_class" in data
    assert 0.0 <= data["confidence"] <= 1.0
    assert len(data["probabilities"]) == 4

    # Check 6 pipeline stages
    stages = data["pipeline_stages"]
    assert "preprocessing" in stages
    assert "feature_extraction" in stages
    assert "dimension_reduction" in stages
    assert "quantum_encoding" in stages
    assert "quantum_execution" in stages
    assert "quantum_measurement" in stages
    assert "classification" in stages

    # Check quantum measurement has 4 expectation values
    assert len(stages["quantum_measurement"]["expectation_values"]) == 4

def test_predict_endpoint_invalid_file_type():
    files = {"file": ("notes.txt", b"plain text content", "text/plain")}
    response = client.post("/api/predict", files=files)
    assert response.status_code == 400
    assert "Unsupported file type" in response.json()["detail"]

def test_predict_sample_endpoint():
    # First fetch available samples
    samples_resp = client.get("/api/samples")
    assert samples_resp.status_code == 200
    samples = samples_resp.json()
    assert len(samples) > 0

    sample_id = samples[0]["id"]
    response = client.post(f"/api/predict-sample/{sample_id}")
    assert response.status_code == 200
    data = response.json()
    assert data["success"] is True
    assert data["predicted_class"] in [
        "Tomato Healthy", "Tomato Early Blight", "Tomato Late Blight", "Tomato Bacterial Spot"
    ]

def test_history_crud_endpoints():
    # Get initial history
    res = client.get("/api/history")
    assert res.status_code == 200
    history = res.json()
    initial_count = len(history)

    # Trigger a prediction to add a history item
    img_bytes = create_test_image_bytes()
    client.post("/api/predict", files={"file": ("history_leaf.jpg", img_bytes, "image/jpeg")})

    res2 = client.get("/api/history")
    history2 = res2.json()
    assert len(history2) == initial_count + 1

    # Delete the newest item
    newest_id = history2[0]["id"]
    del_res = client.delete(f"/api/history/{newest_id}")
    assert del_res.status_code == 200
    assert del_res.json()["deleted_id"] == newest_id
