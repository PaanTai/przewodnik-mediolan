#!/bin/sh
# Uruchom przed każdą publikacją: nadaje plikom numer wersji, żeby telefony nie pokazywały starych.
cd "$(dirname "$0")" || exit 1
w=$( { cat css/*.css js/*.js; sed -E 's/\?v=[0-9a-f]+//g; s/(data-wersja=")[0-9a-f]*/\1/' index.html; } | sha256sum | cut -c1-10)
sed -i -E "s/((src|href)=\"(js|css)\/[a-z-]+\.(js|css))(\?v=[0-9a-f]+)?\"/\1?v=$w\"/g; s/data-wersja=\"[0-9a-f]*\"/data-wersja=\"$w\"/" index.html
printf %s "$w" > wersja.txt
echo "$w"
