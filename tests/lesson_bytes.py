"""Measure compressed index, book, lesson pack and chapter script on every direct link.

This isolates the files affected by the placement of teaching materials. Use
first_load.py to include fonts, images and 3D code and to measure network times.
"""
import argparse
from functools import lru_cache
import gzip
import json
from pathlib import Path
import re
from statistics import median


def inspect(root):
    html = (root/'index.html').read_text()
    book = re.search(r'src="(assets/book-[a-f0-9]+\.js)"', html)[1]
    hints = re.search(r'<script id="preload">([\s\S]+?)</script>', html)[1]

    def values(key):
        return json.loads(re.search(r'const '+key+r'=(\[.*\])', hints)[1])

    @lru_cache(maxsize=None)
    def size(file):
        path = (root / file).resolve()
        if root not in path.parents or not path.is_file():
            raise ValueError(file)
        return len(gzip.compress(path.read_bytes(), compresslevel=6, mtime=0))

    packs, chapters = values('files'), values('dictionaries')
    by_id, chapter_of = values('byId'), values('chapters')
    assert len(by_id) == len(chapter_of)
    common = size('index.html') + size(book)
    totals = {}
    for i, pack in enumerate(by_id):
        if pack is None:
            continue
        totals[i] = common + size(packs[pack]) + size(chapters[chapter_of[i]])
    assert len(totals) == 768
    return dict(index=size('index.html'), book=size(book), packs=len(packs),
                chapters=len(chapters), lessons=totals)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--current', type=Path, default=Path('public'))
    parser.add_argument('--baseline', type=Path, help='previous public directory')
    parser.add_argument('--json', action='store_true', help='print full data for each lesson ID')
    args = parser.parse_args()
    data = {}
    if args.baseline:
        data['before'] = inspect(args.baseline.resolve())
    data['after'] = inspect(args.current.resolve())
    if args.json:
        print(json.dumps(data, indent=2))
        return
    for name, entry in data.items():
        print(name, 'index.html', entry['index'], 'book.js', entry['book'],
              'packs', entry['packs'], 'chapters', entry['chapters'],
              'lessons', len(entry['lessons']), 'median bytes', median(entry['lessons'].values()))
    if args.baseline:
        a, b = data['before']['lessons'], data['after']['lessons']
        assert a.keys() == b.keys()
        saved = [a[i]-b[i] for i in a]
        print('Fewer bytes for', sum(x > 0 for x in saved), 'lessons')
        print('Bytes saved per lesson (min / median / max)', min(saved), median(saved), max(saved))


if __name__ == '__main__':
    main()
