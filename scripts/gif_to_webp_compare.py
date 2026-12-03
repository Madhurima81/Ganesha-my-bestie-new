"""
GIF -> animated lossy WebP, with a before/after comparison page. Nothing is swapped in the app.

  python scripts/gif_to_webp_compare.py

For every project GIF it writes <name>-anim.webp next to it (same frame delays, same loop setting:
the baked "rest" on a last frame is kept, play-once stays play-once), then writes
  docs/GIF-WebP-Comparison.html   (open it from docs/: original vs new on white / black / lilac + zoom,
                                    SSIM / PSNR / edge gate, flagged ones first)
  docs/gif-webp-map.json          (the list the later swap step reads)
Needs only numpy + Pillow.
"""
import io, json, os, sys
from urllib.parse import quote
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SKIP = ('meaning cave', 'backup', '_worktree', 'node_modules', '.claude', 'dist', 'tmp', 'scratch', 'deliverables')
QUALITY, ALPHA_Q, METHOD = 80, 100, 6
GATE_SSIM, GATE_PSNR, GATE_EDGE = 0.97, 35.0, 0.004   # flagged if any is worse (SSIM/PSNR: worst frame)


def find_gifs():
    out = []
    for top in ('src', 'public'):
        for d, dirs, files in os.walk(top):
            dirs[:] = [x for x in dirs if not any(s in os.path.join(d, x).lower() for s in SKIP)]
            for f in files:
                if f.lower().endswith('.gif') and not any(s in d.lower() for s in SKIP):
                    out.append(os.path.join(d, f).replace('\\', '/'))
    return sorted(out)


def read_frames(path):
    im = Image.open(path)
    frames, durs = [], []
    for i in range(im.n_frames):
        im.seek(i)
        frames.append(im.convert('RGBA'))
        durs.append(int(im.info.get('duration', 100)))
    return frames, durs


def over(frame, bg):
    base = Image.new('RGBA', frame.size, bg + (255,))
    base.alpha_composite(frame)
    return np.asarray(base.convert('RGB'), dtype=np.float64)


