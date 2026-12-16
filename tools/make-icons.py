from PIL import Image, ImageDraw

GREEN = (1, 135, 95, 255)
GREEN2 = (15, 157, 110, 255)


def rounded(size, radius, fill, bg=None):
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if bg:
        d.rectangle([0, 0, size, size], fill=bg)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=radius, fill=fill)
    return img


def mark(size, scale=1.0, pad_ratio=0.0):
    """Green squircle with a 2x2 white grid mark (the Apps tab glyph)."""
    img = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    r = int(size * 0.22)
    d.rounded_rectangle([0, 0, size - 1, size - 1], radius=r, fill=GREEN)
    # soft vertical gradient overlay
    grad = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    gd = ImageDraw.Draw(grad)
    for y in range(size):
        a = int(26 * (1 - y / size))
        gd.line([(0, y), (size, y)], fill=(255, 255, 255, a))
    img = Image.alpha_composite(img, grad)
    d = ImageDraw.Draw(img)

    inner = size * (1 - 2 * pad_ratio) * scale
    off = (size - inner) / 2
    cell = inner * 0.40
    gap = inner * 0.20
    rad = cell * 0.30
    for cx in (0, 1):
        for cy in (0, 1):
            x = off + cx * (cell + gap)
            y = off + cy * (cell + gap)
            d.rounded_rectangle([x, y, x + cell, y + cell], radius=rad, fill=(255, 255, 255, 255))
    return img


mark(192).save('public/icons/icon-192.png')
mark(512).save('public/icons/icon-512.png')
# maskable: safe zone is the inner 80%, so draw the mark smaller on a full green square
m = Image.new('RGBA', (512, 512), GREEN)
inner = mark(512, scale=0.66)
m.alpha_composite(inner)
m.save('public/icons/icon-maskable-512.png')
mark(180).save('public/icons/apple-touch-icon.png')
print('icons written')
