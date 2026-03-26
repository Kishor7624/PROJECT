from fastapi import FastAPI, File, UploadFile
from transformers import BlipProcessor, BlipForConditionalGeneration
from PIL import Image
import torch
import io

app = FastAPI()

# Load BLIP model
processor = BlipProcessor.from_pretrained("Salesforce/blip-image-captioning-large")
model = BlipForConditionalGeneration.from_pretrained("Salesforce/blip-image-captioning-large")

def generate_caption(image: Image.Image):
    try:
        print("Processing image...")  # Debug log
        inputs = processor(images=image, return_tensors="pt")
        with torch.no_grad():
            output = model.generate(**inputs)
        caption = processor.decode(output[0], skip_special_tokens=True)
        print("Caption generated:", caption)  # Debug log
        return caption
    except Exception as e:
        print("Error:", e)
        return "Error generating caption"

@app.post("/caption")
async def caption_image(file: UploadFile = File(...)):
    try:
        image = Image.open(io.BytesIO(await file.read())).convert("RGB")
        caption = generate_caption(image)
        return {"caption": caption}
    except Exception as e:
        return {"error": str(e)}
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Allow only React frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