def box_mean(a, k=7):
    p = np.pad(a, ((k // 2, k // 2), (k // 2, k // 2)), mode='reflect')
    c = np.cumsum(np.cumsum(p, 0), 1)
    c = np.pad(c, ((1, 0), (1, 0)))
    s = c[k:, k:] - c[:-k, k:] - c[k:, :-k] + c[:-k, :-k]
    return s / (k * k)


def ssim_gray(a, b):
    a = a @ np.array([0.299, 0.587, 0.114])
    b = b @ np.array([0.299, 0.587, 0.114])
    c1, c2 = (0.01 * 255) ** 2, (0.03 * 255) ** 2
    ma, mb = box_mean(a), box_mean(b)
    va, vb = box_mean(a * a) - ma * ma, box_mean(b * b) - mb * mb
    cov = box_mean(a * b) - ma * mb
    s = ((2 * ma * mb + c1) * (2 * cov + c2)) / ((ma * ma + mb * mb + c1) * (va + vb + c2))
    return float(s.mean())


def psnr(a, b):
    mse = float(((a - b) ** 2).mean())
    return 99.0 if mse == 0 else 10 * np.log10(255 ** 2 / mse)


def main():
    rows = []
    for path in find_gifs():
        raw = open(path, 'rb').read()
        infinite = b'NETSCAPE2.0' in raw
        frames, durs = read_frames(path)
        out = path[:-4] + '-anim.webp'
        buf = io.BytesIO()
        frames[0].save(buf, 'WEBP', save_all=True, append_images=frames[1:], duration=durs,
                       loop=0 if infinite else 1, quality=QUALITY, alpha_quality=ALPHA_Q, method=METHOD)
        open(out, 'wb').write(buf.getvalue())
        wf, wd = read_frames(out)
        ok = (len(wf) == len(frames)) and all(abs(a - b) <= 20 for a, b in zip(durs, wd))
        wl = Image.open(out).info.get('loop')
        worst_ssim, worst_psnr, edge = 1.0, 99.0, 0.0
        for g, w in zip(frames, wf):
            for bg in ((255, 255, 255), (0, 0, 0)):
                a, b = over(g, bg), over(w, bg)
                worst_ssim = min(worst_ssim, ssim_gray(a, b))
                worst_psnr = min(worst_psnr, psnr(a, b))
            ga, wa = np.asarray(g.getchannel('A'), dtype=np.int16), np.asarray(w.getchannel('A'), dtype=np.int16)
            edge = max(edge, float((np.abs(ga - wa) > 128).mean()))
        bbox = frames[0].getchannel('A').getbbox() or (0, 0) + frames[0].size
        flags = []
        if worst_ssim < GATE_SSIM: flags.append('SSIM %.3f' % worst_ssim)
        if worst_psnr < GATE_PSNR: flags.append('PSNR %.1f' % worst_psnr)
        if edge > GATE_EDGE: flags.append('edge %.2f%%' % (edge * 100))
        if not ok: flags.append('FRAME/DELAY MISMATCH')
        rows.append(dict(gif=path, webp=out, gif_kb=len(raw) / 1024, webp_kb=len(buf.getvalue()) / 1024,
                         frames=len(frames), w=frames[0].width, h=frames[0].height, bbox=list(bbox),
                         loop='loop' if infinite else 'once', webp_loop=wl, ssim=worst_ssim, psnr=worst_psnr,
                         edge=edge, flags=flags, total_ms=sum(durs)))
        print('%-70s %6.0f -> %6.0f KB  ssim %.3f psnr %.1f %s' % (path[-70:], rows[-1]['gif_kb'], rows[-1]['webp_kb'],
              worst_ssim, worst_psnr, ('FLAG ' + ', '.join(flags)) if flags else ''), flush=True)

    json.dump(rows, open('docs/gif-webp-map.json', 'w'), indent=1)
    write_page(rows)


def write_page(rows):
    rows = sorted(rows, key=lambda r: (not r['flags'], -r['gif_kb']))
    tg, tw = sum(r['gif_kb'] for r in rows), sum(r['webp_kb'] for r in rows)
    nflag = sum(1 for r in rows if r['flags'])
    rel = lambda p: '../' + quote(p)
    css = ("body{font:15px Nunito,Arial,sans-serif;margin:16px;background:#faf6ee}section{background:#fff;border:1px solid #ddd;"
           "border-radius:10px;padding:12px;margin:14px 0}section.flag{border:2px solid #d9534f}.row{display:flex;gap:18px;flex-wrap:wrap}"
           "figure{margin:0}.bg{padding:6px;display:flex;gap:10px;align-items:flex-end}.bg img{display:block;max-width:none}"
           ".zoom{width:260px;height:200px;overflow:hidden;border:1px solid #ccc;background:#cdbcf7;position:relative}"
           ".zoom img{position:absolute;max-width:none}.f{color:#d9534f;font-weight:700}.ok{color:#2e7d32}figcaption{max-width:460px;margin-bottom:4px}"
           "button{font:inherit;padding:8px 16px;border-radius:999px;border:0;background:#7e58e0;color:#fff;cursor:pointer}")
    h = ['<!doctype html><meta charset=utf-8><title>GIF vs animated WebP - comparison</title><style>%s</style>' % css,
         '<h1>GIF vs animated lossy WebP (%d files, %.1f MB to %.1f MB, %.0f%% saved)</h1>' % (len(rows), tg / 1024, tw / 1024, 100 * (1 - tw / tg)),
         '<p>Lossy WebP quality %d, alpha quality %d. Same frame delays (the baked rest on the last frame is kept) and the same loop setting '
         '(play-once stays play-once). Each picture is shown at 200 px wide on white, black and lilac, plus a 4x zoom of the face area. '
         'Flagged = worst frame below SSIM %.2f, PSNR %.0f dB, or more than %.1f%% of pixels whose edge differs. Flagged first. '
         '%d flagged. Nothing is swapped in the app yet. Open this file from docs/ in the repo.</p>'
         '<p><button onclick="document.querySelectorAll(\'img[data-src]\').forEach(i=>{i.src=i.dataset.src+\'?r=\'+Date.now()})">Replay all</button></p>'
         % (QUALITY, ALPHA_Q, GATE_SSIM, GATE_PSNR, GATE_EDGE * 100, nflag)]
    for r in rows:
        x0, y0, x1, y1 = r['bbox']
        z = 880.0 / r['w']                      # zoom: image drawn 880 px wide (4x of 220)
        cx, cy = (x0 + x1) / 2 * z, (y0 + 0.28 * (y1 - y0)) * z
        zoom = 'width:880px;left:%dpx;top:%dpx' % (130 - cx, 100 - cy)
        def fig(title, src, kb, extra):
            bgs = ''.join('<div class=bg style="background:%s"><img data-src="%s" src="%s" style="width:200px"></div>' % (c, rel(src), rel(src))
                          for c in ('#fff', '#000', '#cdbcf7'))
            return ('<figure><figcaption><b>%s</b> %.0f KB %s</figcaption>%s<div class=zoom><img data-src="%s" src="%s" style="%s"></div></figure>'
                    % (title, kb, extra, bgs, rel(src), rel(src), zoom))
        status = ('<span class=f>FLAGGED: %s</span>' % ', '.join(r['flags'])) if r['flags'] else '<span class=ok>passes gate</span>'
        h.append('<section class="%s"><h3>%s</h3><div class=row>%s%s</div></section>' % (
            'flag' if r['flags'] else '', r['gif'],
            fig('Original GIF (%s, %d frames, %.1f s)' % (r['loop'], r['frames'], r['total_ms'] / 1000), r['gif'], r['gif_kb'], ''),
            fig('New animated WebP', r['webp'], r['webp_kb'],
                'SSIM %.3f PSNR %.1f saves %.0f%% %s' % (r['ssim'], r['psnr'], 100 * (1 - r['webp_kb'] / r['gif_kb']), status))))
    open('docs/GIF-WebP-Comparison.html', 'w', encoding='utf-8').write('\n'.join(h))
    print('\nfiles %d | GIF %.1f MB -> WebP %.1f MB (%.0f%% saved) | flagged %d' % (len(rows), tg / 1024, tw / 1024, 100 * (1 - tw / tg), nflag))


if __name__ == '__main__':
    main()
