#!/bin/sh
# Turn `expo export --platform web` output (dist/) into an artifact-ready folder (publish/).
set -e
rm -rf /home/user/publish && mkdir -p /home/user/publish/app
cd /home/user/faith-app/dist
cp -r assets /home/user/publish/assets
cp _expo/static/js/web/index-*.js /home/user/publish/app/bundle.js
sed -i 's#"/assets/#"./assets/#g' /home/user/publish/app/bundle.js
python3 - <<'PY'
s=open('/home/user/faith-app/dist/index.html').read()
s=s.replace('<!doctype html>','<!DOCTYPE html>',1)
s=s.replace('<title>faith-app</title>','<title>Rosary Hours and Salah Circle prototype</title>\n    <meta name="claude:search" content="A tappable phone app prototype with two faith editions: a Catholic daily prayer companion with rosary counter, Lent planner and saint of the day, and a Muslim prayer companion with five daily prayer times, qibla, dhikr counter and Ramadan tracker. Ivory pages with gilded botanical artwork inside a phone frame. Similar to a prayer tracker or habit app." />')
import re
s=s.replace('<link rel="icon" href="/favicon.ico"/>','')
s=re.sub(r'src="/_expo/static/js/web/index-[a-f0-9]+\.js"','src="app/bundle.js"',s)
open('/home/user/publish/index.html','w').write(s)
PY
