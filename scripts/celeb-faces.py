#!/usr/bin/env python3
"""
Portraits for the famous people on placement pages, only where the photo is free to reuse.

For every written placement in a sign, and every natal aspect page (via scripts/aspect-famous.mjs), (src/lib/placements/copy/<planet>-in-<sign>.ts, and lilith-in-<sign>.ts)
this finds the people the page lists (same rules as famousWith and famousLilith: noon positions from
public/data/celebs.json or mean Lilith from the birth date, only people whose point held the sign all day,
most famous first, 12 per page), looks up each person's main Wikipedia image, and keeps it
only when it is hosted on Wikimedia Commons under a free license (public domain, CC0, CC BY or CC BY-SA).
Fair use images on English Wikipedia are skipped. Each kept photo is cropped square, kept in color and saved
to public/faces/<wiki>.webp; the author, license and source go to src/data/faces.json and are shown
on the page.

  python3 scripts/celeb-faces.py          (new people only; needs network and Pillow; gentle on the Wikimedia APIs)
  python3 scripts/celeb-faces.py --all    (fetch everyone again, for example after changing the crop or color)
"""
import html, io, json, os, re, sys, time, urllib.parse, urllib.request

from PIL import Image, ImageOps

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
UA = 'astronomads-build/1.0 (https://astronomads.com)'
SIGNS = ['aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn', 'aquarius', 'pisces']
DAILY = {'sun': 1.05, 'moon': 0, 'mercury': 2.2, 'venus': 1.3, 'mars': 0.8, 'jupiter': 0.25, 'saturn': 0.15, 'uranus': 0.07, 'neptune': 0.04, 'pluto': 0.04}
FREE = re.compile(r'^(public domain|pd\b|cc0|cc[ -]by(-sa)?[ -]\d)', re.I)


def get_json(url, tries=10):
    for i in range(tries):
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                body = r.read()
            return json.loads(body)
        except Exception as e:
            # Wikipedia rate limits come in waves; back off up to five minutes before giving up.
            wait = min(30 * (i + 1), 300)
            print(f'  wait {wait}s ({e.__class__.__name__})', file=sys.stderr)
            time.sleep(wait)
    raise RuntimeError(f'gave up on {url[:120]}')


def get_bytes(url, tries=5):
    for i in range(tries):
        req = urllib.request.Request(url, headers={'User-Agent': UA})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.read()
        except Exception:
            time.sleep(8 * (i + 1))
    return None


def mean_lilith(date):
    # Same formula as src/lib/astro/lilith.ts (Meeus mean perigee + 180).
    y, m, d = (int(x) for x in date.split('-'))
    a = (14 - m) // 12
    yy, mm = y + 4800 - a, m + 12 * a - 3
    jd = d + (153 * mm + 2) // 5 + 365 * yy + yy // 4 - yy // 100 + yy // 400 - 32045  # Julian day number at noon
    T = (jd - 2451545.0) / 36525
    per = 83.3532465 + 4069.0137287 * T - 0.01032 * T * T - T ** 3 / 80053 + T ** 4 / 18999000
    return (per + 180) % 360


