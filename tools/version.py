#!/usr/bin/env python3
"""Versions of the team page. Rules: CONTRIBUTING.md. Nothing here pushes, it says what to push.

  version.py check                      is everything ready?
  version.py staging ../team-staging [../stock-count]   make the staging files from this folder
  version.py release 1.1.0              next becomes main, as the commit "Release 1.1.0"
  version.py release 1.1.1 --fix        an urgent fix that is already on main
  version.py rollback 1.0.0             main becomes the files of an old version again
"""
import datetime, hashlib, pathlib, re, shutil, subprocess, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
# what a version is made of. The documents and this tool are not rolled back.
PAGE = ['index.html', 'guide.js', 'sw.js', 'config.js', 'manifest.webmanifest', 'logo.png', 'icon-192.png', 'icon-512.png', 'stock', 'apps-script']
LIVE_SHEET = '1wYw5ZGmlKcV8fbXvN0JA6eQzMk5pdNB659lEdXBHbJg'
STAGING_SHEET = '1blBjpBxlLYTSH_dI1Wz19rwQUpB9WmRzVK712J6A5nM'
FIRST = 'a8a9d2bf25c986b5e064b6b5992c3f295a6d67a5'  # version 1.0.0, from before this tool


def stop(t): sys.exit('STOP: ' + t)
def git(*a, ok=False):
    r = subprocess.run(['git', *a], cwd=ROOT, capture_output=True, text=True)
    if r.returncode and not ok: stop('git ' + ' '.join(a) + '\n' + r.stderr.strip())
    return r.stdout.strip() if not ok else r.returncode == 0
def num(v):
    if not re.fullmatch(r'\d+\.\d+\.\d+', v): stop(v + ' is not a version like 1.2.0')
    return tuple(map(int, v.split('.')))
def versions():
    """version > commit. A version is the commit "Release 1.1.0" on main"""
    found = {(1, 0, 0): FIRST}
    for l in git('log', 'main', '--format=%H %s').splitlines():
        m = re.fullmatch(r'(\w+) Release (\d+\.\d+\.\d+)', l)
        if m: found.setdefault(num(m[2]), m[1])
    return found
def swap(t, a, b):
    if t.count(a) != 1: stop(f'expected one time, found {t.count(a)}: {a[:80]}')
    return t.replace(a, b)


def check(v=None):
    page = (ROOT / 'index.html').read_text()
    m = re.search(r"const VERSION='([\d.]+)'", page)
    if not m: stop('VERSION is missing in index.html')
    if v and m[1] != v: stop(f'index.html says {m[1]}, not {v}')
    log = (ROOT / 'CHANGELOG.md').read_text()
    if v and not re.search(rf'^## {re.escape(v)} - \d{{4}}-\d\d-\d\d$', log, re.M): stop(f'CHANGELOG.md has no part "## {v} - date"')
    if v and not re.search(rf'^\| {re.escape(v)} \| \d{{4}}-\d\d-\d\d \| \d+ \| `[0-9a-f]{{7,}}` \|$', log, re.M): stop(f'CHANGELOG.md has no complete table row for {v}')
    if "window.TEAM_ENV = 'live'" not in (ROOT / 'config.js').read_text(): stop('config.js is not the live one')
    if "const ENV = 'live'" not in (ROOT / 'apps-script/team-script-live.gs').read_text(): stop('the team script is not the live one')
    code = {'guide.js': (ROOT / 'guide.js').read_text(), 'sw.js': (ROOT / 'sw.js').read_text(), 'team script': (ROOT / 'apps-script/team-script-live.gs').read_text()}
    for f in ('index.html', 'stock/index.html'):
        code[f] = '\n;\n'.join(re.findall(r'<script>(.*?)</script>', (ROOT / f).read_text(), re.S))
    for f, t in code.items():
        r = subprocess.run(['node', '--check', '-'], input=t, capture_output=True, text=True)
        if r.returncode: stop(f'{f} has a mistake\n{r.stderr[:600]}')
    print('OK, version', m[1])


