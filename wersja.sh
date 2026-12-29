#!/bin/sh
# Uruchom przed każdą publikacją: nadaje plikom numer wersji, żeby telefony nie pokazywały starych,
# i wpisuje do sw.js listę plików zapisywanych w telefonie.
cd "$(dirname "$0")" || exit 1
w=$( { find css js img font vendor manifest.webmanifest -type f | LC_ALL=C sort | while read -r p; do echo "$p"; cat "$p"; done
  sed '1,2d' sw.js; sed -E 's/\?v=[0-9a-f]+//g; s/(data-wersja=")[0-9a-f]*/\1/' index.html; } | sha256sum | cut -c1-10)
sed -i -E "s/((src|href)=\"(js|css)\/[a-z-]+\.(js|css))(\?v=[0-9a-f]+)?\"/\1?v=$w\"/g; s/data-wersja=\"[0-9a-f]*\"/data-wersja=\"$w\"/" index.html
lista=$( { echo '"./"'; find css js -type f | LC_ALL=C sort | sed "s/.*/\"&?v=$w\"/"; find img font vendor manifest.webmanifest -type f ! -name LICENSE | LC_ALL=C sort | sed 's/.*/"&"/'; } | paste -sd, -)
{ printf 'const WERSJA = "%s";\nconst PLIKI = [%s];\n' "$w" "$lista"; sed '1,2d' sw.js; } > sw.tmp && mv sw.tmp sw.js
printf %s "$w" > wersja.txt
echo "$w"