def people_needed():
    data = json.load(open(os.path.join(ROOT, 'public/data/celebs.json')))
    f = data['fields']
    at = {k: i for i, k in enumerate(f)}
    copy_dir = os.path.join(ROOT, 'src/lib/placements/copy')
    need = {}
    for fn in sorted(os.listdir(copy_dir)):
        m = re.match(r'^([a-z]+)-in-([a-z]+)\.ts$', fn)
        if not m or m.group(2) not in SIGNS or (m.group(1) not in DAILY and m.group(1) != 'lilith'):
            continue
        body, sign = m.group(1), SIGNS.index(m.group(2))
        n = 0
        for p in data['people']:
            if body == 'lilith':
                lon = mean_lilith(p[at['date']])
                d = lon - sign * 30
                if int(lon // 30) != sign or d < 0.2614 or 30 - d < 0.2614:  # LILITH_DAILY + 0.15, as in famous.ts
                    continue
                need[p[at['wiki']]] = p[at['name']]
                n += 1
                if n >= 12:
                    break
                continue
            lon = p[at[body]] / 10
            if int(lon // 30) != sign:
                continue
            if body == 'moon':
                if not p[at['moonSure']]:
                    continue
            else:
                d = lon - sign * 30
                if d < DAILY[body] or 30 - d < DAILY[body]:
                    continue
            need[p[at['wiki']]] = p[at['name']]
            n += 1
            if n >= 12:
                break
    return need


def strip(s):
    return html.unescape(re.sub(r'<[^>]+>', '', s or '')).strip()


def clean_artist(a):
    a = re.sub(r'https?://\S+', '', a)
    a = re.sub(r'\s+(at|from|on)\s*$', '', a.strip(), flags=re.I)
    a = re.sub(r'\s+', ' ', a).strip(' ,;:-')
    m = re.fullmatch(r'(.+?)\s*\1', a)  # "Unknown authorUnknown author"
    if m:
        a = m.group(1)
    return a or 'Unknown author'


def main():
    out_dir = os.path.join(ROOT, 'public/faces')
    os.makedirs(out_dir, exist_ok=True)
    manifest_path = os.path.join(ROOT, 'src/data/faces.json')
    fresh = '--all' in sys.argv
    manifest = json.load(open(manifest_path)) if os.path.exists(manifest_path) and not fresh else {}
    wanted = people_needed()
    # Natal aspect pages list famous people too (scripts/aspect-famous.mjs, same rule as famousWithAspect).
    import subprocess
    wanted.update(json.loads(subprocess.run(['node', os.path.join(ROOT, 'scripts/aspect-famous.mjs')], capture_output=True, text=True, check=True).stdout or '{}'))
    need = {w: n for w, n in wanted.items() if w not in manifest}
    print(len(need), 'people to look up')
    titles = list(need)
    page_image = {}
    for i in range(0, len(titles), 50):
        batch = titles[i : i + 50]
        q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'redirects': 1, 'prop': 'pageimages', 'piprop': 'name', 'titles': '|'.join(t.replace('_', ' ') for t in batch)})
        d = get_json('https://en.wikipedia.org/w/api.php?' + q)
        back = {}
        for r in d['query'].get('normalized', []) + d['query'].get('redirects', []):
            back[r['to']] = back.get(r['from'], r['from'])
        for p in d['query']['pages'].values():
            src = back.get(p.get('title'), p.get('title'))
            if p.get('pageimage'):
                page_image[src.replace(' ', '_')] = p['pageimage']
        time.sleep(3)
    files = sorted(set(page_image.values()))
    info = {}
    for i in range(0, len(files), 50):
        batch = files[i : i + 50]
        q = urllib.parse.urlencode({'action': 'query', 'format': 'json', 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 250, 'titles': '|'.join('File:' + f for f in batch)})
        d = get_json('https://en.wikipedia.org/w/api.php?' + q)
        back = {r['to']: r['from'] for r in d['query'].get('normalized', [])}
        for p in d['query']['pages'].values():
            name = back.get(p['title'], p['title']).replace('File:', '').replace(' ', '_')
            info[name] = p
        time.sleep(3)
    kept = skipped = 0
    for wiki, fname in page_image.items():
        p = info.get(fname.replace(' ', '_'))
        if not p or p.get('imagerepository') != 'shared' or not p.get('imageinfo'):
            skipped += 1
            continue
        ii = p['imageinfo'][0]
        meta = ii.get('extmetadata', {})
        lic = strip(meta.get('LicenseShortName', {}).get('value'))
        if meta.get('NonFree', {}).get('value') or not FREE.match(lic):
            skipped += 1
            continue
        raw = get_bytes(ii['thumburl'])
        time.sleep(1.5)
        if not raw:
            skipped += 1
            continue
        im = Image.open(io.BytesIO(raw)).convert('RGB')
        w, h = im.size
        side = min(w, h)
        # Portraits: a square from near the top, where the face usually is.
        top = int(max(0, (h - side) * 0.15))
        left = (w - side) // 2
        im = ImageOps.autocontrast(im.crop((left, top, left + side, top + side)).resize((180, 180), Image.LANCZOS), cutoff=0.5)
        safe = re.sub(r'[^A-Za-z0-9_.-]', '_', wiki)
        im.save(os.path.join(out_dir, f'{safe}.webp'), 'WEBP', quality=70, method=6)
        artist = clean_artist(strip(meta.get('Artist', {}).get('value')))
        manifest[wiki] = {'file': f'/faces/{safe}.webp', 'artist': artist[:120], 'license': lic, 'licenseUrl': strip(meta.get('LicenseUrl', {}).get('value')), 'source': ii.get('descriptionurl')}
        kept += 1
    json.dump(dict(sorted(manifest.items())), open(manifest_path, 'w'), indent=1, ensure_ascii=False)
    print(f'kept {kept}, skipped {skipped} (no free photo), {len(need) - len(page_image)} with no page image')


if __name__ == '__main__':
    main()
