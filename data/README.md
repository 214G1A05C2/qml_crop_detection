# Crop Leaf Disease Dataset Documentation

This project utilizes the benchmark **PlantVillage** dataset, widely adopted in agricultural computer vision and machine learning literature.

## 1. Target Classes

For focused research on foliar solanaceous pathologies, the models are trained and benchmarked on 4 representative classes:
1. **Tomato Healthy**: Non-infected, healthy leaf foliage.
2. **Tomato Early Blight**: Concentric-ring lesions caused by *Alternaria solani*.
3. **Tomato Late Blight**: Fast-spreading water-soaked necrotic lesions caused by *Phytophthora infestans*.
4. **Tomato Bacterial Spot**: Small angular dark brown spots caused by *Xanthomonas campestris*.

## 2. Dataset Organization

To use the full external dataset, arrange the images into the following folder structure:

```
data/
  └── plantvillage/
      ├── train/
      │   ├── Tomato___healthy/
      │   ├── Tomato___Early_blight/
      │   ├── Tomato___Late_blight/
      │   └── Tomato___Bacterial_spot/
      ├── val/
      │   ├── Tomato___healthy/
      │   ├── Tomato___Early_blight/
      │   ├── Tomato___Late_blight/
      │   └── Tomato___Bacterial_spot/
      └── test/
          ├── Tomato___healthy/
          ├── Tomato___Early_blight/
          ├── Tomato___Late_blight/
          └── Tomato___Bacterial_spot/
```

## 3. Automated Synthetic Benchmark Generator

If the multi-gigabyte PlantVillage dataset is not downloaded, this repository includes an automated benchmark dataset generator in `backend/ml/dataset.py`. It procedurally constructs botanical leaf specimens across all 4 classes with realistic lesions and color distributions, allowing immediate local training, testing, and full-pipeline verification.

## 4. Downloading PlantVillage Dataset

- **Kaggle**: [PlantVillage Dataset on Kaggle](https://www.kaggle.com/datasets/emmarex/plantdisease)
- **GitHub**: [SpMohanty/PlantVillage-Dataset](https://github.com/spMohanty/PlantVillage-Dataset)
- **Torchvision Datasets**: The dataset can also be loaded via `torchvision.datasets.ImageFolder`.
