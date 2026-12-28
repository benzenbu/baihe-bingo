#!/usr/bin/env python3
"""Extract the 52shuku catalog bundle and emit compact runtime JSON."""

from __future__ import annotations

import gzip
import json
import re
import tarfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "data"
SYN_DIR = OUT / "syn"
BUNDLE_CANDIDATES = [
    Path("/cursor/stores/bot/bundle-catalog.tar.gz"),
    Path("/cursor/stores/store-c98576ee-2358-4f3c-ac4f-5e9a36ba9804/bundle-catalog.tar.gz"),
    ROOT / "bundle-catalog.tar.gz",
]
EXTRACT_DIR = Path("/tmp/baihe-catalog")
CHUNK_COUNT = 20
EPOCH = date(2015, 1, 1)
STATUS_MAP = {
    "Tamat": 0,
    "Tamat + cerita sampingan": 1,
    "Cerita sampingan": 2,
}


def find_bundle() -> Path:
    for path in BUNDLE_CANDIDATES:
        if path.exists():
            return path
    raise FileNotFoundError("Dataset bundle not found in known locations")


def extract_bundle(bundle: Path) -> Path:
    EXTRACT_DIR.mkdir(parents=True, exist_ok=True)
    with tarfile.open(bundle, "r:gz") as tar:
        tar.extractall(EXTRACT_DIR)
    data_dir = EXTRACT_DIR / "data"
    if not (data_dir / "novels.json").exists():
        raise FileNotFoundError("novels.json missing after extract")
    return data_dir


def first_sentence(text: str, limit: int = 92) -> str:
    text = re.sub(r"\s+", " ", (text or "").strip())
    if not text:
        return ""
    cut = text
    for sep in (". ", "! ", "? ", "。"):
        idx = text.find(sep)
        if 20 <= idx <= limit:
            cut = text[: idx + 1].strip()
            break
    if len(cut) > limit:
        cut = cut[: limit - 1].rstrip() + "…"
    return cut


def short_author(author_ref: str, author_zh: str) -> str:
    raw = (author_ref or author_zh or "Anonim").strip()
    cleaned = re.sub(r"\s*\([^)]*\)", "", raw).strip()
    return cleaned or raw


def ymd_to_days(value: str) -> int:
    try:
        y, m, d = (value or "1970-01-01").split("-")
        return (date(int(y), int(m), int(d)) - EPOCH).days
    except Exception:
        return 0


def dump_json(path: Path, payload) -> int:
    path.parent.mkdir(parents=True, exist_ok=True)
    raw = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
    path.write_bytes(raw)
    return len(raw)


def gz_size(path: Path) -> int:
    return len(gzip.compress(path.read_bytes(), compresslevel=9))