def staging(out, stock=None):
    out = pathlib.Path(out).resolve()
    if 'team-staging' not in git('-C', str(out), 'remote', 'get-url', 'origin'): stop(f'{out} is not the repository team-staging')
    check()
    for p in PAGE:
        if p == 'apps-script': continue
        s, d = ROOT / p, out / p
        if s.is_dir(): shutil.copytree(s, d, dirs_exist_ok=True)
        else: shutil.copy(s, d)
    cfg = (ROOT / 'tools/staging/config.js').read_text()
    (out / 'config.js').write_text(cfg)
    (out / 'stock/config.js').write_text((ROOT / 'tools/staging/stock-config.js').read_text())
    t = (out / 'index.html').read_text()
    (out / 'index.html').write_text(re.sub(r'config\.js\?v=\w+', 'config.js?v=' + hashlib.sha1(cfg.encode()).hexdigest()[:8], t))
    bar = '<style>body::before{content:"STAGING. For testing only, nothing here is real.";display:block;background:#ffb020;color:#000;text-align:center;font:700 14px/1.4 Inter,Arial,sans-serif;padding:6px 12px}</style>\n</head>'
    p = out / 'stock/index.html'; p.write_text(swap(p.read_text(), '</head>', bar))
    p = out / 'manifest.webmanifest'; p.write_text(swap(swap(p.read_text(), '"mathyo tyres team"', '"mathyo tyres team STAGING"'), '"mathyo team"', '"STAGING"'))
    g = (ROOT / 'apps-script/team-script-live.gs').read_text()
    (out / 'apps-script/team-script-staging.gs').write_text(swap(swap(swap(g, "const ENV = 'live'", "const ENV = 'staging'"), LIVE_SHEET, STAGING_SHEET), "const CHECKER = 'Emil'", "const CHECKER = 'Test Admin'"))
    if stock: (out / 'apps-script/stock-script-staging.gs').write_text(swap((pathlib.Path(stock) / 'apps-script/Code.gs').read_text(), LIVE_SHEET, STAGING_SHEET))
    live = re.findall(r'macros/s/([\w-]+)/exec', (ROOT / 'config.js').read_text()) + [LIVE_SHEET]
    for f in out.rglob('*'):
        if '.git' in f.parts or f.suffix not in ('.html', '.js', '.gs', '.webmanifest'): continue
        if any(x in f.read_text() for x in live): stop(f'{f} points to live. Do not push it')
    print('Staging files are ready in', out)


def clean():
    if git('status', '--porcelain'): stop('there are changes that are not committed')
    git('fetch', '-q', 'origin')
    for b in ('main', 'next'):
        if not git('rev-parse', '-q', '--verify', b, ok=True): git('branch', b, 'origin/' + b)
        if not git('merge-base', '--is-ancestor', 'origin/' + b, b, ok=True): stop(f'{b} is behind GitHub. Pull first')


def release(v, fix=False):
    clean()
    if num(v) <= max(versions()): stop(f'{v} is not higher than the last version')
    if fix:
        git('checkout', '-q', 'main'); check(v); git('commit', '-q', '--allow-empty', '-m', 'Release ' + v)
        git('checkout', '-q', 'next')
        if not git('merge', '-q', '--no-edit', 'main', ok=True):
            stop(f'{v} is ready on main. Now solve the conflicts on next, commit, and push main and next')
    else:
        if not git('merge-base', '--is-ancestor', 'main', 'next', ok=True): stop('main has something that next does not have. Merge main into next first')
        git('checkout', '-q', 'next'); check(v)
        c = git('commit-tree', 'next^{tree}', '-p', 'main', '-p', 'next', '-m', 'Release ' + v)
        git('checkout', '-q', 'main'); git('merge', '-q', '--ff-only', c)
        git('checkout', '-q', 'next'); git('merge', '-q', '--ff-only', 'main')
    print(f'Ready. To put it live:\n  git push --atomic origin main next')


def rollback(v):
    clean()
    c = versions().get(num(v)) or stop(f'there is no version {v}')
    git('checkout', '-q', 'main')
    git('rm', '-rq', '--', *[p for p in PAGE if (ROOT / p).exists()])
    git('checkout', c, '--', *[p for p in PAGE if git('cat-file', '-e', f'{c}:{p}', ok=True)])
    if not git('status', '--porcelain'): stop(f'live is already {v}')
    line = f'- {datetime.date.today()}: live went back to {v}'
    def note():
        p = ROOT / 'CHANGELOG.md'; t = p.read_text()
        p.write_text(t.replace('## Rollbacks\n\nNone.', '## Rollbacks\n\n' + line) if '## Rollbacks\n\nNone.' in t else swap(t, '## Rollbacks\n\n', '## Rollbacks\n\n' + line + '\n')); git('add', 'CHANGELOG.md')
    note(); git('commit', '-qm', 'Roll back to ' + v)
    # next keeps the newer work, and knows about the rollback
    git('checkout', '-q', 'next'); git('merge', '-q', '-s', 'ours', '--no-commit', 'main'); note(); git('commit', '-qm', f'Live went back to {v}, next keeps the newer work')
    print(f'Ready. To put it live:\n  git push --atomic origin main next\nThen put back the scripts that belong to {v}, see the table in CHANGELOG.md')


if __name__ == '__main__':
    a = sys.argv[1:]; f = '--fix' in a; a = [x for x in a if x != '--fix']
    if a[:1] == ['check'] and len(a) < 3: check(*a[1:])
    elif a[:1] == ['staging'] and len(a) in (2, 3): staging(*a[1:])
    elif a[:1] == ['release'] and len(a) == 2: release(a[1], f)
    elif a[:1] == ['rollback'] and len(a) == 2: rollback(a[1])
    else: sys.exit(__doc__)
