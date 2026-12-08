"""Export the NileFresh deck to a PDF, one high-quality page per slide.

Usage (from the project folder):   python presentation/tools/export_pdf.py
Needs: Python Playwright (+ its Chromium) and Pillow. Rebuild the HTML first (node presentation/build.js).
The 3D is rendered in software, so it is slow but runs on any laptop; one browser, one scene build.
"""
import sys, time, pathlib
from playwright.sync_api import sync_playwright
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[2]
HTML = ROOT / 'NileFresh_Scope_Presentation.html'
OUT = ROOT / 'NileFresh_Scope_Presentation.pdf'
FRAMES = ROOT / 'presentation' / 'export_frames'
W, H, SCALE = 1920, 1080, 1.25
N = 33

FRAMES.mkdir(exist_ok=True)
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    page = b.new_page(viewport={'width': W, 'height': H}, device_scale_factor=SCALE)
    todo = [i for i in range(1, N + 1) if not (FRAMES / f'slide_{i:02d}.png').exists()]   # resumable
    cur = None
    for i in todo:
        t0 = time.time()
        if cur is None:
            page.goto(HTML.as_uri() + f'#{i},still')
        else:
            for _ in range(i - cur):
                page.keyboard.press('ArrowRight')
        cur = i
        page.wait_for_timeout(1200)                                 # panel fit runs at ~750 ms
        page.wait_for_function('window.SCENE && window.SCENE.stillDone === true', timeout=600_000, polling=500)
        f = FRAMES / f'slide_{i:02d}.png'
        page.screenshot(path=str(f), timeout=300_000)
        print(f'slide {i}/{N}  {time.time() - t0:.0f}s', flush=True)
    b.close()

pages = [Image.open(FRAMES / f'slide_{i:02d}.png').convert('RGB').resize((2400, 1350), Image.LANCZOS) for i in range(1, N + 1)]
pages[0].save(OUT, save_all=True, append_images=pages[1:], resolution=150, quality=90)
print('wrote', OUT, f'{OUT.stat().st_size / 1e6:.1f} MB')