def main() -> None:
    bundle = find_bundle()
    data_dir = extract_bundle(bundle)

    novels = json.loads((data_dir / "novels.json").read_text(encoding="utf-8"))
    taxonomy = json.loads((data_dir / "taxonomy.json").read_text(encoding="utf-8"))
    shelf_index = json.loads((data_dir / "shelf_index.json").read_text(encoding="utf-8"))
    stats = json.loads((data_dir / "stats.json").read_text(encoding="utf-8"))

    if len(novels) != 10205:
        raise SystemExit(f"Expected 10205 novels, got {len(novels)}")

    urls = [n["url"] for n in novels]
    if len(set(urls)) != len(urls):
        raise SystemExit("Duplicate URLs remain in novels.json")

    genres: list[str] = []
    genre_ix: dict[str, int] = {}
    tags: list[str] = []
    tag_ix: dict[str, int] = {}
    shelves: list[list] = []
    shelf_ix: dict[str, int] = {}
    sections: list[str] = []
    section_ix: dict[str, int] = {}

    for section in taxonomy:
        short_name = re.sub(r"^Bagian\s+\d+\s+·\s+", "", section["section"])
        if short_name not in section_ix:
            section_ix[short_name] = len(sections)
            sections.append(short_name)

    for slug, meta in shelf_index.items():
        section_name = re.sub(r"^Bagian\s+\d+\s+·\s+", "", meta.get("section") or "")
        if section_name and section_name not in section_ix:
            section_ix[section_name] = len(sections)
            sections.append(section_name)
        label = meta.get("label") or slug
        short = re.sub(r"^Rak\s+\d+\s+·\s+", "", label)
        shelf_ix[slug] = len(shelves)
        shelves.append([short, section_ix.get(section_name, 0), slug])

    def intern(value: str, table: list[str], index: dict[str, int]) -> int:
        if value not in index:
            index[value] = len(table)
            table.append(value)
        return index[value]

    books = []
    teasers = []
    synopses: dict[int, str] = {}
    missing_syn = 0

    novels_sorted = sorted(
        novels,
        key=lambda n: (
            -(n.get("likes") or 0),
            n.get("title_ref") or n.get("title_id") or "",
        ),
    )

    for i, novel in enumerate(novels_sorted):
        title = (novel.get("title_ref") or novel.get("title_id") or "Tanpa judul").strip()
        title_zh = (novel.get("title_zh") or "").strip()
        author = short_author(novel.get("author_ref") or "", novel.get("author_zh") or "")
        genre = (novel.get("genre_ref") or "Lainnya").strip() or "Lainnya"
        tag_list = []
        seen_tags = set()
        for raw in list(novel.get("tags_ref") or []) + list(novel.get("tags_id") or []):
            label = str(raw).strip()
            key = label.lower()
            if label and key not in seen_tags:
                seen_tags.add(key)
                tag_list.append(label)
        tag_ids = [intern(t, tags, tag_ix) for t in tag_list]
        shelf_ids = [shelf_ix[s] for s in (novel.get("shelves") or []) if s in shelf_ix]
        url = novel.get("url") or ""
        path = url.replace("https://www.52shuku.net", "")
        syn = (novel.get("synopsis_id_long") or "").strip()
        if not syn:
            missing_syn += 1
            syn = (novel.get("synopsis_id_short") or "").strip()
        synopses[i] = syn
        teasers.append(first_sentence(syn))
        books.append(
            [
                title,
                title_zh,
                author,
                int(novel.get("pages") or 0),
                int(novel.get("likes") or 0),
                STATUS_MAP.get(novel.get("status") or "", 0),
                intern(genre, genres, genre_ix),
                tag_ids,
                shelf_ids,
                path,
                ymd_to_days(novel.get("date") or ""),
            ]
        )

    if missing_syn:
        raise SystemExit(f"{missing_syn} novels missing synopsis_id_long")

    chunk_size = (len(books) + CHUNK_COUNT - 1) // CHUNK_COUNT
    SYN_DIR.mkdir(parents=True, exist_ok=True)
    for old in SYN_DIR.glob("chunk-*.json"):
        old.unlink()

    syn_sizes = []
    for c in range(CHUNK_COUNT):
        start = c * chunk_size
        end = min(len(books), start + chunk_size)
        chunk = {str(i): synopses[i] for i in range(start, end)}
        syn_sizes.append(dump_json(SYN_DIR / f"chunk-{c:02d}.json", chunk))

    index = {
        "n": len(books),
        "chunkSize": chunk_size,
        "chunks": CHUNK_COUNT,
        "urlPrefix": "https://www.52shuku.net",
        "epoch": "2015-01-01",
        "genres": genres,
        "tags": tags,
        "sections": sections,
        "shelves": shelves,
        "books": books,
    }
    dump_json(OUT / "index.json", index)
    dump_json(OUT / "teasers.json", teasers)

    home = []
    for i in range(24):
        b = books[i]
        home.append(
            {
                "id": i,
                "t": b[0],
                "z": b[1],
                "a": b[2],
                "p": b[3],
                "l": b[4],
                "s": b[5],
                "g": genres[b[6]],
                "tg": [tags[t] for t in b[7][:8]],
                "u": b[9],
                "e": teasers[i],
            }
        )
    dump_json(OUT / "home.json", {"n": len(books), "books": home})
    dump_json(
        OUT / "meta.json",
        {
            "unique_novels": len(books),
            "sections": len(sections),
            "shelves": len(shelves),
            "stats": stats,
        },
    )

    print(f"novels: {len(books)}")
    for name in ("home.json", "index.json", "teasers.json", "meta.json"):
        path = OUT / name
        print(
            f"{name}: {path.stat().st_size/1024:.1f} KB, gzip {gz_size(path)/1024:.1f} KB"
        )
    print(f"genres {len(genres)} tags {len(tags)} shelves {len(shelves)} sections {len(sections)}")
    print(f"chunkSize {chunk_size}")
    print(f"syn chunks: min {min(syn_sizes)} max {max(syn_sizes)} total {sum(syn_sizes)}")


if __name__ == "__main__":
    main()
