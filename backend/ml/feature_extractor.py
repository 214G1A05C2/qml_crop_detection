import math
import torch
import torch.nn as nn
from torchvision.models import mobilenet_v2, MobileNet_V2_Weights
from backend.core.config import settings

class ClassicalFeatureExtractor(nn.Module):
    """
    Classical feature extraction backbone:
    - Pretrained MobileNetV2 features
    - Adaptive Global Average Pooling -> 1280-dim feature vector
    - Bottleneck linear layer: 1280 -> NUM_QUBITS (4)
    - Tanh activation scaled by pi: bounds angles to [-pi, +pi]
    """
    def __init__(self, pretrained: bool = True, output_dim: int = settings.NUM_QUBITS):
        super().__init__()
        weights = MobileNet_V2_Weights.DEFAULT if pretrained else None
        backbone = mobilenet_v2(weights=weights)
        
        # Keep convolutional feature layers
        self.features = backbone.features
        self.pool = nn.AdaptiveAvgPool2d((1, 1))
        self.flatten = nn.Flatten()
        
        # Classical feature bottleneck
        self.feature_dim = 1280
        self.bottleneck = nn.Linear(self.feature_dim, output_dim)
        
    def forward_features(self, x: torch.Tensor) -> torch.Tensor:
        """Extract high-dimensional (1280-dim) visual features."""
        x = self.features(x)
        x = self.pool(x)
        x = self.flatten(x)
        return x

    def forward(self, x: torch.Tensor) -> tuple[torch.Tensor, torch.Tensor]:
        """
        Returns:
        - raw_features: (batch_size, 1280)
        - quantum_angles: (batch_size, 4) in [-pi, pi]
        """
        raw_features = self.forward_features(x)
        projected = self.bottleneck(raw_features)
        angles = math.pi * torch.tanh(projected)
        return raw_features, angles
