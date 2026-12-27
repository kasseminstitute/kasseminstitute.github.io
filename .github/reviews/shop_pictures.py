"""The review pictures shown on the shop's product pages.

The shop (Payhip) cannot run our code, but its style sheet can show a picture from this website. This script reads every
review that may be shown and draws one picture per book, so a review posted on the website reaches the shop by itself.
It runs in two places: at each site build, and every half hour on GitHub (.github/workflows/reviews.yml).
Usage: python3 shop_pictures.py SITE_FOLDER      needs only Python itself"""
import html, json, shutil, sys, urllib.request
from pathlib import Path
GOLD, INK, SOFT, STAR = '#e2c27a', '#f7f3ea', '#d3cdc1', 'm10 1.6 2.6 5.5 6 .8-4.4 4.1 1.1 6-5.3-2.9-5.3 2.9 1.1-6L1.4 7.9l6-.8z'
W, H, FROM = 400, 420, 4
e = lambda s: html.escape(str(s), quote=True)

def stars(x, y, n, size=20):
    return ''.join(f'<path transform="translate({x + i*size*1.12:.1f} {y}) scale({size/20})" d="{STAR}" fill="{GOLD if i < n else "none"}" stroke="{GOLD}" stroke-width=".9"/>' for i in range(5))
def wrap(t, room, most):
    lines, cur = [], ''
    for w in t.split():
        while len(w) > room: lines.append((cur + ' ' + w[:room]).strip()[:room]); w = w[room:]; cur = ''
        if len(cur) + len(w) + 1 > room: lines.append(cur); cur = w
        else: cur = (cur + ' ' + w).strip()
    lines.append(cur); lines = [x for x in lines if x]
    if len(lines) > most: lines = lines[:most]; lines[-1] = lines[-1][:room-2].rstrip(' ,.;') + ' …'
    return lines
def text(x, y, s, size=17, fill=SOFT, more=''): return f'<text x="{x}" y="{y}" font-size="{size}" fill="{fill}" {more}>{e(s)}</text>'

def picture(reviews, total):
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" font-family="Georgia, \'Times New Roman\', serif"><rect x=".5" y=".5" width="{W-1}" height="{H-1}" rx="24" fill="#17171a" stroke="#4a4336"/>']
    if not total or not total[0]:
        out += [stars(W/2 - 104, 120, 0, 38), text(W/2, 212, 'Be the first family to review', 25, INK, 'text-anchor="middle" font-weight="bold"')]
        out += [text(W/2, 248 + 26*i, s, 17, SOFT, 'text-anchor="middle"') for i, s in enumerate(['This edition is brand new. Used it at home?', 'Tap your stars just above.', 'It takes under a minute.'])]
        return ''.join(out) + '</svg>'
    n, s = total; avg = s/n
    out += [text(26, 72, f'{avg:.1f}', 50, INK, 'font-weight="bold"'), stars(112, 32, round(avg), 24), text(112, 76, f'{n} review{"s" if n != 1 else ""} on our website', 16)]
    y = 98
    for r in reviews[:2]:
        out += [f'<path d="M26 {y}H{W-26}" stroke="#3b3629"/>', stars(26, y + 14, r['stars'], 16)]; y += 54
        for line in wrap(' '.join(r['text'].split()), 43, 3): out.append(text(26, y, line, 17, INK)); y += 23
        who = r['name'] + (' · Free books in the holiday offer' if r.get('offer') == 'holiday' else ' · Free copy' if r.get('free') else '') + (f' · {r["connection"]}' if r.get('connection') else '')
        out.append(text(26, y + 1, wrap(who, 46, 1)[0], 15, GOLD)); y += 18
    if not reviews: out += [text(26, y + 44, 'Tap to see how reviews work.', 18, INK)]
    out += [text(26, H - 38, 'Every genuine review is shown.', 14), text(26, H - 19, 'The average counts every score. Tap to read them all.', 14)]
    return ''.join(out) + '</svg>'

def fetch(url):
    if not url: return {'reviews': [], 'totals': {}}
    with urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'site-build'}), timeout=60) as r: d = json.load(r)
    if not isinstance(d.get('reviews'), list) or not isinstance(d.get('totals'), dict): raise ValueError('unexpected answer')
    return d

def refresh(site, live=None):
    site = Path(site); base = json.loads((site/'data/reviews.json').read_text(encoding='utf-8')); live = live or fetch(base['end'])
    put(site/'data/live-reviews.json', json.dumps(live, ensure_ascii=False, indent=1, sort_keys=True) + '\n')
    every = sorted([r for r in live['reviews'] + base['reviews'] if r['stars'] >= FROM], key=lambda r: r['date'], reverse=True)
    for c in base['codes']:
        total = [sum(d['totals'].get(c, [0, 0])[i] for d in (live, base)) for i in (0, 1)]
        put(site/f'img/live/{c}.svg', picture([r for r in every if r['code'] == c], total))

def put(f, s):
    f.parent.mkdir(parents=True, exist_ok=True)
    if not f.exists() or f.read_text(encoding='utf-8') != s: f.write_text(s, encoding='utf-8')

def publish(out):
    """At a site build: write the starting data and pictures, and the copy of this script that GitHub runs."""
    import store
    cat, revs = store.load(); put(out/'data/reviews.json', json.dumps({'end': cat.get('review_endpoint', ''), 'codes': [c for c, v in store.volumes().items() if v['level'] == 'I1'] + ['LEVEL-I1'], **store.live_data(revs)}, ensure_ascii=False, indent=1) + '\n')
    try: refresh(out)
    except Exception as x: print('  reviews: the live service did not answer, starting from the published ones:', x); refresh(out, {'reviews': [], 'totals': {}})
    here = Path(__file__).parent
    for src, to in ((Path(__file__), out/'.github/reviews/shop_pictures.py'), (here/'reviews.yml', out/'.github/workflows/reviews.yml')): to.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(src, to)

if __name__ == '__main__': refresh(sys.argv[1])
