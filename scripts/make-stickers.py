#!/usr/bin/env python3
"""
Cuts public domain photographs out of their backgrounds for the collage plates on placement pages.
Sources are The Met's Open Access objects (CC0) and NASA imagery (public domain). No AI: the background
is the flat color around the object, removed by a flood fill from the edges, then the largest piece is
kept, the edge softened, and the result turned to black and white. The planets (NASA photographs on black
space) keep their color. Writes public/stickers/<name>.webp (transparent), public/stickers/CREDITS.md and the
sizes in src/data/stickers.json.

  python3 scripts/make-stickers.py                 (all; needs network, numpy and Pillow)
  python3 scripts/make-stickers.py planet-mars     (only the names given)
"""
import io, json, os, sys, urllib.request
from collections import deque

import numpy as np
from PIL import Image, ImageFilter, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'public', 'stickers')

# name: (source, id, tolerance, note). The backdrop is modeled as a smooth gradient fitted to the edge pixels; the fill
# spreads from the edges over pixels within `tolerance` of that gradient and with little color, so gray-to-white sweeps
# are removed while gold, bronze and marble objects stay.
SOURCES = {
    'moon': ('nasa', 'PIA00224', 34, 'The Moon, western near side (Galileo, NASA/JPL)'),
    'venus': ('met', 211504, 30, 'Venus Italica, after Canova'),
    'psyche': ('met', 188954, 42, 'Cupid and Psyche'),
    'wreath': ('met', 245996, 16, 'Gold wreath'),
    'key': ('met', 206349, 16, 'Key'),
    'stater': ('met', 247144, 16, 'Gold stater'),
    'tetradrachm': ('met', 247146, 16, 'Silver tetradrachm'),
    'casket': ('met', 193605, 16, 'Casket'),
    'nymph': ('met', 826291, 44, 'Nymph with a Shell'),
    'shell': ('met', 244131, 16, 'Shell'),
    'horse': ('met', 195356, 28, 'Pegasus', 'dark'),
    'peacock': ('met', 205629, 30, 'Peacock'),
    # The planets, whole disks photographed on black space, kept in color.
    'planet-sun': ('nasa', 'GSFC_20171208_Archive_e002069', 30, 'The Sun (Solar Dynamics Observatory)', 'space'),
    'planet-mercury': ('nasa', 'PIA16853', 30, 'Mercury in enhanced color (MESSENGER)', 'space'),
    'planet-venus': ('nasa', 'PIA23791', 30, 'Venus (Mariner 10)', 'space'),
    'planet-mars': ('nasa', 'PIA00407', 30, 'Mars (Viking)', 'space'),
    'planet-jupiter': ('nasa', 'PIA02873', 30, 'Jupiter (Cassini)', 'space'),
    'planet-saturn': ('nasa', 'PIA11141', 30, 'Saturn (Cassini)', 'space'),
    'planet-uranus': ('nasa', 'PIA18182', 30, 'Uranus (Voyager 2)', 'space'),
    'planet-neptune': ('nasa', 'PIA01492', 30, 'Neptune (Voyager 2)', 'space'),
    'planet-pluto': ('nasa', 'PIA20291', 30, 'Pluto (New Horizons)', 'space'),
}


def fetch(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'astronomads-sticker-builder'})
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read()


def source_image(kind, ident):
    if kind == 'met':
        meta = json.loads(fetch(f'https://collectionapi.metmuseum.org/public/collection/v1/objects/{ident}'))
        assert meta.get('isPublicDomain'), f'{ident} is not public domain'
        return Image.open(io.BytesIO(fetch(meta['primaryImage']))), f"The Met, {meta.get('title')} ({meta.get('objectDate') or 'n.d.'}), object {ident}, CC0", meta.get('objectURL')
    for size in ('large', 'orig', 'medium'):
        try:
            data = fetch(f'https://images-assets.nasa.gov/image/{ident}/{ident}~{size}.jpg')
            break
        except Exception:
            continue
    return Image.open(io.BytesIO(data)), f'NASA, {ident}, public domain', f'https://images.nasa.gov/details/{ident}'


