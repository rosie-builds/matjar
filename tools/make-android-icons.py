from PIL import Image, ImageDraw
import os

GREEN = (1, 135, 95, 255)
RES = 'android/app/src/main/res'
DENS = {'mdpi': 1, 'hdpi': 1.5, 'xhdpi': 2, 'xxhdpi': 3, 'xxxhdpi': 4}


def grid(d, size, scale, color=(255, 255, 255, 255)):
    inner = size * scale
    off = (size - inner) / 2
    cell = inner * 0.40
    gap = inner * 0.20
    rad = cell * 0.30
    for cx in (0, 1):
        for cy in (0, 1):
            x = off + cx * (cell + gap)
            y = off + cy * (cell + gap)
            d.rounded_rectangle([x, y, x + cell, y + cell], radius=rad, fill=color)


def legacy(size, round_shape=False):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if round_shape:
        d.ellipse([0, 0, size - 1, size - 1], fill=GREEN)
    else:
        d.rounded_rectangle([0, 0, size - 1, size - 1], radius=int(size * 0.22), fill=GREEN)
    grid(d, size, 0.52)
    return img


def foreground(size):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    grid(d, size, 0.40)
    return img


for name, mult in DENS.items():
    folder = os.path.join(RES, 'mipmap-' + name)
    os.makedirs(folder, exist_ok=True)
    base = int(48 * mult)
    legacy(base).save(os.path.join(folder, 'ic_launcher.png'))
    legacy(base, round_shape=True).save(os.path.join(folder, 'ic_launcher_round.png'))
    foreground(int(108 * mult)).save(os.path.join(folder, 'ic_launcher_foreground.png'))
print('android icons written')
