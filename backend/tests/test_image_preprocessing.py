import pytest
from io import BytesIO
from PIL import Image
from backend.ml.preprocessor import ImagePreprocessor

def test_valid_image_preprocessing():
    # Create dummy in-memory RGB image
    img = Image.new("RGB", (320, 240), color=(100, 150, 50))
    buffer = BytesIO()
    img.save(buffer, format="JPEG")
    raw_bytes = buffer.getvalue()

    tensor, meta = ImagePreprocessor.process_image_bytes(raw_bytes)

    assert tensor.shape == (1, 3, 224, 224)
    assert meta["original_size"] == [320, 240]
    assert meta["processed_size"] == [224, 224]
    assert meta["channels"] == 3

def test_rgba_to_rgb_conversion():
    # Create RGBA image
    img = Image.new("RGBA", (100, 100), color=(50, 100, 150, 200))
    buffer = BytesIO()
    img.save(buffer, format="PNG")
    raw_bytes = buffer.getvalue()

    tensor, meta = ImagePreprocessor.process_image_bytes(raw_bytes)
    assert tensor.shape == (1, 3, 224, 224)

def test_invalid_image_bytes_raises_error():
    with pytest.raises(ValueError, match="Unable to decode image"):
        ImagePreprocessor.process_image_bytes(b"not_an_image_corrupted_data")
