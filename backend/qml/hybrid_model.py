import torch
import torch.nn as nn
import pennylane as qml
from backend.core.config import settings
from backend.ml.feature_extractor import ClassicalFeatureExtractor
from backend.qml.circuit import quantum_circuit_node, get_quantum_weight_shapes

class HybridCropQNN(nn.Module):
    """
    Genuine Hybrid Quantum-Classical Neural Network:
    Image (224x224x3)
      -> MobileNetV2 features (1280)
      -> Bottleneck + Tanh*pi (4 angles in [-pi, pi])
      -> PennyLane Parameterized Quantum Circuit (PQC on 4 qubits)
      -> Pauli-Z expectation values <Z_i> in [-1, 1] (4)
      -> Linear classification layer (4 -> NUM_CLASSES)
    """
    def __init__(self, pretrained: bool = True):
        super().__init__()
        self.feature_extractor = ClassicalFeatureExtractor(pretrained=pretrained, output_dim=settings.NUM_QUBITS)
        
        # PennyLane QNode encapsulated as PyTorch differentiable layer
        weight_shapes = get_quantum_weight_shapes()
        self.quantum_layer = qml.qnn.TorchLayer(quantum_circuit_node, weight_shapes)
        
        # Classical classification head
        self.classifier = nn.Linear(settings.NUM_QUBITS, len(settings.CLASSES))

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        """Standard PyTorch forward pass for training and batched inference."""
        _, angles = self.feature_extractor(x)
        # Quantum execution: (batch_size, 4) -> (batch_size, 4)
        q_out = self.quantum_layer(angles)
        # Classification logits: (batch_size, 4)
        logits = self.classifier(q_out)
        return logits

    def inspect_forward(self, x: torch.Tensor) -> dict:
        """
        Step-by-step diagnostic forward pass returning intermediate tensors
        for the real-time pipeline visualizer.
        """
        raw_features, angles = self.feature_extractor(x)
        q_out = self.quantum_layer(angles)
        logits = self.classifier(q_out)
        probs = torch.softmax(logits, dim=-1)

        return {
            "raw_features": raw_features[0].detach().cpu().numpy(),
            "quantum_angles": angles[0].detach().cpu().numpy(),
            "expectation_values": q_out[0].detach().cpu().numpy(),
            "logits": logits[0].detach().cpu().numpy(),
            "probabilities": probs[0].detach().cpu().numpy(),
        }

class ClassicalBaselineModel(nn.Module):
    """
    Classical Baseline Model for rigorous academic benchmarking:
    Matches the CNN backbone, but uses classical dense layers instead of the PQC.
    """
    def __init__(self, pretrained: bool = True):
        super().__init__()
        self.feature_extractor = ClassicalFeatureExtractor(pretrained=pretrained, output_dim=settings.NUM_QUBITS)
        # Equivalent-capacity classical head
        self.classifier = nn.Sequential(
            nn.Linear(1280, 64),
            nn.ReLU(),
            nn.Dropout(0.2),
            nn.Linear(64, len(settings.CLASSES))
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        raw_features = self.feature_extractor.forward_features(x)
        logits = self.classifier(raw_features)
        return logits
