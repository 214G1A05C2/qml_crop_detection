import sys
print(f"Python interpreter: {sys.executable}")

try:
    import torch
    print(f"PyTorch version: {torch.__version__}")
except Exception as e:
    print(f"PyTorch error: {e}")

try:
    import torchvision
    print(f"Torchvision version: {torchvision.__version__}")
except Exception as e:
    print(f"Torchvision error: {e}")

try:
    import pennylane as qml
    print(f"PennyLane version: {qml.__version__}")
    dev = qml.device("default.qubit", wires=4)
    print(f"PennyLane default.qubit created successfully: {dev}")
except Exception as e:
    print(f"PennyLane error: {e}")

try:
    import fastapi
    print(f"FastAPI version: {fastapi.__version__}")
except Exception as e:
    print(f"FastAPI error: {e}")
