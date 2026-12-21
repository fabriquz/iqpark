#!/usr/bin/env bash
# Sunucuya gidecek dosyaları dist/ içinde toplar: yalnız vercel.json'da yayınlanan sayfalar.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf dist
python3 -c "import json; [print(r['destination'].lstrip('/')) for r in json.load(open('vercel.json'))['rewrites']]" |
while read -r f; do mkdir -p "dist/$(dirname "$f")"; cp "$f" "dist/$f"; done
git rev-parse HEAD > dist/.surum
