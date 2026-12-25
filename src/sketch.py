"""The architect's pencil sketch of interior-0, for the slider in the sample studio website. Run: python src/sketch.py"""
import cv2, numpy as np
from PIL import Image
a = np.asarray(Image.open("src/sample/interior-0.webp").convert("RGB")); g = cv2.cvtColor(cv2.bilateralFilter(a, 9, 40, 9), cv2.COLOR_RGB2GRAY)
line = cv2.divide(g, 255 - cv2.GaussianBlur(255 - g, (0, 0), 7), scale=250).astype(float); tone = 226 + (g.astype(float) / 255) * 29
rng = np.random.default_rng(3); grain = cv2.GaussianBlur(rng.normal(0, 9, g.shape), (0, 0), .8); o = np.clip(np.clip((line - 60) * 1.35, 30, 255) * tone / 255 + grain, 0, 255)
Image.fromarray(np.dstack([o, o * .985, o * .955]).astype(np.uint8)).save("src/sample/interior-s.webp", quality=74, method=6)