def cut(im, tol, mode='light'):
    im = im.convert('RGB')
    im.thumbnail((900, 900), Image.LANCZOS)
    a = np.asarray(im).astype(np.float32)
    h, w, _ = a.shape
    gray = a.mean(axis=2)
    chroma = a.max(axis=2) - a.min(axis=2)
    # Fit a smooth surface (quadratic in x and y) to the outer ring of pixels: the lit backdrop.
    ring = np.zeros((h, w), bool)
    ring[:10], ring[-10:], ring[:, :10], ring[:, -10:] = True, True, True, True
    yy, xx = np.mgrid[0:h, 0:w]
    X, Y = xx / w, yy / h
    A = np.stack([np.ones_like(X), X, Y, X * X, Y * Y, X * Y], axis=-1)
    coef, *_ = np.linalg.lstsq(A[ring], gray[ring], rcond=None)
    pred = A @ coef
    if mode == 'dark':
        # A dark object on a light backdrop: backdrop is anything not clearly darker than the fitted surface.
        near = gray > pred - tol
        strict = near
    else:
        near = (np.abs(gray - pred) < tol) & (chroma < 28)
        strict = (np.abs(gray - pred) < tol * 0.6) & (chroma < 18)
    # Soft cast shadows on the backdrop: a little darker than it, colorless and smooth (almost no texture).
    def box(img, r):
        # Mean over a (2r+1) square window, from cumulative sums.
        p = np.pad(img, r + 1, mode='edge').cumsum(0).cumsum(1)
        k = 2 * r + 1
        return (p[k:, k:] - p[:-k, k:] - p[k:, :-k] + p[:-k, :-k])[: img.shape[0], : img.shape[1]] / (k * k)
    m1, m2 = box(gray, 3), box(gray * gray, 3)
    texture = np.sqrt(np.maximum(m2 - m1 * m1, 0))
    shadow = (gray < pred + 4) & (gray > pred - 140) & (gray > 30) & (chroma < 22) & (texture < 3.2)
    if mode != 'dark':
        near |= shadow
    seen = np.zeros((h, w), bool)
    q = deque()
    for y in range(h):
        for x in (0, w - 1):
            if near[y, x] and not seen[y, x]:
                seen[y, x] = True; q.append((y, x))
    for x in range(w):
        for y in (0, h - 1):
            if near[y, x] and not seen[y, x]:
                seen[y, x] = True; q.append((y, x))
    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < h and 0 <= nx < w and not seen[ny, nx] and near[ny, nx]:
                seen[ny, nx] = True
                q.append((ny, nx))
    # Backdrop showing through closed gaps (between a horse's legs, inside a key's bow): large enclosed
    # patches of backdrop-colored pixels are removed too.
    holes = strict & ~seen
    hl = np.zeros((h, w), np.int32)
    cur = 0
    for sy, sx in zip(*np.nonzero(holes)):
        if hl[sy, sx]:
            continue
        cur += 1
        pts = []
        q = deque([(sy, sx)])
        hl[sy, sx] = cur
        while q:
            y, x = q.popleft()
            pts.append((y, x))
            for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= ny < h and 0 <= nx < w and holes[ny, nx] and not hl[ny, nx]:
                    hl[ny, nx] = cur
                    q.append((ny, nx))
        if len(pts) > h * w * 0.002:
            ys, xs = zip(*pts)
            seen[list(ys), list(xs)] = True
    mask = ~seen
    # Keep the largest connected piece (drops specks, rulers and labels).
    lab = np.zeros((h, w), np.int32)
    best, best_n, cur = 0, 0, 0
    for sy, sx in zip(*np.nonzero(mask)):
        if lab[sy, sx]:
            continue
        cur += 1
        n = 0
        q = deque([(sy, sx)])
        lab[sy, sx] = cur
        while q:
            y, x = q.popleft()
            n += 1
            for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not lab[ny, nx]:
                    lab[ny, nx] = cur
                    q.append((ny, nx))
        if n > best_n:
            best, best_n = cur, n
    keep = lab == best
    alpha = Image.fromarray((keep * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.8))
    if mode == 'space':
        out = im.convert('RGBA')
        out.putalpha(alpha)
    else:
        gray = ImageOps.autocontrast(im.convert('L'), cutoff=0.5)
        out = Image.merge('LA', (gray, alpha))
    box = alpha.getbbox()
    out = out.crop((max(0, box[0] - 4), max(0, box[1] - 4), min(w, box[2] + 4), min(h, box[3] + 4)))
    out.thumbnail((560, 560), Image.LANCZOS)
    return out


def main():
    os.makedirs(OUT, exist_ok=True)
    only = set(sys.argv[1:])
    sizes_path = os.path.join(ROOT, 'src', 'data', 'stickers.json')
    credits_path = os.path.join(OUT, 'CREDITS.md')
    # A run for a few names keeps everything else as it was.
    sizes = json.load(open(sizes_path)) if only and os.path.exists(sizes_path) else {}
    rows = {}
    if only and os.path.exists(credits_path):
        for line in open(credits_path):
            if line.startswith('| ') and '.webp' in line:
                rows[line.split('|')[1].strip()] = line.rstrip('\n')
    head = ['# Collage stickers', '', 'Cut out of public domain images by `scripts/make-stickers.py` (flood fill from the edges, no AI). Objects are turned to black and white; the planets keep their color.', '', '| File | Source | Link |', '|---|---|---|']
    for name, spec in SOURCES.items():
        kind, ident, tol, note = spec[:4]
        mode = spec[4] if len(spec) > 4 else 'light'
        if only and name not in only:
            continue
        im, credit, link = source_image(kind, ident)
        st = cut(im, tol, mode).convert('RGBA')
        st.save(os.path.join(OUT, f'{name}.webp'), 'WEBP', quality=72, method=6)
        sizes[name] = [st.width, st.height]
        rows[f'{name}.webp'] = f'| {name}.webp | {credit} | {link} |'
        print(name, 'ok')
    order = [f'{n}.webp' for n in SOURCES]
    open(credits_path, 'w').write('\n'.join(head + [rows[k] for k in order if k in rows]) + '\n')
    # Sizes for the page layout (src/data/stickers.json).
    json.dump({k: sizes[k] for k in SOURCES if k in sizes}, open(sizes_path, 'w'), indent=1)


if __name__ == '__main__':
    main()
