"""Rebuild uQfed.min.css from uQfed.css.

The settings block stays readable; everything below the END OF SETTINGS line has
its comments and spare whitespace removed.

    uv run python tools/build.py        (or: python3 tools/build.py)
"""
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
MARKER = "/* ==================== END OF SETTINGS ==================== */"

source = (ROOT / "uQfed.css").read_text(encoding="utf-8")
head, marker, body = source.partition(MARKER)
if not marker:
    raise SystemExit("END OF SETTINGS line not found")

body = re.sub(r"/\*.*?\*/", "", body, flags=re.S)
# keep quoted strings as they are; squeeze everything else
parts = re.split(r'("(?:[^"\\]|\\.)*")', body)
for i in range(0, len(parts), 2):
    text = re.sub(r"\s+", " ", parts[i])
    text = re.sub(r"\s*([{};,>])\s*", r"\1", text)
    text = re.sub(r":\s+", ":", text)
    text = text.replace(";}", "}")
    parts[i] = text
body = "".join(parts).strip()

out = ROOT / "uQfed.min.css"
out.write_text(head + marker + "\n" + body + "\n", encoding="utf-8")
print(f"{out.name}: {out.stat().st_size} bytes (source {len(source.encode())} bytes)")
