#!/usr/bin/env python3
"""22.12. A6: Link-Vorschau der Trainer-Seiten. Läuft als GitHub-Ablauf in ausdauertests.github.io (.github/workflows/og.yml).
Holt die aktiven Trainer-Seiten (tp_og_list, geheimer Schlüssel OG_KEY) und legt t/<slug>/index.html (Vorschau-Tags + Weiterleitung
auf /#t=<slug>) und t/<slug>/og.jpg (Visitenkarte, von der App hochgeladen) an. Seiten, die nicht mehr aktiv sind, fliegen raus."""
import base64, hashlib, html, json, os, re, shutil, sys, urllib.request
SB = 'https://yjjuzhejwlxwkmsxrmav.supabase.co/rest/v1/rpc/'
SBK = 'sb_publishable_uE0tUDzmugHzK5p8hp9EvQ_FsPGBkyD'
KEY = os.environ.get('OG_KEY', '')
ROOT = sys.argv[1] if len(sys.argv) > 1 else '.'
def rpc(fn, body):
    r = urllib.request.Request(SB + fn, data=json.dumps(body).encode(), headers={'apikey': SBK, 'Content-Type': 'application/json'})
    with urllib.request.urlopen(r, timeout=30) as f: return json.loads(f.read().decode())
def page(e, img):
    s = e['slug']; n = (e.get('n') or 'Trainer/in').strip(); fn = (e.get('fn') or '').strip()
    wo = ' · '.join(x for x in ((e.get('st') or '').strip(), (e.get('loc') or '').strip()) if x)
    t = n + (' – ' + fn if fn else ''); d = 'Termin anfragen, Tests und Training' + (' · ' + wo if wo else '') + ' – über Oxivo'
    q = html.escape; u = f'https://oxivo.app/t/{s}/'
    im = (f'<meta property="og:image" content="{u}og.jpg?v={e["v"][:8]}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">'
          if img else '<meta property="og:image" content="https://oxivo.app/og2-de.jpg"><meta name="twitter:card" content="summary_large_image">')
    return f'''<!DOCTYPE html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{q(t)}</title><meta name="description" content="{q(d)}"><meta name="robots" content="noindex">
<meta property="og:type" content="profile"><meta property="og:site_name" content="Oxivo"><meta property="og:url" content="{u}">
<meta property="og:title" content="{q(t)}"><meta property="og:description" content="{q(d)}">{im}
<link rel="canonical" href="https://oxivo.app/#t={s}">
<script>var p=new URLSearchParams(location.search).get('s')||'l';location.replace('/#t={s}&s='+encodeURIComponent(p))</script>
<meta http-equiv="refresh" content="0;url=/#t={s}&amp;s=l"></head><body style="font:16px system-ui;padding:24px"><a href="/#t={s}">{q(t)}</a></body></html>
'''
if not KEY: print('OG: Secret OG_KEY fehlt noch – übersprungen'); sys.exit(0)
r = rpc('tp_og_list', {'k': KEY})
if not r or not r.get('ok'): print('OG: Liste nicht erhalten (Schlüssel?)'); sys.exit(1)
T = os.path.join(ROOT, 't'); os.makedirs(T, exist_ok=True); seen = set(); ch = 0
for e in r['list']:
    s = e.get('slug') or ''
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{2,39}', s): continue
    seen.add(s); D = os.path.join(T, s); os.makedirs(D, exist_ok=True); J = os.path.join(D, 'og.jpg'); img = bool(e.get('v'))
    vf = os.path.join(D, '.v')
    old = open(vf).read() if os.path.exists(vf) else ''
    if img and (not os.path.exists(J) or old != e['v']):
        u = rpc('tp_og_img', {'k': KEY, 'slug': s})
        if isinstance(u, str) and u.startswith('data:image/jpeg;base64,'):
            open(J, 'wb').write(base64.b64decode(u.split(',', 1)[1])); open(vf, 'w').write(e['v']); ch += 1
        else: img = os.path.exists(J)
    if not img and os.path.exists(J): os.remove(J)
    h = page(e, img); f = os.path.join(D, 'index.html')
    if not os.path.exists(f) or open(f, encoding='utf-8').read() != h: open(f, 'w', encoding='utf-8').write(h); ch += 1
for s in os.listdir(T):
    if s not in seen and os.path.isdir(os.path.join(T, s)): shutil.rmtree(os.path.join(T, s)); ch += 1
print(f'OG: {len(seen)} Seiten, {ch} Änderungen')
