#!/usr/bin/env python3
"""Generate synthetic PNG test inputs, not real handwriting or student photos.

Usage: python generate.py BANK.json OUTPUT_DIR --font /path/to/ComicNeue-Regular.otf
Requires Pillow. Use a fresh private output directory; do not publish manifest.json
or include its contents in model prompts. No network, camera, or model calls.
"""
import argparse
import hashlib
import json
import random
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

# (zero-based line, exact token, character offset to mask)
MASKS = {
    'FY1-17': (2, '/m', 1),
    'FY2-17': (2, 'v²', 1),
    'MA3C-17': (1, '3x²', 0),
    'MA4-17': (0, '−1', 0),
    'MA5-17': (1, '−2', 0),
}
COURSES = {'Fy1', 'Fy2', 'Ma3c', 'Ma4', 'Ma5'}


def generate(bank, out, font_path, symbols_path):
    if bank.get('schema') != 'jafla-teacher-testbank-v1':
        raise ValueError('Unexpected bank schema')
    cases = [c for c in bank['cases'] if c['input']['type'] == 'synthetic-image-spec']
    expected = {f'{c.upper()}-{n}' for c in COURSES for n in (15, 16, 17)}
    if len(cases) != 15 or {c['id'] for c in cases} != expected:
        raise ValueError('Expected exactly the 15 registered image cases')
    if any(c['category'] != {15:'foto-korrekt',16:'foto-fel',17:'foto-oläsligt'}[int(c['id'][-2:])] for c in cases):
        raise ValueError('Unexpected category')
    # Preflight before writing anything. A changed bank must not silently mask the wrong glyph.
    plans = []
    for c in cases:
        lines = c['input']['renderText'].split('; ')
        mask = None
        if c['id'] in MASKS:
            row, token, offset = MASKS[c['id']]
            if row >= len(lines) or lines[row].count(token) != 1:
                raise ValueError(f"Mask no longer matches {c['id']}")
            mask = (row, lines[row].index(token) + offset)
        plans.append((c, lines, mask))
    normal = ImageFont.truetype(str(font_path), 46)
    symbols = ImageFont.truetype(str(symbols_path), 46)
    out.mkdir(parents=True, exist_ok=False)
    records = []
    for c, lines, mask in plans:
        rng = random.Random(c['id'])
        img = Image.new('RGB', (1100, 420), (252, 249, 239))
        draw = ImageDraw.Draw(img)
        for y in range(90, 420, 72):
            draw.line((0, y, 1100, y), fill=(210, 221, 231), width=1)
        draw.line((70, 0, 70, 420), fill=(231, 183, 183), width=2)
        masked = None
        for row, line in enumerate(lines):
            x, baseline = 112 + rng.randint(-7, 7), 120 + row * 84
            for i, char in enumerate(line):
                font = normal if char.isascii() else symbols
                width = max(8, round(font.getlength(char)))
                y = baseline + rng.randint(-3, 3)
                if mask == (row, i):
                    # Do not draw the hidden glyph at all: visible smudge, no recoverable ink.
                    for _ in range(26):
                        ax, ay = x + rng.randint(0, width-1), y + rng.randint(-35, 3)
                        bx, by = x + rng.randint(0, width-1), y + rng.randint(-35, 3)
                        draw.line((ax, ay, bx, by), fill=(52, 65, 81), width=3)
                    masked = {'line': row+1, 'character': i+1, 'hidden': char}
                else:
                    draw.text((x, y), char, font=font, fill=(26, 48, 86), anchor='ls')
                x += width + rng.randint(0, 2)
            if x >= 1060:
                raise ValueError(f"Line too wide: {c['id']}")
        if bool(mask) != bool(masked):
            raise AssertionError('Mask not applied')
        path = out / (c['id'] + '.png')
        img.save(path, format='PNG')
        with Image.open(path) as check:
            check.verify()
        with Image.open(path) as check:
            if check.getexif() or check.info or check.size != (1100, 420):
                raise ValueError('Unexpected metadata or dimensions')
        records.append({'id': c['id'], 'file': path.name, 'sha256': hashlib.sha256(path.read_bytes()).hexdigest(),
                        'lines': lines, 'masked': masked, 'status': 'generated-not-model-tested'})
    (out / 'manifest.json').write_text(json.dumps({'schema':'jafla-synthetic-images-v1',
        'warning':'Private test reference. Never send to model. Synthetic font-based rendering, not real photos.',
        'fixtures':records}, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
    return records


if __name__ == '__main__':
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('bank', type=Path)
    p.add_argument('output', type=Path)
    p.add_argument('--font', type=Path, required=True)
    p.add_argument('--symbols', type=Path, default=Path('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf'))
    args = p.parse_args()
    records = generate(json.loads(args.bank.read_text(encoding='utf-8')), args.output, args.font, args.symbols)
    print(f'{len(records)} PNG fixtures; {sum(r["masked"] is not None for r in records)} masked; 0 model calls')
