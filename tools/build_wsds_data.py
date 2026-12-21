#!/usr/bin/env python3
"""Regenerate the WSDS sections of the token and icon tabs.

Reads a local checkout of design-system (tokens) and design-components (icon set)
and rewrites assets/tokens-wsds-data.js and assets/icons-wsds-data.js.

    python3 tools/build_wsds_data.py --design-system ../design-system --components ../design-components

Run it after every WSDS release, then bump the ?v= query of both scripts in index.html
(the script does this itself) and commit the result.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
THEME_NAMES = {
    'reading-light': 'Reading Light', 'learning-light': 'Learning Light', 'document-light': 'Document Light',
    'classic-card': 'Classic Card', 'military-dark': 'Military Dark', 'terminal-dark': 'Terminal Dark',
    'e-ink': 'E Ink', 'high-contrast': 'High Contrast',
}
LAYOUT = [('구역 사이', 'section-gap'), ('화면 여백(좁은 폭)', 'page-margin-compact'), ('화면 여백(넓은 폭)', 'page-margin-expanded'),
          ('컨트롤 작게', 'control-height-sm'), ('컨트롤', 'control-height'), ('컨트롤 크게', 'control-height-lg'),
          ('터치 영역', 'touch-target'), ('창 폭 medium', 'breakpoint-medium'), ('창 폭 expanded', 'breakpoint-expanded'),
          ('창 폭 large', 'breakpoint-large'), ('본문 최대 폭', 'container-max')]
TYPE = [('display', 'display-size', 'title-weight', 'heading-line-height'), ('title', 'title-size', 'title-weight', 'heading-line-height'),
        ('heading', 'heading-size', 'heading-weight', 'heading-line-height'), ('body-lg', 'body-lg-size', 'body-weight', 'body-line-height'),
        ('body', 'body-size', 'body-weight', 'body-line-height'), ('label', 'label-size', 'label-weight', 'compact-line-height'),
        ('caption', 'caption-size', 'body-weight', 'compact-line-height')]


def hex_color(value):
    r, g, b = (round(c * 255) for c in value['components'])
    a = value.get('alpha', 1)
    return f'#{r:02x}{g:02x}{b:02x}' + ('' if a == 1 else f'{round(a * 255):02x}')


def plain(value):
    if isinstance(value, dict) and 'unit' in value:
        return value['value']
    return value


def tokens(ds: Path):
    sys.path.insert(0, str(ds / 'scripts'))
    from token_tools import load_repository  # type: ignore
    base, themes = load_repository(ds)
    version = (ds / 'VERSION').read_text(encoding='utf-8').strip()
    order = [t for t in THEME_NAMES if t in themes] + sorted(set(themes) - set(THEME_NAMES))
    roles = [k[len('semantic.color.'):] for k in base if k.startswith('semantic.color.')]
    out_themes = [{'id': t, 'name': THEME_NAMES.get(t, t), 'c': {r: hex_color(themes[t]['values']['semantic.color.' + r]) for r in roles}} for t in order]
    v = themes['reading-light']['values']
    has = lambda k: ('semantic.' + k) in v
    px = lambda k: plain(v['semantic.' + k])
    data = {
        'version': version,
        'themes': out_themes,
        'gap': [{'n': k, 'px': px('layout.gap-' + k), 'v': 'semantic.layout.gap-' + k} for k in ('xs', 'sm', 'md', 'lg', 'xl') if has('layout.gap-' + k)],
        'padding': [{'n': n, 'px': px('layout.' + k), 'v': 'semantic.layout.' + k}
                    for n, k in (('sm', 'padding-sm'), ('md', 'padding-md'), ('기본', 'space'), ('lg', 'padding-lg'), ('xl', 'padding-xl')) if has('layout.' + k)],
        'layout': [{'n': n, 'px': px('layout.' + k), 'v': 'semantic.layout.' + k} for n, k in LAYOUT if has('layout.' + k)],
        'icon': [{'n': k, 'px': px('layout.icon-' + k), 'v': 'semantic.layout.icon-' + k} for k in ('xs', 'sm', 'md', 'lg', 'xl') if has('layout.icon-' + k)],
        'radius': [{'n': n, 'px': px('layout.' + k), 'v': 'semantic.layout.' + k}
                   for n, k in (('sm', 'radius-sm'), ('기본', 'radius'), ('lg', 'radius-lg'), ('pill', 'radius-pill')) if has('layout.' + k)],
        'type': [{'n': n, 'px': px('typography.' + s), 'w': v['semantic.typography.' + w], 'lh': v['semantic.typography.' + lh], 'v': 'semantic.typography.' + s}
                 for n, s, w, lh in TYPE if has('typography.' + s)],
        'material': [{'n': k[len('semantic.material.'):], 'v': k, 'by': {t: plain(themes[t]['values'][k]) for t in order}}
                     for k in sorted(base) if k.startswith('semantic.material.')],
        'counts': {'tokens': len(base), 'components': len(list((ds / 'tokens' / 'components').glob('*.json')))},
    }
    return data


def icons(dc: Path):
    src = (dc / 'src/kit/icons.generated.ts').read_text(encoding='utf-8')
    paths = {m[0]: (m[1], m[2]) for m in re.findall(r'  "([a-z0-9_]+)": \["([^"]+)", "([^"]+)"\]', src)}
    fd = (dc / 'src/kit/common/Foundations.tsx').read_text(encoding='utf-8')
    block = fd[fd.index('const ICON_GROUPS'):fd.index('const SIZES')]
    parts = re.split(r"\[\s*'([^']+)',\s*\[", block)[1:]
    groups = [(parts[i], re.findall(r"'([a-z0-9_]+)'", parts[i + 1])) for i in range(0, len(parts), 2)]
    old = ROOT / 'assets/icons-wsds-data.js'
    ko = {}
    if old.exists():
        text = old.read_text(encoding='utf-8')
        for _, items in json.loads(text[text.index('= ') + 2:].rstrip().rstrip(';')):
            for item in items:
                if len(item) > 3:
                    ko[item[0]] = item[3]
    return [[g, [[n, *paths[n], ko.get(n, n)] for n in names]] for g, names in groups]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--design-system', type=Path, required=True)
    ap.add_argument('--components', type=Path, required=True)
    a = ap.parse_args()
    data = tokens(a.design_system.resolve())
    (ROOT / 'assets/tokens-wsds-data.js').write_text(
        '/* WSDS 토큰 — design-system tokens/ 에서 tools/build_wsds_data.py 로 생성. 손으로 고치지 않는다. */\nwindow.TOKENS_WSDS = '
        + json.dumps(data, ensure_ascii=False) + ';\n', encoding='utf-8')
    ic = icons(a.components.resolve())
    (ROOT / 'assets/icons-wsds-data.js').write_text(
        '/* WSDS 기본 아이콘 어휘 — Google Material Symbols Outlined 400 (Apache License 2.0). tools/build_wsds_data.py 로 생성. '
        '[묶음, [[이름, 외곽선 path, 채움 path, 한글 뜻]]], viewBox 0 -960 960 960. */\nwindow.WSDS_ICONS = ' + json.dumps(ic, ensure_ascii=False) + ';\n',
        encoding='utf-8')
    stamp = 'wsds' + data['version'].replace('.', '')
    html = ROOT / 'index.html'
    s = html.read_text(encoding='utf-8')
    s = re.sub(r'(assets/(?:tokens|icons)-wsds-data\.js\?v=)[0-9a-z]+', r'\g<1>' + stamp, s)
    html.write_text(s, encoding='utf-8')
    print(f"WSDS {data['version']}: {len(data['themes'])} themes, {data['counts']['tokens']} tokens, "
          f"{sum(len(i) for _, i in ic)} icons")


if __name__ == '__main__':
    main()
