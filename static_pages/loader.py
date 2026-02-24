import json
from pathlib import Path

CONTENTS_DIR = Path(__file__).resolve().parent / 'Contents'

with open(CONTENTS_DIR / 'all_pages.json', encoding='utf-8') as f:
    ALL_PAGES = json.load(f)

PAGES_BY_ID = {p['id']: p for p in ALL_PAGES}

NAV_TREE = {}
for page in ALL_PAGES:
    node = NAV_TREE
    nav = page['nav']
    for segment in nav[:-1]:
        existing = node.get(segment)
        if isinstance(existing, str):
            node[segment] = {'selfurl': existing}
        node = node.setdefault(segment, {})
    leaf = nav[-1]
    existing = node.get(leaf)
    if isinstance(existing, dict):
        existing['selfurl'] = page['url']
    else:
        node[leaf] = page['url']
