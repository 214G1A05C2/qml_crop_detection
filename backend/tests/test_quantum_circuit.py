import torch
import numpy as np
from backend.core.config import settings
from backend.qml.circuit import quantum_circuit_node, generate_circuit_ascii_diagram, get_quantum_weight_shapes

def test_quantum_circuit_execution():
    """Verify that the PennyLane PQC executes and returns valid Pauli-Z expectation values."""
    inputs = torch.tensor([0.5, -1.2, 0.8, -0.3], dtype=torch.float32)
    weights = torch.randn((settings.CIRCUIT_LAYERS, settings.NUM_QUBITS, 3), dtype=torch.float32)

    exp_vals = quantum_circuit_node(inputs, weights)

    # Output should have 4 expectation values (1 per qubit)
    assert len(exp_vals) == settings.NUM_QUBITS

    # Each Pauli-Z expectation value must be bounded in [-1.0, 1.0]
    for val in exp_vals:
        v = float(val.item() if hasattr(val, "item") else val)
        assert -1.0 <= v <= 1.0, f"Expectation value {v} out of bounds [-1, 1]"

def test_quantum_circuit_backpropagation():
    """Verify that gradients flow back through the PennyLane circuit node to weights."""
    inputs = torch.tensor([0.5, -1.2, 0.8, -0.3], dtype=torch.float32, requires_grad=False)
    weights = torch.randn((settings.CIRCUIT_LAYERS, settings.NUM_QUBITS, 3), dtype=torch.float32, requires_grad=True)

    exp_vals = quantum_circuit_node(inputs, weights)
    # Stack and calculate scalar loss
    loss = torch.stack(exp_vals).sum()
    loss.backward()

    assert weights.grad is not None
    assert weights.grad.shape == weights.shape
    assert not torch.isnan(weights.grad).any()

def test_ascii_diagram_generation():
    """Verify that the circuit drawer returns a valid string with quantum wire representations."""
    diagram = generate_circuit_ascii_diagram()
    assert isinstance(diagram, str)
    assert ("0:" in diagram or "q0" in diagram)
    assert "RY" in diagram
