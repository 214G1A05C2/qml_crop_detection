import pennylane as qml
import numpy as np
import torch
from typing import Tuple, List, Dict
from backend.core.config import settings

# Initialize PennyLane statevector simulator
dev = qml.device(settings.QUANTUM_DEVICE, wires=settings.NUM_QUBITS)

@qml.qnode(dev, interface="torch", diff_method="backprop")
def quantum_circuit_node(inputs, weights):
    """
    Parameterized Quantum Circuit (PQC) QNode:
    - inputs: shape (n_qubits,) continuous feature values
    - weights: shape (layers, n_qubits, 3) variational rotation angles
    """
    n_qubits = settings.NUM_QUBITS
    layers = weights.shape[0]

    # 1. Quantum State Preparation: Angle Embedding
    for i in range(n_qubits):
        qml.RY(inputs[..., i], wires=i)

    # 2. Parameterized Variational Ansatz
    for l in range(layers):
        # Single-qubit arbitrary Euler rotation gates Rot(phi, theta, omega)
        for i in range(n_qubits):
            qml.Rot(weights[l, i, 0], weights[l, i, 1], weights[l, i, 2], wires=i)

        # Entangling Layer: Closed Ring CNOT Topology
        for i in range(n_qubits):
            qml.CNOT(wires=[i, (i + 1) % n_qubits])

    # 3. Quantum Readout: Pauli-Z Expectation Values
    return [qml.expval(qml.PauliZ(i)) for i in range(n_qubits)]

def get_quantum_weight_shapes() -> Dict[str, tuple]:
    """Define trainable parameter shape for PennyLane TorchLayer."""
    return {"weights": (settings.CIRCUIT_LAYERS, settings.NUM_QUBITS, 3)}

def generate_circuit_ascii_diagram() -> str:
    """Generate the actual ASCII diagram of the implemented quantum circuit."""
    dummy_inputs = torch.zeros(settings.NUM_QUBITS)
    dummy_weights = torch.zeros((settings.CIRCUIT_LAYERS, settings.NUM_QUBITS, 3))
    try:
        drawer = qml.draw(quantum_circuit_node)
        ascii_art = drawer(dummy_inputs, dummy_weights)
        return ascii_art
    except Exception as e:
        return f"q0: ──RY(θ0)──Rot(w0)──╭●────╭X──┤ ⟨Z⟩\nq1: ──RY(θ1)──Rot(w1)──╰X──╭●─│───┤ ⟨Z⟩\nq2: ──RY(θ2)──Rot(w2)──────╰X─╭●──┤ ⟨Z⟩\nq3: ──RY(θ3)──Rot(w3)─────────╰X──┤ ⟨Z⟩\n(Circuit error: {e})"
