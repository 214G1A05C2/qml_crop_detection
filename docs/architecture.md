# System Architecture & Technical Specification

## Hybrid Quantum-Classical Machine Learning for Crop Disease Detection

### 1. Architectural Philosophy
In classical computer vision, Convolutional Neural Networks (CNNs) excel at extracting hierarchical spatial representations from raw pixel data. However, classifying complex botanical disease symptoms often involves non-linear inter-feature dependencies. Emerging Quantum Machine Learning (QML) algorithms investigate whether Parameterized Quantum Circuits (PQCs) can transform high-dimensional feature vectors into exponential Hilbert spaces, providing alternative inductive biases for classification.

This project implements an end-to-end differentiable **Hybrid Quantum Neural Network (HQNN)**, partitioned into:
1. **Classical Feature Extraction**: PyTorch MobileNetV2 backbone.
2. **Feature Bottleneck**: Dimension projection with hyperbolic tangent scaling to $[-\pi, +\pi]$.
3. **Quantum Variational Layer**: PennyLane Parameterized Quantum Circuit with angle embedding and closed-ring CNOT entanglement.
4. **Quantum Measurement**: Pauli-Z expectation value vector $\langle Z_i \rangle \in [-1, 1]^4$.
5. **Classical Classification Head**: Dense projection with Softmax normalization to disease class probabilities.

---

### 2. Quantum Circuit Mathematical Model

```
       Angle Embedding      Variational Layer 1          Variational Layer 2       Measurement
|0⟩ ─── RY(θ0) ───────────── Rot(w0,1) ──╭●────╭X─────── Rot(w0,2) ──╭●────╭X─────┤ ⟨Z0⟩
                                         │     │                     │     │
|0⟩ ─── RY(θ1) ───────────── Rot(w1,1) ──╰X─╭●─│──────── Rot(w1,2) ──╰X─╭●─│──────┤ ⟨Z1⟩
                                            │  │                        │  │
|0⟩ ─── RY(θ2) ───────────── Rot(w2,1) ─────╰X─╭●─────── Rot(w2,2) ─────╰X─╭●─────┤ ⟨Z2⟩
                                               │                           │
|0⟩ ─── RY(θ3) ───────────── Rot(w3,1) ────────╰X─────── Rot(w3,2) ────────╰X─────┤ ⟨Z3⟩
```

#### A. State Preparation (Angle Embedding)
Given normalized continuous features $\mathbf{\theta} = (\theta_0, \theta_1, \theta_2, \theta_3) \in [-\pi, \pi]^4$, the initial ground state $|0^{\otimes 4}\rangle$ is transformed via single-qubit Pauli-Y rotation gates:
$$|\psi(\mathbf{\theta})\rangle = \bigotimes_{i=0}^{3} RY(\theta_i)|0\rangle$$

Where:
$$RY(\theta) = \exp\left(-i \frac{\theta}{2} Y\right) = \begin{pmatrix} \cos(\theta/2) & -\sin(\theta/2) \\ \sin(\theta/2) & \cos(\theta/2) \end{pmatrix}$$

#### B. Variational Layers & Entanglement
For each layer $l \in \{1, 2\}$, parameterized arbitrary Euler rotations are applied:
$$\text{Rot}(\phi, \theta, \omega) = RZ(\omega)RY(\theta)RZ(\phi)$$

Interleaved with Controlled-NOT (CNOT) entangling operations in a ring topology:
$$\text{CNOT}_{0 \to 1}, \;\; \text{CNOT}_{1 \to 2}, \;\; \text{CNOT}_{2 \to 3}, \;\; \text{CNOT}_{3 \to 0}$$

#### C. Quantum Measurement
The expectation values of the Pauli-Z operator on each wire are measured:
$$z_i = \langle \Psi(\mathbf{\theta}, \mathbf{w}) | \hat{Z}_i | \Psi(\mathbf{\theta}, \mathbf{w}) \rangle \in [-1.0, +1.0]$$

---

### 3. API Specification

| Endpoint | Method | Input | Output | Description |
|---|---|---|---|---|
| `/api/health` | GET | None | `HealthResponse` | Status, simulator backend, qubit count |
| `/api/model-info` | GET | None | `ModelInfoResponse` | Qubit count, layers, params, ASCII circuit diagram |
| `/api/metrics` | GET | None | `ComparisonMetricsResponse` | Real evaluation scores & confusion matrices |
| `/api/predict` | POST | Multipart file (`image/*`) | `PredictionResponse` | Full diagnosis, probabilities, 6-stage pipeline data |
| `/api/predict-sample/{id}` | POST | Path param `id` | `PredictionResponse` | 1-click test on benchmark leaf specimens |
| `/api/history` | GET | Query `limit` | `List[PredictionHistoryItem]` | Persistent prediction audit log from SQLite |
| `/api/history/{id}` | DELETE | Path param `id` | Status JSON | Delete historical diagnosis item |
| `/api/history` | DELETE | None | Status JSON | Clear all prediction history |
| `/api/samples` | GET | None | `List[SampleImageModel]` | Retrieve benchmark leaf samples with metadata |
