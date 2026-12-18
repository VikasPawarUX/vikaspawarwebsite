#!/usr/bin/env python3
"""Builds the two playable Pocket Console prototypes for /design-in-action/fix-it-up/.

Nothing in ../fix-it-up is changed: each version is read straight out of its git history with `git archive`
(the working tree, with its uncommitted edits, is never touched), copied into dist/, then given the small
prototype patch below. The game's own code, models, materials, lighting, camera, repair steps, guidance,
animations and sounds are used exactly as committed.

  original  a520814  the first commit (1 Dec 2026): Pocket Console as first built
  refined   f5457a0  the latest commit (15 Dec 2026): Pocket Console as it ships today

The prototype patch (the same for both, and the only change to either):
  - the page goes straight into the Pocket Console repair (the game's own ?play start), the bench, title,
    journal, home and settings buttons kept out of sight
  - every visit starts a fresh workshop: nothing is read from or written to the game's save
  - when the console is repaired the prototype stops on the game's own "Fixed!" moment instead of carrying on
    to the rest of the game (other objects, progression)
  - no Poki SDK (the game already runs without it), English only
  - a small bridge lets the case-study page pause rendering and sound while a prototype is off screen or the other
    one is being played, and free its WebGL context before a restart
  - three.js and the fonts come from one shared folder, so the two versions do not download them twice

Run from the Website folder:  python3 tools/fix-it-up-prototypes/build.py
"""
import os, re, shutil, subprocess, sys, tarfile, io

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
GAME = os.path.join(os.path.dirname(ROOT), 'fix-it-up')
OUT = os.path.join(ROOT, 'dist', 'design-in-action', 'fix-it-up')
VERSIONS = {'original': 'a520814', 'refined': 'f5457a0'}
HERE = os.path.dirname(os.path.abspath(__file__))


def archive(sha):
    data = subprocess.run(['git', '-C', GAME, 'archive', '--format=tar', sha], check=True, capture_output=True).stdout
    return tarfile.open(fileobj=io.BytesIO(data))


def sub(text, old, new, label, count=1):
    n = text.count(old)
    if n != count:
        sys.exit(f'patch "{label}": expected {count} match(es), found {n}')
    return text.replace(old, new)


def build(name, sha):
    dest = os.path.join(OUT, name)
    shutil.rmtree(dest, ignore_errors=True)
    tar = archive(sha)
    keep = lambda m: m.name == 'index.html' or m.name.startswith('src/') or m.name.startswith('assets/locales/en.json')
    for m in tar.getmembers():
        if m.isfile() and keep(m):
            path = os.path.join(dest, m.name)
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, 'wb') as f:
                f.write(tar.extractfile(m).read())

    # three.js from the shared folder (byte-identical in both commits)
    for f in ('src/kit.js', 'src/style.js'):
        p = os.path.join(dest, f)
        s = open(p).read()
        s = sub(s, "'../lib/three.min.js'", "'../../shared/three.min.js'", f + ' three')
        open(p, 'w').write(s)

    # main.js: a fresh workshop every visit, and stop at "Fixed!"
    p = os.path.join(dest, 'src/main.js')
    s = open(p).read()
    s = sub(s, "JSON.parse(localStorage.getItem(KEY) || '{}')", '{}', 'fresh save')
    s = re.sub(r"const store = \(\) => \{ try \{ localStorage\.setItem\(KEY, JSON\.stringify\(save\)\); \} catch \(_\) \{\} \};",
               'const store = () => {};   // prototype: nothing is saved', s, count=1)
    if 'prototype: nothing is saved' not in s:
        sys.exit('patch "no store" failed')
    s = sub(s, "  await E.wait(1.6);\n  runner = null;\n",
            "  await E.wait(1.6);\n  if (window.__proto?.finished()) return;   // prototype: the repair ends here\n  runner = null;\n", 'finish')
    s = sub(s, "  showHome({ snap: true });\n", "  showHome({ snap: true });\n  window.__proto?.booted();\n", 'booted')
    s = sub(s, "  if (qs.has('play') || qs.has('level')) {", "  if (true) {   // prototype: straight onto the mat with the Pocket Console", 'autostart')
    open(p, 'w').write(s)

    # the refined version's i18n: English only (its other languages are not shipped with the prototype)
    if name == 'refined':
        p = os.path.join(dest, 'src/main.js')
        s = open(p).read()
        s = sub(s, "const want = save.lang ?? detect();", "const want = 'en';   // prototype: English only", 'lang')
        open(p, 'w').write(s)

    # index.html: shared fonts, no favicon/preloads of files not shipped, the bridge, and the menus hidden
    p = os.path.join(dest, 'index.html')
    s = open(p).read()
    s = s.replace('url("assets/font/', 'url("../shared/font/').replace('href="assets/font/', 'href="../shared/font/')
    s = re.sub(r'<link rel="(icon|apple-touch-icon)"[^>]*>\n?', '', s)
    # English only: the faces for the other languages' handwriting are not shipped
    s = re.sub(r'@font-face \{ font-family: "(Hand|Label) (JA|ZH|RU|KO|VI)"[^\n]*\n', '', s)
    bridge = open(os.path.join(HERE, 'bridge.html')).read()
    s = sub(s, '</head>', bridge + '</head>', 'bridge')
    open(p, 'w').write(s)

    # fonts any version names must be in the shared folder
    for font in set(re.findall(r'\.\./shared/font/([^")]+)', s)):
        if not os.path.exists(os.path.join(OUT, 'shared', 'font', font)):
            sys.exit(f'{name}: shared font missing: {font}')


def shared():
    dest = os.path.join(OUT, 'shared')
    shutil.rmtree(dest, ignore_errors=True)
    os.makedirs(os.path.join(dest, 'font'))
    tar = archive(VERSIONS['refined'])
    want = {'lib/three.min.js': 'three.min.js', 'lib/three-LICENSE': 'three-LICENSE'}
    for m in tar.getmembers():
        if not m.isfile():
            continue
        if m.name in want:
            out = os.path.join(dest, want[m.name])
        elif m.name.startswith('assets/font/') and re.search(r'(Kalam|LilitaOne|EduAUVICWANTHand|OFL-kalam)', m.name):
            out = os.path.join(dest, 'font', os.path.basename(m.name))
        else:
            continue
        with open(out, 'wb') as f:
            f.write(tar.extractfile(m).read())
    # the original's copy of three.js must be the same file
    o = archive(VERSIONS['original']).extractfile('lib/three.min.js').read()
    if o != open(os.path.join(dest, 'three.min.js'), 'rb').read():
        sys.exit('three.min.js differs between versions')


if __name__ == '__main__':
    shared()
    for name, sha in VERSIONS.items():
        build(name, sha)
    print('built', ', '.join(f'{n} ({s})' for n, s in VERSIONS.items()), '->', os.path.relpath(OUT, ROOT))
