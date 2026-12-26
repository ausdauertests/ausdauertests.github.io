#!/bin/bash
# Liefert den Stand von gh-io an Infomaniak. Aufruf: liefern.sh <quelle> <ziel>  (ziel: ordner oder user@host:pfad)
# Zuerst Programmteile und Medien, dann die Seiten: so zeigt nie eine neue Seite auf fehlende Dateien.
set -euo pipefail
Q=${1%/}; Z=${2%/}
[ -s "$Q/index.html" ] && [ -s "$Q/sw.js" ] && [ "$(find "$Q" -path "$Q/.git" -prune -o -type f -print | wc -l)" -gt 3000 ] || { echo "Quelle unvollständig, nichts geliefert"; exit 1; }
cp "$Q/.github/htaccess.txt" "$Q/.htaccess"
R=(rsync -rlcz --timeout=120 --chmod=D755,F644 --exclude=/.git --exclude=/.github --exclude=/CNAME --exclude=/.nojekyll --exclude=/.gitignore)
"${R[@]}" --exclude='/*.html' --exclude=/sw.js --exclude=/wartung.json "$Q/" "$Z/"
"${R[@]}" --delete-after --max-delete=1500 --filter='P /.well-known/acme-challenge/' --filter='P /.user.ini' --filter='P /media/ueb/' --filter='P /media/ueb/gv/***' "$Q/" "$Z/"
echo "geliefert"
