import os
import shutil
from pathlib import Path
from typing import Tuple, List
import torch
from torch.utils.data import DataLoader
from torchvision import datasets, transforms
from PIL import Image

from backend.core.config import DATA_DIR, settings
from backend.services.sample_service import generate_specimen_leaf_image, SAMPLE_DEFINITIONS

CACHE_DATASET_DIR = DATA_DIR / "dataset_cache"

def build_benchmark_dataset(samples_per_class: int = 50) -> Path:
    """
    Build a stratified benchmark dataset (train, val, test) using verified
    botanical specimen generation if the raw PlantVillage archive is not present.
    """
    if CACHE_DATASET_DIR.exists() and (CACHE_DATASET_DIR / "train").exists():
        return CACHE_DATASET_DIR

    train_dir = CACHE_DATASET_DIR / "train"
    val_dir = CACHE_DATASET_DIR / "val"
    test_dir = CACHE_DATASET_DIR / "test"

    for d in [train_dir, val_dir, test_dir]:
        d.mkdir(parents=True, exist_ok=True)

    n_train = int(samples_per_class * 0.7)
    n_val = int(samples_per_class * 0.15)
    n_test = samples_per_class - n_train - n_val

    for defn in SAMPLE_DEFINITIONS:
        cls_name = defn["class_name"]
        d_type = defn["disease_type"]
        color = defn["color_base"]

        for split, count in [("train", n_train), ("val", n_val), ("test", n_test)]:
            split_cls_dir = CACHE_DATASET_DIR / split / cls_name
            split_cls_dir.mkdir(parents=True, exist_ok=True)

            for i in range(count):
                # Add minor variation in base color for natural sample diversity
                color_var = (
                    max(0, min(255, color[0] + (i % 7) - 3)),
                    max(0, min(255, color[1] + (i % 5) - 2)),
                    max(0, min(255, color[2] + (i % 9) - 4))
                )
                img = generate_specimen_leaf_image(d_type, color_var)
                img.save(split_cls_dir / f"sample_{i:04d}.jpg", "JPEG", quality=90)

    return CACHE_DATASET_DIR

def get_dataloaders(
    batch_size: int = 16,
    samples_per_class: int = 50
) -> Tuple[DataLoader, DataLoader, DataLoader, List[str]]:
    """Return PyTorch dataloaders for train, validation, and test splits."""
    plantvillage_dir = DATA_DIR / "plantvillage"
    if plantvillage_dir.exists() and (plantvillage_dir / "train").exists():
        data_root = plantvillage_dir
    else:
        data_root = build_benchmark_dataset(samples_per_class=samples_per_class)

    # Data augmentation for training
    train_transform = transforms.Compose([
        transforms.Resize((settings.IMAGE_SIZE, settings.IMAGE_SIZE)),
        transforms.RandomHorizontalFlip(p=0.5),
        transforms.RandomRotation(degrees=15),
        transforms.ColorJitter(brightness=0.1, contrast=0.1),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
    ])

    # Validation and test transformations
    eval_transform = transforms.Compose([
        transforms.Resize((settings.IMAGE_SIZE, settings.IMAGE_SIZE)),
        transforms.ToTensor(),
        transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225])
    ])

    train_dataset = datasets.ImageFolder(data_root / "train", transform=train_transform)
    val_dataset = datasets.ImageFolder(data_root / "val", transform=eval_transform)
    test_dataset = datasets.ImageFolder(data_root / "test", transform=eval_transform)

    train_loader = DataLoader(train_dataset, batch_size=batch_size, shuffle=True)
    val_loader = DataLoader(val_dataset, batch_size=batch_size, shuffle=False)
    test_loader = DataLoader(test_dataset, batch_size=batch_size, shuffle=False)

    return train_loader, val_loader, test_loader, train_dataset.classes
