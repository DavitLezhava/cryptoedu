import re
from pathlib import Path

SRC = Path(__file__).parent.parent / "frontend" / "src"
OUT = Path(__file__).parent / "translations" / "messages.pot"

pattern = re.compile(r'\bt\(\s*["\']([^"\']+)["\']\s*\)')
keys = set()

for f in SRC.rglob("*.ts*"):
    if "node_modules" in f.parts:
        continue
    keys.update(pattern.findall(f.read_text(encoding="utf-8")))

lines = [
    'msgid ""',
    'msgstr ""',
    '"Content-Type: text/plain; charset=utf-8\\n"',
    "",
]
for k in sorted(keys):
    lines += [f'msgid "{k}"', 'msgstr ""', ""]

OUT.write_text("\n".join(lines), encoding="utf-8")
print(f"Found {len(keys)} keys")
for k in sorted(keys):
    print(k)