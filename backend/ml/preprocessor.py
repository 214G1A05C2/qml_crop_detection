from io import BytesIO
from typing import Tuple, Dict, Any
from PIL import Image
import torch
import torchvision.transforms as transforms
from backend.core.config import settings

class ImagePreprocessor:
    # Standard transformation pipeline
    transform_pipeline = transforms.Compose([
        transforms.Resize((settings.IMAGE_SIZE, settings.IMAGE_SIZE)),
        transforms.ToTensor(),
        transforms.Normalize(
            mean=[0.485, 0.456, 0.406],
            std=[0.229, 0.224, 0.225]
        )
    ])

    @classmethod
    def process_image_bytes(cls, image_bytes: bytes) -> Tuple[torch.Tensor, Dict[str, Any]]:
        """Validate and preprocess raw image bytes into PyTorch tensor for model input."""
        try:
            image = Image.open(BytesIO(image_bytes))
        except Exception as e:
            raise ValueError(f"Unable to decode image: {str(e)}")

        orig_w, orig_h = image.size
        # Convert to RGB if needed (handles RGBA, Grayscale, etc.)
        if image.mode != "RGB":
            image = image.convert("RGB")

        # Apply transformation: returns tensor of shape (3, 224, 224)
        tensor = cls.transform_pipeline(image)
        # Add batch dimension: shape (1, 3, 224, 224)
        batch_tensor = tensor.unsqueeze(0)

        meta = {
            "original_size": [orig_w, orig_h],
            "processed_size": [settings.IMAGE_SIZE, settings.IMAGE_SIZE],
            "normalization": "Standard ImageNet Normalization (μ=[0.485, 0.456, 0.406], σ=[0.229, 0.224, 0.225])",
            "channels": 3,
        }

        return batch_tensor, meta
