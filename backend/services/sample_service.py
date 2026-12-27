import os
import base64
from io import BytesIO
from pathlib import Path
from typing import List
from PIL import Image, ImageDraw, ImageFilter
from backend.core.config import SAMPLES_DIR, settings
from backend.api.schemas import SampleImageModel

SAMPLE_DEFINITIONS = [
    {
        "id": "sample_tomato_healthy_01",
        "filename": "tomato_healthy_specimen.jpg",
        "class_name": "Tomato Healthy",
        "display_label": "Healthy Foliage Specimen",
        "description": "Vigorous green leaf tissue with intact cell turgor, distinct venation, and absence of necrotic spotting or chlorosis.",
        "color_base": (45, 140, 40),
        "disease_type": "healthy"
    },
    {
        "id": "sample_tomato_bacterial_spot_01",
        "filename": "tomato_bacterial_spot_specimen.jpg",
        "class_name": "Tomato Bacterial Spot",
        "display_label": "Bacterial Spot (Xanthomonas)",
        "description": "Small angular dark brown lesions surrounded by prominent yellow chlorotic halos, characteristic of Xanthomonas campestris.",
        "color_base": (55, 125, 45),
        "disease_type": "bacterial_spot"
    },
    {
        "id": "sample_tomato_early_blight_01",
        "filename": "tomato_early_blight_specimen.jpg",
        "class_name": "Tomato Early Blight",
        "display_label": "Early Blight (Alternaria solani)",
        "description": "Diagnostic target-board concentric necrotic rings on older foliage with pronounced yellow margins caused by Alternaria solani.",
        "color_base": (60, 130, 40),
        "disease_type": "early_blight"
    },
    {
        "id": "sample_tomato_late_blight_01",
        "filename": "tomato_late_blight_specimen.jpg",
        "class_name": "Tomato Late Blight",
        "display_label": "Late Blight (Phytophthora)",
        "description": "Rapidly expanding water-soaked dark olive to black lesions with pale green margins, characteristic of destructive Phytophthora infestans.",
        "color_base": (50, 115, 40),
        "disease_type": "late_blight"
    }
]

def generate_specimen_leaf_image(disease_type: str, color_base: tuple) -> Image.Image:
    """Procedurally render a realistic crop leaf specimen for testing."""
    width, height = 300, 300
    # Background
    img = Image.new("RGB", (width, height), (245, 245, 240))
    draw = ImageDraw.Draw(img)

    # Leaf blade contour (oval / lanceolate shape)
    leaf_bbox = [40, 20, 260, 280]
    draw.ellipse(leaf_bbox, fill=color_base, outline=(30, 90, 25), width=2)

    # Central midrib vein
    draw.line([(150, 30), (150, 275)], fill=(75, 165, 60), width=4)

    # Lateral secondary veins
    for y in range(60, 260, 35):
        draw.line([(150, y), (70, y - 15)], fill=(65, 155, 55), width=2)
        draw.line([(150, y), (230, y - 15)], fill=(65, 155, 55), width=2)

    # Pathology symptoms
    if disease_type == "bacterial_spot":
        # Small dark brown punctate lesions with yellow halo
        spots = [(105, 90), (120, 150), (180, 110), (195, 175), (140, 210), (170, 230), (95, 180)]
        for sx, sy in spots:
            # Halo
            draw.ellipse([sx - 12, sy - 12, sx + 12, sy + 12], fill=(195, 200, 45))
            # Dark necrotic center
            draw.ellipse([sx - 6, sy - 6, sx + 6, sy + 6], fill=(50, 30, 20))

    elif disease_type == "early_blight":
        # Concentric ring target lesions
        lesions = [(110, 120, 28), (185, 160, 32), (135, 215, 22)]
        for lx, ly, radius in lesions:
            # Chlorotic border
            draw.ellipse([lx - radius - 8, ly - radius - 8, lx + radius + 8, ly + radius + 8], fill=(210, 195, 50))
            # Outer dark ring
            draw.ellipse([lx - radius, ly - radius, lx + radius, ly + radius], fill=(70, 45, 25))
            # Mid ring
            draw.ellipse([lx - radius + 7, ly - radius + 7, lx + radius - 7, ly + radius - 7], fill=(105, 75, 45))
            # Inner necrotic core
            draw.ellipse([lx - radius + 14, ly - radius + 14, lx + radius - 14, ly + radius - 14], fill=(45, 25, 15))

    elif disease_type == "late_blight":
        # Large water-soaked irregular dark necrotic patches
        draw.ellipse([80, 70, 165, 150], fill=(40, 45, 35))
        draw.ellipse([160, 140, 235, 230], fill=(35, 40, 30))
        draw.ellipse([90, 180, 160, 250], fill=(55, 60, 45))
        # Pale chlorotic margins
        draw.arc([75, 65, 170, 155], start=0, end=360, fill=(160, 180, 100), width=3)
        draw.arc([155, 135, 240, 235], start=0, end=360, fill=(160, 180, 100), width=3)

    # Slight Gaussian smoothing for natural botanical look
    img = img.filter(ImageFilter.GaussianBlur(radius=0.7))
    return img

class SampleService:
    @staticmethod
    def initialize_and_get_samples() -> List[SampleImageModel]:
        samples_list = []
        for defn in SAMPLE_DEFINITIONS:
            file_path = SAMPLES_DIR / defn["filename"]
            
            # Generate image if not exists
            if not file_path.exists():
                img = generate_specimen_leaf_image(defn["disease_type"], defn["color_base"])
                img.save(file_path, "JPEG", quality=92)
            else:
                img = Image.open(file_path)

            # Generate base64 thumbnail
            buffered = BytesIO()
            img.resize((140, 140)).save(buffered, format="JPEG", quality=80)
            img_b64 = base64.b64encode(buffered.getvalue()).decode("utf-8")
            thumbnail_url = f"data:image/jpeg;base64,{img_b64}"

            samples_list.append(SampleImageModel(
                id=defn["id"],
                filename=defn["filename"],
                class_name=defn["class_name"],
                display_label=defn["display_label"],
                thumbnail_data_url=thumbnail_url,
                description=defn["description"]
            ))

        return samples_list

    @staticmethod
    def get_sample_path(sample_id: str) -> Path:
        for defn in SAMPLE_DEFINITIONS:
            if defn["id"] == sample_id:
                return SAMPLES_DIR / defn["filename"]
        raise FileNotFoundError(f"Sample with ID {sample_id} not found.")
