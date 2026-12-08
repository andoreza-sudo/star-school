#!/usr/bin/env python3
"""The marketing website at https://whistlestoplearning.com/ (the site/ folder, Vercel "Project B", Root Directory site).

    python3 tools/site.py          write the pages, site.css, sitemap.xml and robots.txt into site/ (tools/build.py runs this too)
    python3 tools/site.py --img    also turn the app screenshots of tools/site-shots.js (tools/out/site-raw/) into site/img/

The pages are plain static HTML and CSS: no script runs on them (the only <script> is the structured data, type application/ld+json),
nothing loads from another site, no cookies, no analytics, no forms. Edit the words and the settings here, then run the build; the
files in site/ are generated (test.js checks they are up to date).
"""

# ============================== SETTINGS (the owner may change these) ==============================
SITE = {
    # True while the Google Play listing is not public: every button says "Coming soon to Google Play" and offers a "Notify me"
    # e-mail instead of a link to Google Play. Set it to False the day the listing is public, then run python3 tools/build.py.
    'PRE_LAUNCH': True,
    # where "Get it on Google Play" goes (the Play listing; PLAY.PKG in src/js/03-play.js is the package name)
    'BUY_URL': 'https://play.google.com/store/apps/details?id=com.whistlestoplearning.app',
    # the price shown on the site ('' shows no amount, only "one-time purchase"). Google Play shows the real price in each country.
    'PRICE': '$9.99',
    # a short line under the price ('' for none). Remove it (and change PRICE if it changes) when the launch price ends.
    'PRICE_NOTE': 'Launch price until January 31, 2027.',
    # owner decision 2026-12-08: a quieter second link "Try a free sample in your browser". Turn on (True) only once the web version
    # at app.whistlestoplearning.com is locked to the same free sample as the Play app.
    'TRY_WEB': False,
    'TRY_URL': 'https://app.whistlestoplearning.com/',
    # the contact address (also the "Notify me" address)
    'EMAIL': 'hello@whistlestoplearning.com',
    # the site's own address (canonical links, Open Graph, sitemap)
    'BASE': 'https://whistlestoplearning.com/',
}
# The official "Get it on Google Play" badge: Google's badge image may only be used as Google provides it. When the listing is public,
# download the English badge from Google's badge page (play.google.com/intl/en_us/badges) and save it as site/img/google-play-badge.png;
# the build then shows it instead of the text button (with Google's trademark line in the footer). Without the file: a text button.
# ===================================================================================================

import html
import json
import os
import shutil
import sys
from urllib.parse import quote

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
OUT = os.environ.get('SITE_OUT') or os.path.join(ROOT, 'site')  # SITE_OUT: test.js writes a fresh copy elsewhere to compare
RAW = os.path.join(ROOT, 'tools', 'out', 'site-raw')
BADGE = 'img/google-play-badge.png'

e = html.escape


def mailto(subject):
    return 'mailto:' + SITE['EMAIL'] + '?subject=' + quote(subject)


NOTIFY_PLAY = mailto('Notify me when Whistlestop is on Google Play')
NOTIFY_IOS = mailto('Notify me when Whistlestop is on iPhone and iPad')


# ---------------------------------------------------------------- pieces
# the logo: the small icon (docs/brand/icon-small.svg) and the wordmark (docs/brand/whistlestop-icon.svg g#word, outlined), as on the
# old information page; the icon's dusk sky is the CSS background of .mk (as UI.logo in the app), so the page has no url()
ICON = ('<svg class="mk" viewBox="0 0 32 32" width="44" height="44" aria-hidden="true">'
        '<rect x="13.2" y="3.6" width="5.6" height="5" fill="#3A3F5C"/>'
        '<rect x="12" y="2.2" width="8" height="2.6" rx="1" fill="#F5A800" stroke="#1F2440" stroke-width=".7"/>'
        '<rect x="3.6" y="8.2" width="24.8" height="15" rx="2" fill="#C93030" stroke="#1F2440" stroke-width=".9"/><rect x="24.4" y="9" width="3.6" height="13.8" fill="#8F1D27"/>'
        '<rect x="5.4" y="10" width="3.4" height="3" rx=".8" fill="#FFD23F"/><rect x="23.2" y="10" width="3.4" height="3" rx=".8" fill="#F5A800"/>'
        '<circle cx="16" cy="15.6" r="7.2" fill="#1F2440"/><circle cx="16" cy="16" r="5.6" fill="#3A3F5C"/><circle cx="16" cy="16.4" r="2.6" fill="#FFD23F"/>'
        '<path fill="#C93030" d="M16 14.7L16.5 15.9L17.8 16L16.8 16.9L17.1 18.1L16 17.5L14.9 18.1L15.2 16.9L14.2 16L15.5 15.9Z"/>'
        '<circle cx="16" cy="9.2" r="2.7" fill="#F5A800"/><circle cx="16" cy="9.2" r="1.9" fill="#FFF3A3"/>'
        '<rect x="3.2" y="22.6" width="25.6" height="3.4" rx="1" fill="#C93030" stroke="#1F2440" stroke-width=".9"/>'
        '<circle cx="4.6" cy="24.3" r="1.7" fill="#FFD23F" stroke="#1F2440" stroke-width=".7"/><circle cx="27.4" cy="24.3" r="1.7" fill="#FFD23F" stroke="#1F2440" stroke-width=".7"/>'
        '<path fill="#B4BBD0" stroke="#1F2440" stroke-width=".9" stroke-linejoin="round" d="M7.5 26H24.5L21.2 30.3H10.8Z"/>'
        '<path fill="none" stroke="#1F2440" stroke-width="1" d="M13 26.2L13.8 30.2M16 26.2V30.2M19 26.2L18.2 30.2"/></svg>')

WORD = ('<svg class="word" viewBox="123 17 376 68" width="166" height="30" role="img" aria-label="Whistlestop">'
        '<path class="w1" d="M170.6 69 169.9 64.9 179.3 23.4H189Q188.2 25.3 187.5 27.8Q186.7 30.2 185.4 34.8L175.7 69ZM160.9 23.4 171.8 64.9 171.2 69H165.9L155.1 28.2L152.8 23.4ZM142.8 69 142.1 64.9 152.8 23.4H160.9L158.5 28.2L147.9 69ZM134.6 23.4 144 64.9 143.4 69H138.1L128.5 34.8Q127.3 30.3 126.5 27.8Q125.7 25.2 124.9 23.4ZM203.7 50.9V69H194.9Q194.9 65.2 194.9 61Q194.9 56.7 194.9 52.4Q194.9 48.2 194.9 44.4Q194.9 40.6 194.9 37.8Q194.9 35 194.9 33.7Q194.9 28.7 194.9 24.8Q194.8 21 194.5 19H203.7Q203.7 22.6 203.7 26.5Q203.7 30.4 203.7 33.9Q203.7 37.4 203.7 39.7Q203.7 42.1 203.7 42.4Q206 39.5 209.3 38Q212.5 36.5 215.9 36.5Q225.4 36.5 225.4 49.5Q225.4 50.9 225.4 53.2Q225.4 55.6 225.4 58.3Q225.4 61.1 225.4 63.9Q225.4 66.7 225.4 69H216.7Q216.7 66.9 216.7 64.4Q216.7 61.9 216.7 59.5Q216.7 57 216.7 55Q216.7 53 216.7 51.8Q216.7 47.2 215.5 45.7Q214.3 44.2 211.8 44.2Q210 44.2 208.4 45.2Q206.7 46.2 205.5 47.7Q204.2 49.2 203.7 50.9ZM234.5 37.1H243.7Q243.7 39.5 243.7 42.1Q243.7 44.8 243.7 47.3Q243.7 49.8 243.7 51.6Q243.7 53.4 243.7 54.2Q243.7 56.2 243.8 59Q243.8 61.9 244 64.6Q244.1 67.3 244.3 69H234.9Q234.9 66.8 234.9 63.7Q234.9 60.7 234.9 57.7Q234.9 54.7 234.9 52.4Q234.9 47.9 234.9 43.7Q234.8 39.6 234.5 37.1ZM277.8 39 276.5 46.3Q274.8 45.4 272.1 44.4Q269.4 43.4 266.2 43.4Q263.4 43.4 262.4 44.3Q261.3 45.2 261.3 46.2Q261.3 46.9 261.8 47.5Q262.2 48 263.5 48.5Q264.8 48.9 267.6 49.5Q270.8 50.1 273.5 51.2Q276.2 52.4 277.9 54.3Q279.5 56.2 279.5 59.2Q279.5 62.2 277.7 64.6Q275.8 67 272.8 68.4Q269.7 69.8 265.9 69.8Q261.7 69.8 258.2 68.7Q254.6 67.6 252.6 66.2L254.3 58.5Q256.6 60.4 260 61.6Q263.3 62.8 266 62.8Q268.2 62.8 269.6 61.9Q271 61 271 59.9Q271 58.6 269.6 57.5Q268.2 56.5 263.7 55.5Q259.2 54.5 256.9 53.2Q254.6 51.8 253.8 50.2Q252.9 48.5 252.9 46.5Q252.9 45.3 253.5 43.7Q254.2 42 255.7 40.4Q257.2 38.7 259.8 37.6Q262.5 36.5 266.5 36.5Q270.3 36.5 273.1 37.3Q275.9 38.1 277.8 39ZM307.4 60.2V67.2Q305.2 68.6 303.2 69.2Q301.1 69.8 299.4 69.8Q296.5 69.8 294 69Q291.6 68.2 290.1 66.2Q288.7 64.2 288.7 60.6Q288.7 52.3 288.7 44.1Q288.7 35.9 288.7 27.8H297.4Q297.4 34.4 297.4 41.1Q297.4 47.8 297.4 54.6Q297.4 58.1 297.8 59.8Q298.2 61.5 299.1 62Q300 62.6 301.4 62.6Q303.7 62.6 307.4 60.2ZM307 43.8H282.8V37.6H307ZM323.8 19V54.2Q323.8 56.2 323.9 59Q324 61.8 324.1 64.6Q324.3 67.3 324.5 69H315.1V33.7Q315.1 24.5 314.5 19ZM361 54.9H337V49.3H353.1Q353.1 46 351.6 44.5Q350.2 43.1 347.4 43.1Q344.1 43.1 342.4 45.4Q340.8 47.7 340.8 53.2Q340.8 58.2 342.8 60.5Q344.8 62.8 348.7 62.8Q351.7 62.8 354.7 62Q357.6 61.3 360.5 59.6L361.2 66.7Q357.8 68.4 354.7 69.1Q351.5 69.8 347.9 69.8Q343.8 69.8 340.2 67.9Q336.6 66.1 334.5 62.5Q332.3 58.8 332.3 53.5Q332.3 48.3 334.2 44.5Q336.1 40.7 339.6 38.6Q343.1 36.5 347.9 36.5Q351.8 36.5 354.4 37.9Q356.9 39.2 358.4 41.5Q359.8 43.8 360.4 46.6Q361 49.4 361 52.4Q361 52.8 361 53.7Q361 54.5 361 54.9Z"/>'
        '<path class="w2" d="M392.4 39 391.2 46.3Q389.5 45.4 386.8 44.4Q384.1 43.4 380.9 43.4Q378.1 43.4 377.1 44.3Q376 45.2 376 46.2Q376 46.9 376.5 47.5Q376.9 48 378.2 48.5Q379.5 48.9 382.3 49.5Q385.5 50.1 388.2 51.2Q390.9 52.4 392.5 54.3Q394.2 56.2 394.2 59.2Q394.2 62.2 392.3 64.6Q390.5 67 387.5 68.4Q384.4 69.8 380.6 69.8Q376.4 69.8 372.8 68.7Q369.3 67.6 367.3 66.2L369 58.5Q371.3 60.4 374.6 61.6Q378 62.8 380.7 62.8Q382.9 62.8 384.3 61.9Q385.7 61 385.7 59.9Q385.7 58.6 384.3 57.5Q382.8 56.5 378.4 55.5Q373.9 54.5 371.6 53.2Q369.3 51.8 368.4 50.2Q367.6 48.5 367.6 46.5Q367.6 45.3 368.2 43.7Q368.8 42 370.4 40.4Q371.9 38.7 374.5 37.6Q377.2 36.5 381.2 36.5Q385 36.5 387.8 37.3Q390.6 38.1 392.4 39ZM422.1 60.2V67.2Q419.9 68.6 417.8 69.2Q415.8 69.8 414.1 69.8Q411.2 69.8 408.7 69Q406.3 68.2 404.8 66.2Q403.4 64.2 403.4 60.6Q403.4 52.3 403.4 44.1Q403.4 35.9 403.4 27.8H412.1Q412.1 34.4 412.1 41.1Q412.1 47.8 412.1 54.6Q412.1 58.1 412.5 59.8Q412.9 61.5 413.8 62Q414.7 62.6 416.1 62.6Q418.3 62.6 422.1 60.2ZM421.7 43.8H397.4V37.6H421.7ZM427 53.2Q427 47.8 429.1 44.1Q431.2 40.3 434.8 38.4Q438.4 36.5 442.6 36.5Q447 36.5 450.4 38.4Q453.8 40.3 455.7 44.1Q457.6 47.8 457.6 53.2Q457.6 58.5 455.5 62.2Q453.3 65.9 449.8 67.9Q446.2 69.8 442 69.8Q437.6 69.8 434.2 67.9Q430.8 65.9 428.9 62.2Q427 58.5 427 53.2ZM435.7 53.2Q435.7 57.6 437.4 60.2Q439.1 62.8 442.3 62.8Q445.3 62.8 447.1 60.2Q448.8 57.6 448.8 53.2Q448.8 48.7 447.2 46.1Q445.5 43.5 442.3 43.5Q439.2 43.5 437.5 46.1Q435.7 48.7 435.7 53.2ZM463.4 37.1H472Q472.3 37.8 472.7 39.2Q473 40.5 473.2 42.4Q475.4 39.8 478.3 38.2Q481.2 36.5 484.6 36.5Q488.1 36.5 490.7 38.5Q493.3 40.6 494.7 44.1Q496.2 47.7 496.2 52.3Q496.2 57.6 494.3 61.5Q492.4 65.5 489.3 67.6Q486.1 69.8 482.2 69.8Q479.8 69.8 477.8 69Q475.9 68.2 473.7 67V73.7Q473.7 77.4 473.9 79.9Q474.1 82.3 474.5 84.3H464.9Q464.9 76.7 464.9 69.1Q464.9 61.5 464.9 53.8Q464.9 48 464.7 43.9Q464.4 39.8 463.4 37.1ZM473.7 50.7V59.6Q476.1 61.4 477.3 62Q478.6 62.6 480.2 62.6Q483.1 62.6 485.2 60.1Q487.4 57.6 487.4 53.2Q487.4 49 485.8 46.5Q484.2 43.9 481.4 43.9Q479.3 43.9 477.2 45.7Q475 47.4 473.7 50.7Z"/>'
        '<path fill="#FFC93C" stroke="#FFC93C" stroke-width="1.6" stroke-linejoin="round" d="M239.4 20.2L241.4 24.9L246.4 25.3L242.6 28.7L243.7 33.6L239.4 31L235 33.6L236.2 28.7L232.4 25.3L237.4 24.9Z"/></svg>')

# small line icons (24 grid, stroke currentColor), drawn for the site
I = {
    'check': '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    'noads': '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 20L20 4"/>',
    'lock': '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 017 0v2.5"/>',
    'offline': '<path d="M2.5 9a14 14 0 0119 0M6 12.5a9 9 0 0112 0M9.5 16a4 4 0 015 0"/><circle cx="12" cy="19.5" r="1"/>',
    'eye': '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M4 20L20 4"/>',
    'user': '<circle cx="12" cy="8" r="4"/><path d="M4.5 20.5c.8-4 3.8-6.5 7.5-6.5s6.7 2.5 7.5 6.5"/>',
    'pin': '<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="14" r="1"/><circle cx="15" cy="14" r="1"/>',
    'kids': '<circle cx="8" cy="8" r="3"/><circle cx="16.5" cy="9" r="2.5"/><path d="M2.5 19.5c.5-3.5 2.8-5.5 5.5-5.5s5 2 5.5 5.5M13.5 15.2c.9-.8 1.9-1.2 3-1.2 2.3 0 4 1.8 4.5 5"/>',
    'book': '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13"/>',
    'bulb': '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z"/>',
    'repeat': '<path d="M4 11a8 8 0 0114-5l2 2M20 4v4h-4M20 13a8 8 0 01-14 5l-2-2M4 20v-4h4"/>',
    'game': '<rect x="2.5" y="7" width="19" height="11" rx="5.5"/><path d="M7.5 10.5v4M5.5 12.5h4"/><circle cx="15.5" cy="11.5" r="1"/><circle cx="18" cy="14" r="1"/>',
    'star': '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8 6.8 19.6l1-5.8-4.3-4.1 5.9-.8z"/>',
    'ear': '<path d="M7 9a5 5 0 0110 0c0 3-2.5 4-3 6.5S12.5 20 10.5 20 7.5 18.5 7.5 17"/><path d="M10 9.5a2 2 0 014 0"/>',
    'hand': '<path d="M8.5 12V5.5a1.5 1.5 0 013 0V11M11.5 10.5V4a1.5 1.5 0 013 0v7M14.5 10.5V6a1.5 1.5 0 013 0v7.5c0 4-2.5 7-6.5 7-3 0-4.5-1.5-6-4.5L3.5 12a1.5 1.5 0 012.5-1.5l2.5 3"/>',
    'chart': '<path d="M4 20V4M4 20h16"/><rect x="7" y="12" width="3" height="5"/><rect x="12" y="8" width="3" height="9"/><rect x="17" y="10" width="3" height="7"/>',
    'clock': '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    'tag': '<path d="M3.5 12.5V4.5a1 1 0 011-1h8l8 8-9 9z"/><circle cx="8.5" cy="8.5" r="1.5"/>',
    'mail': '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    'down': '<path d="M6 9.5l6 6 6-6"/>',
    'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'phone': '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    'save': '<path d="M12 3.5v11M7.5 10l4.5 4.5 4.5-4.5M4.5 15.5v3a2 2 0 002 2h11a2 2 0 002-2v-3"/>',
}


def ico(name, cls='i'):
    return (f'<svg class="{cls}" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{I[name]}</svg>')


# An original illustration for the site: the Whistlestop train (the logo's red engine, from the side) pulling one car per subject.
# Colours are the app's tokens (src/css/00-tokens.css), written out because the file is an <img>.
def train_svg():
    cars = [('#2D6BE4', '#1F4FB8', '1+2'), ('#CD3168', '#A61E4D', 'abc'), ('#17804F', '#0F5F3A', '¡Hola!'), ('#0E7C86', '#0A5A62', '')]
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 200" width="640" height="200">']
    # track
    s.append('<rect x="0" y="176" width="640" height="6" rx="3" fill="#8C94AE"/>')
    for x in range(10, 640, 34):
        s.append(f'<rect x="{x}" y="182" width="18" height="8" rx="2" fill="#B06E3A"/>')
    # cars (right to left behind the engine)
    for i, (c, d, label) in enumerate(cars):
        x = 20 + i * 118
        s.append(f'<rect x="{x}" y="96" width="104" height="66" rx="12" fill="{c}" stroke="#1F2440" stroke-width="4"/>')
        s.append(f'<rect x="{x}" y="96" width="104" height="16" rx="8" fill="{d}"/>')
        s.append(f'<rect x="{x + 14}" y="120" width="76" height="30" rx="8" fill="#FFF9EF" stroke="#1F2440" stroke-width="3"/>')
        if label:
            s.append(f'<text x="{x + 52}" y="142" text-anchor="middle" font-family="Andika,system-ui,sans-serif" font-size="20" font-weight="700" fill="{d}">{label}</text>')
        else:  # Discover: a small globe
            s.append(f'<circle cx="{x + 52}" cy="135" r="11" fill="#45C6DE" stroke="{d}" stroke-width="3"/><path d="M{x + 44} 131q8 4 16 0M{x + 46} 140q6 3 12 0" stroke="{d}" stroke-width="2.5" fill="none"/>')
        for wx in (x + 24, x + 80):
            s.append(f'<circle cx="{wx}" cy="166" r="12" fill="#3A3F5C" stroke="#1F2440" stroke-width="3"/><circle cx="{wx}" cy="166" r="4" fill="#FFD23F"/>')
        s.append(f'<rect x="{x + 104}" y="146" width="14" height="6" fill="#1F2440"/>')
    # engine
    x = 492
    s.append(f'<rect x="{x}" y="58" width="58" height="104" rx="8" fill="#C93030" stroke="#1F2440" stroke-width="4"/>')
    s.append(f'<rect x="{x + 10}" y="70" width="38" height="30" rx="6" fill="#FFE3B3" stroke="#1F2440" stroke-width="3"/>')
    s.append(f'<rect x="{x - 4}" y="48" width="66" height="14" rx="5" fill="#8F1D27" stroke="#1F2440" stroke-width="4"/>')
    s.append(f'<rect x="{x + 50}" y="100" width="92" height="62" rx="26" fill="#C93030" stroke="#1F2440" stroke-width="4"/>')
    s.append(f'<rect x="{x + 96}" y="66" width="20" height="36" rx="4" fill="#3A3F5C" stroke="#1F2440" stroke-width="4"/>')
    s.append(f'<rect x="{x + 90}" y="58" width="32" height="12" rx="4" fill="#F5A800" stroke="#1F2440" stroke-width="3"/>')
    s.append(f'<circle cx="{x + 130}" cy="118" r="9" fill="#FFF3A3" stroke="#1F2440" stroke-width="3"/>')
    s.append(f'<path d="M{x + 70} 124l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFD23F" stroke="#1F2440" stroke-width="2" stroke-linejoin="round"/>')
    s.append(f'<path d="M{x + 132} 162l14 10h-24z" fill="#B4BBD0" stroke="#1F2440" stroke-width="3" stroke-linejoin="round"/>')
    for wx, r in ((x + 22, 15), (x + 74, 13), (x + 112, 13)):
        s.append(f'<circle cx="{wx}" cy="164" r="{r}" fill="#3A3F5C" stroke="#1F2440" stroke-width="3"/><circle cx="{wx}" cy="164" r="5" fill="#FFD23F"/>')
    # steam puffs
    for cx, cy, r in ((x + 112, 40, 12), (x + 92, 24, 15), (x + 64, 14, 11)):
        s.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFFFFF" stroke="#B9C0D4" stroke-width="3"/>')
    s.append('</svg>')
    return ''.join(s)


def shot(name, alt, sizes='(min-width: 960px) 560px, 92vw', eager=False, cls='shot'):
    lazy = ' fetchpriority="high"' if eager else ' loading="lazy"'
    return (f'<img class="{cls}" src="img/{name}-1280.webp" srcset="img/{name}-640.webp 640w, img/{name}-1280.webp 1280w" '
            f'sizes="{sizes}" width="1280" height="800" alt="{e(alt)}" decoding="async"{lazy}>')


def tablet(name, alt, **kw):
    return f'<div class="tab">{shot(name, alt, **kw)}</div>'


def has_badge():
    return os.path.exists(os.path.join(ROOT, 'site', BADGE))


def cta(where='', big=True, light=False):
    """The one call to action, everywhere. PRE_LAUNCH: "Coming soon to Google Play" with a Notify me e-mail."""
    cls = 'cta' + (' cta-light' if light else '')
    if SITE['PRE_LAUNCH']:
        out = (f'<div class="{cls}"><p class="soon">{ico("phone")} Coming soon to Google Play</p>'
               f'<a class="btn{" btn-lg" if big else ""}" href="{e(NOTIFY_PLAY)}">{ico("mail")}Notify me</a></div>')
    elif has_badge():
        out = (f'<div class="{cls}"><a class="badge" href="{e(SITE["BUY_URL"])}"><img src="{BADGE}" width="646" height="250" '
               f'alt="Get it on Google Play"></a></div>')
    else:
        out = (f'<div class="{cls}"><a class="btn{" btn-lg" if big else ""}" href="{e(SITE["BUY_URL"])}">Get it on Google Play</a></div>')
    if SITE['TRY_WEB'] and where != 'nav':
        out = out[:-6] + f'<a class="try" href="{e(SITE["TRY_URL"])}">Try a free sample in your browser</a></div>'
    return out


def nav_cta():
    if SITE['PRE_LAUNCH']:
        return f'<a class="btn btn-sm" href="{e(NOTIFY_PLAY)}">Notify me</a>'
    return f'<a class="btn btn-sm" href="{e(SITE["BUY_URL"])}">Get it on Google Play</a>'


def price_line():
    p = SITE['PRICE']
    return (f'One-time purchase of {e(p)}. No subscription.' if p else 'One-time purchase. No subscription.')


NAV = [('learn.html', 'Learning'), ('parents.html', 'Parents'), ('games.html', 'Games'), ('landing.html#faq', 'FAQ')]


def page(fn, title, desc, body, cur=None, ld=None):
    url = SITE['BASE'] + ('' if fn == 'landing.html' else fn)
    nav = ''.join(f'<a href="{h}"{" aria-current=\"page\"" if h == cur else ""}>{t}</a>' for h, t in NAV)
    lds = ''
    if ld:
        lds = '\n<script type="application/ld+json">' + json.dumps(ld, ensure_ascii=False, separators=(',', ':')) + '</script>'
    legal = ('<p class="legal">Google Play and the Google Play logo are trademarks of Google LLC.</p>'
             if not SITE['PRE_LAUNCH'] and has_badge() else '')
    return f'''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<meta name="robots" content="index,follow">
<link rel="canonical" href="{url}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#FFF9EF" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#14172B" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Whistlestop">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{url}">
<meta property="og:image" content="{SITE['BASE']}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="The Whistlestop app on a tablet: a math map with lessons and stops">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="icon-192.png">
<link rel="stylesheet" href="site.css">
<!-- Generated by tools/site.py from its SETTINGS (PRE_LAUNCH {SITE['PRE_LAUNCH']}, TRY_WEB {SITE['TRY_WEB']}): edit there, then run
     python3 tools/build.py. Static: no script runs here, nothing loads from another site, no cookies, no analytics. -->{lds}
</head>
<body>
<a class="skip" href="#main">Skip to the content</a>
<header class="top">
<div class="wrap top-in">
<a class="logo" href="landing.html" aria-label="Whistlestop home">{ICON}{WORD}</a>
<nav aria-label="Main">{nav}</nav>
{nav_cta()}
</div>
</header>
<main id="main">
{body}
</main>
<footer class="foot">
<div class="wrap foot-in">
<div class="foot-brand"><a class="logo" href="landing.html" aria-label="Whistlestop home">{ICON}{WORD}</a>
<p>Math, reading, Spanish, science and geography for Pre-K to 6th grade.</p></div>
<nav aria-label="Footer"><a href="learn.html">What they learn</a><a href="parents.html">For parents</a><a href="games.html">The games</a><a href="landing.html#faq">FAQ</a><a href="privacy.html">Privacy policy</a></nav>
<p class="contact">Questions? <a href="mailto:{SITE['EMAIL']}">{SITE['EMAIL']}</a></p>
{legal}
<p class="legal">This site uses no cookies and no tracking.</p>
</div>
</footer>
</body>
</html>
'''


# ---------------------------------------------------------------- content
GRADES = [
    ('Pre-K', 'Counting to 10, numbers, more and fewer, shapes, patterns, sorting, tracing numbers',
     'Letter names, tracing letters, clapping syllables, first sounds'),
    ('K', 'Counting to 20, ten frames, adding and taking away within 10, shapes and solids, comparing lengths',
     'Letter sounds, rhymes, short words like cat and sun, first sight words, simple sentences'),
    ('1st', 'Facts to 20, tens and ones, two-digit adding and taking away, time to the half hour, coins, halves and fourths',
     'Blends, digraphs, silent e, sight words, spelling, capitals and end marks, short stories'),
    ('2nd', 'Regrouping, three-digit numbers, time to 5 minutes, money, rulers, bar graphs, arrays, two-step word problems',
     'Vowel teams, nouns, verbs and adjectives, plurals, synonyms, compound words, short passages'),
    ('3rd', 'Times tables and division facts, fractions, area and perimeter, rounding, elapsed time',
     'Spelling, tenses, prefixes and suffixes, homophones, longer passages'),
    ('4th', 'Multi-digit multiplying and dividing, factors, equivalent fractions, decimals, angles, conversions',
     'Pronouns, commas and quotations, context clues, figurative language'),
    ('5th', 'Decimal and fraction operations, volume, coordinates, order of operations',
     'Parts of speech, word roots, reading for detail'),
    ('6th', 'Ratios, rates and percent, negative numbers, expressions and equations, area, statistics',
     'Sentence craft, analogies, longer passages'),
]

FAQ = [
    ('What devices does it work on?',
     'Android phones and tablets with Google Play, and Chromebooks that can install apps from Google Play.'),
    ('Is there an iPhone or iPad version?',
     f'Not yet. An iPhone and iPad version is planned, but we can\'t promise a date. <a href="{e(NOTIFY_IOS)}">Notify me when it\'s ready</a>.'),
    ('Is it a subscription?',
     f'No. You can try it for free, and one purchase unlocks everything for good. {e(price_line()) if SITE["PRICE"] else ""}'.strip()),
    ('What is in the free sample?',
     'The first 5 stops of each subject (math, reading, Spanish and Discover) at your child\'s grade, with their lessons, plus every game, the pet and the report card, for one child.'),
    ('How many children can use it?',
     'Up to 4 children on one tablet, each with their own name, grade, pet and progress. One purchase covers all of them.'),
    ('Does it need the internet?',
     'No. Once it is installed, it works offline: in the car, on a plane, anywhere. Buying the unlock needs a connection.'),
    ('Does my child need to read?',
     'No. For Pre-K and Kindergarten every question is read aloud and the answers are pictures and big buttons. Older children can have questions read aloud too.'),
    ('Do you collect my child\'s data?',
     'No. There are no accounts, no ads and no tracking. Progress stays on the tablet. Read the <a href="privacy.html">privacy policy</a>.'),
    ('Can I limit game time?',
     'Yes. Game time is only earned by learning, and in the grown-up area you can set a daily maximum, ask for some learning first each day, or pause games.'),
    ('Which grade should my child start in?',
     'Pick their school grade. A short "Find my level" quiz can move them to the right spot, and you can change the grade at any time.'),
]


def home():
    pill = ''.join(f'<li>{ico(i)}{t}</li>' for i, t in (('noads', 'No ads'), ('lock', 'No accounts'), ('eye', 'No tracking'), ('offline', 'Works offline')))
    grades = ''.join(f'<li class="g"><b class="gr">{g}</b><p><span class="m">Math</span> {e(m)}</p><p><span class="r">Reading</span> {e(r)}</p></li>' for g, m, r in GRADES)
    faq = ''.join(f'<details><summary>{e(q)}{ico("down", "i dn")}</summary><p>{a}</p></details>' for q, a in FAQ)
    note = f'<p class="note">{e(SITE["PRICE_NOTE"])}</p>' if SITE['PRICE'] and SITE['PRICE_NOTE'] else ''
    pricebig = f'<p class="price">{e(SITE["PRICE"])}</p>' if SITE['PRICE'] else ''
    games = ''.join(f'<li>{e(g)}</li>' for g in ('Hill Climb', 'Sky Hop', 'Block Builder', 'Star Rally', 'Snack Stand', 'Art Studio'))
    body = f'''
<section class="hero">
<div class="wrap hero-in">
<div class="hero-copy">
<p class="eyebrow">Math · Reading · Spanish · Science</p>
<h1>Your child learns first. Then they play.</h1>
<p class="lead">Whistlestop teaches math, reading, Spanish, science and geography with short spoken lessons and hints that show why an answer was wrong. Then your child plays real games with the game time they earn by learning.</p>
{cta('hero')}
<p class="fine">Free to try. {e(price_line())}</p>
<ul class="pills" aria-label="Safe by design">{pill}</ul>
</div>
<div class="hero-art">
{tablet('map', 'The Whistlestop math map: a path of stops through Candy Canyon, with "Learn with Sparky" lessons that earn 5 minutes of game time', eager=True, sizes='(min-width: 960px) 600px, 92vw')}
<img class="hero-pet" src="img/pet-dragon.svg" width="200" height="200" alt="">
</div>
</div>
</section>

<section class="band how" aria-labelledby="how-h">
<div class="wrap">
<h2 id="how-h">How it works</h2>
<p class="sub">A simple deal children understand: learning earns playing.</p>
<ol class="steps">
<li><div class="tab sm">{shot('lesson', 'A lesson with Sparky the dragon: 3 plus 3 on a ten frame', sizes='(min-width: 960px) 360px, 92vw')}</div>
<h3><span class="n">1</span> Learn</h3><p>A short lesson with their pet shows the new idea, then practice on the map. Each stop is a skill for their grade.</p></li>
<li><div class="tab sm">{shot('games', 'The Game Room: game time left, today\'s challenges, Hill Climb, Coloring and Block Builder', sizes='(min-width: 960px) 360px, 92vw')}</div>
<h3><span class="n">2</span> Earn game time</h3><p>Every finished round and lesson adds minutes to their game time. No learning, no games.</p></li>
<li><div class="tab sm">{shot('hill', 'Hill Climb: the pet drives a red 4x4 truck over green hills', sizes='(min-width: 960px) 360px, 92vw')}</div>
<h3><span class="n">3</span> Play</h3><p>Six games that need skill, not luck. When the time is used up, it's back to learning.</p></li>
</ol>
</div>
</section>

<section class="split" aria-labelledby="why-h">
<div class="wrap split-in">
<div class="split-art">{tablet('why', 'A wrong answer to 8 minus 2: the hint says look at the sign, it says take away, and shows 8 blocks with 2 crossed out')}</div>
<div class="split-copy">
<p class="eyebrow">When they get it wrong</p>
<h2 id="why-h">They see why, in pictures</h2>
<p>A wrong answer is a chance to learn. Whistlestop spots the usual mistakes, like adding when the sign says take away, and shows what went wrong with blocks, ten frames and number lines. Then your child tries again.</p>
<ul class="ticks">
<li>{ico('bulb')}A hint for the exact mistake, not just "try again"</li>
<li>{ico('repeat')}Missed questions come back on later days until they stick</li>
<li>{ico('star')}Stars and check-ins show what your child has mastered</li>
</ul>
</div>
</div>
</section>

<section class="band" aria-labelledby="grades-h">
<div class="wrap">
<h2 id="grades-h">What your child learns, grade by grade</h2>
<p class="sub">The topics schools teach in each grade, loosely aligned with the Common Core. Spanish and Discover (science, geography and civics) are there too.</p>
<ul class="grades">{grades}</ul>
<p class="more"><a href="learn.html">See everything they learn {ico('arrow')}</a></p>
</div>
</section>

<section class="split rev" aria-labelledby="prek-h">
<div class="wrap split-in">
<div class="split-art">{tablet('prek', 'The Pre-K home screen: the pet on a beach and big picture buttons for Math, Reading, Spanish, Discover, Brain Teasers and Games')}</div>
<div class="split-copy">
<p class="eyebrow">Pre-K and Kindergarten</p>
<h2 id="prek-h">Made for children who can't read yet</h2>
<p>Little ones don't need a grown-up next to them. Everything is spoken, the buttons are pictures, and there's only one next step at a time.</p>
<ul class="ticks">
<li>{ico('ear')}Every question and hint read aloud</li>
<li>{ico('hand')}Big picture buttons, just taps</li>
<li>{ico('book')}Trace letters and numbers with a finger</li>
</ul>
</div>
</div>
</section>

<section class="band games-band" aria-labelledby="games-h">
<div class="wrap">
<h2 id="games-h">Six games, earned by learning</h2>
<p class="sub">Real games with stars to win, daily challenges and a collection book to fill, plus a pet to feed, dress up and grow.</p>
<ul class="gchips">{games}</ul>
<div class="duo">
{tablet('hill', 'Hill Climb: the pet drives a red 4x4 truck over green hills', sizes='(min-width: 960px) 520px, 92vw')}
{tablet('pet', 'Pet Care: Sparky the dragon with food, clean and fun meters and snacks to buy with coins', sizes='(min-width: 960px) 520px, 92vw')}
</div>
<p class="more"><a href="games.html">Meet the games {ico('arrow')}</a></p>
</div>
</section>

<section class="safe" aria-labelledby="safe-h">
<div class="wrap">
<h2 id="safe-h">Safe by design</h2>
<p class="sub">Made for children, so it leaves out what doesn't belong in a children's app.</p>
<ul class="cards c3">
<li>{ico('noads')}<h3>No ads</h3><p>Not one, ever. Nothing to tap that leads out of the app.</p></li>
<li>{ico('user')}<h3>No accounts</h3><p>No sign-up, no e-mail, no password. Just a first name on the tablet.</p></li>
<li>{ico('eye')}<h3>No tracking</h3><p>No analytics. Progress stays on the tablet and is never uploaded.</p></li>
<li>{ico('offline')}<h3>Works offline</h3><p>Everything works without the internet once it's installed.</p></li>
<li>{ico('kids')}<h3>Up to 4 children</h3><p>Each child has their own grade, pet and progress on one tablet.</p></li>
<li>{ico('pin')}<h3>Grown-up PIN</h3><p>Settings, game time and the report card are behind your PIN.</p></li>
</ul>
<p class="more"><a href="parents.html">More for parents {ico('arrow')}</a></p>
</div>
</section>

<section class="band pricing" id="price" aria-labelledby="price-h">
<div class="wrap">
<h2 id="price-h">Try it free. Pay once.</h2>
<p class="sub">No subscription, no ads, nothing to buy inside the games.</p>
<div class="plans">
<div class="plan">
<h3>Free sample</h3>
<p class="price">Free</p>
<ul class="ticks">
<li>{ico('check')}The first 5 stops of every subject at your child's grade</li>
<li>{ico('check')}Their lessons, every game, the pet and the report card</li>
<li>{ico('check')}One child</li>
</ul>
</div>
<div class="plan best">
<h3>Unlock everything</h3>
{pricebig}
<p class="once">one-time purchase</p>
{note}
<ul class="ticks">
<li>{ico('check')}Every stop, Pre-K to 6th grade, in all four subjects</li>
<li>{ico('check')}Brain Teasers and every lesson</li>
<li>{ico('check')}Up to 4 children on the tablet</li>
</ul>
</div>
</div>
{cta('price')}
<p class="fine">Bought inside the app through Google Play. Google Play shows the price in your country's currency.</p>
</div>
</section>

<section class="faq" id="faq" aria-labelledby="faq-h">
<div class="wrap narrow">
<h2 id="faq-h">Questions parents ask</h2>
{faq}
</div>
</section>

<section class="final" aria-labelledby="final-h">
<div class="wrap final-in">
<img class="train" src="img/train.svg" width="640" height="200" alt="">
<h2 id="final-h">All aboard for a little learning every day</h2>
<p class="sub">Free to try. {e(price_line())}</p>
{cta('final', light=True)}
</div>
</section>
'''
    # 'name' is the Play listing's own name (Play's 30-character limit), so it stays "Whistlestop: Math & Reading"
    ld = {'@context': 'https://schema.org', '@type': 'SoftwareApplication', 'name': 'Whistlestop: Math & Reading',
          'operatingSystem': 'Android, ChromeOS', 'applicationCategory': 'EducationalApplication',
          'description': 'Math, reading, Spanish, science and geography practice for Pre-K to 6th grade. Learn first, then play. No ads, no accounts, no tracking. Works offline.',
          'image': SITE['BASE'] + 'og.jpg', 'url': SITE['BASE'],
          'audience': {'@type': 'EducationalAudience', 'educationalRole': 'student'}}
    if not SITE['PRE_LAUNCH']:
        # true once the listing is public: the app is a free download (the unlock is an in-app purchase)
        ld['offers'] = {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}
        ld['downloadUrl'] = SITE['BUY_URL']
    return page('landing.html', 'Whistlestop: Math, Reading, Spanish & Science, Pre-K to 6th Grade',
                'A math, reading, Spanish, science and geography app for Pre-K to 6th grade. Short lessons, hints that show why an answer was wrong, and games earned by learning. No ads, no accounts, works offline.',
                body, ld=ld)


def learn():
    rows = ''.join(f'<tr><th scope="row">{g}</th><td>{e(m)}</td><td>{e(r)}</td></tr>' for g, m, r in GRADES)
    body = f'''
<section class="phead">
<div class="wrap narrow">
<p class="eyebrow">What your child learns</p>
<h1>Pre-K to 6th grade, one stop at a time</h1>
<p class="lead">Every subject is a map of stops. Each stop is one skill, in the order schools teach it, loosely aligned with the Common Core for math and reading.</p>
</div>
</section>

<section class="wrap" aria-labelledby="map-h">
<div class="split-in">
<div class="split-art">{tablet('map', 'The math map: stops named Count by 2s and 5s and Bigger or Smaller, with lesson stops between them', eager=True)}</div>
<div class="split-copy">
<h2 id="map-h">How a stop works</h2>
<ol class="nums">
<li><b>Learn with their pet.</b> A short lesson, spoken aloud, shows the idea with pictures before practice starts.</li>
<li><b>Practice.</b> A round of questions. A wrong answer gets a hint for that exact mistake, often in pictures.</li>
<li><b>Earn stars.</b> Up to three stars a stop. Missed questions come back on later days, and check-ins make sure skills stay strong.</li>
</ol>
<p>Not sure where to start? A short "Find my level" quiz places your child on the right stop.</p>
</div>
</div>
</section>

<section class="band" aria-labelledby="sub-h">
<div class="wrap">
<h2 id="sub-h">Four subjects, plus puzzles</h2>
<ul class="subjects">
<li class="s-m"><h3>Math</h3><p>16 worlds from Tiny Town to Galaxy Core: counting, adding and taking away, place value, times tables, fractions, decimals, geometry, time and money, up to ratios and equations.</p></li>
<li class="s-r"><h3>Reading</h3><p>10 worlds from ABC Beach to Legend Lab: letters and sounds, phonics, sight words, spelling, grammar, vocabulary and reading short stories and passages.</p></li>
<li class="s-e"><h3>Spanish</h3><p>8 worlds by level, for any grade: first words with pictures, then home, school, weather, the city, phrases, simple sentences and short dialogues.</p></li>
<li class="s-d"><h3>Discover</h3><p>Science, geography and civics from Kindergarten: living things, weather and space, forces and matter, maps, US states, and how communities work.</p></li>
<li class="s-b"><h3>Brain Teasers</h3><p>Logic puzzles, mazes, number puzzles and a Puzzle of the Day that stretch thinking for every age.</p></li>
</ul>
</div>
</section>

<section class="wrap" aria-labelledby="tbl-h">
<h2 id="tbl-h">Math and reading by grade</h2>
<div class="tblw" tabindex="0" role="region" aria-labelledby="tbl-h">
<table class="tbl"><thead><tr><th scope="col">Grade</th><th scope="col">Math</th><th scope="col">Reading and language</th></tr></thead>
<tbody>{rows}</tbody></table>
</div>
</section>

<section class="wrap duo2" aria-labelledby="pic-h">
<div class="split-in rev">
<div class="split-art">{tablet('read', 'A reading question: a picture of a can, with the words cap, can, cat and fan to choose from')}</div>
<div class="split-copy">
<h2 id="pic-h">Pictures first, words when they're ready</h2>
<p>Young readers match words to pictures, build words from letter tiles and hear every word read aloud. Older readers move on to spelling, grammar and passages with questions.</p>
<p>Pre-K and Kindergarten need no reading at all: questions are spoken, and the answers are pictures and big buttons.</p>
</div>
</div>
<div class="split-in">
<div class="split-art">{tablet('why', 'A wrong answer to 8 minus 2: the hint says look at the sign and shows 8 blocks with 2 crossed out')}</div>
<div class="split-copy">
<h2>Mistakes explained</h2>
<p>Whistlestop knows the common mistakes in each kind of question, like forgetting to carry, or adding when the sign says take away. When your child makes one, the hint explains that mistake with a picture, then they try again.</p>
</div>
</div>
</section>

<section class="final" aria-labelledby="final-h">
<div class="wrap final-in">
<h2 id="final-h">Try the first stops of every subject free</h2>
<p class="sub">{e(price_line())}</p>
{cta('final', light=True)}
</div>
</section>
'''
    return page('learn.html', 'Whistlestop lessons: math, reading, Spanish, science and geography',
                'Math and reading from Pre-K to 6th grade, loosely aligned with the Common Core, plus Spanish, science, geography and puzzles. See every topic by grade.',
                body, cur='learn.html')


def parents():
    body = f'''
<section class="phead">
<div class="wrap narrow">
<p class="eyebrow">For parents</p>
<h1>You stay in charge</h1>
<p class="lead">Whistlestop is built to be safe for children and easy for grown-ups: nothing to sign up for, nothing that leaves the tablet, and every setting behind your PIN.</p>
</div>
</section>

<section class="safe" aria-labelledby="safe-h">
<div class="wrap">
<h2 id="safe-h">Safety and privacy</h2>
<ul class="cards">
<li>{ico('noads')}<h3>No ads, ever</h3><p>No banners, no videos, no links out of the app.</p></li>
<li>{ico('user')}<h3>No accounts</h3><p>No sign-up and no e-mail. Your child's first name stays on the tablet.</p></li>
<li>{ico('eye')}<h3>No tracking</h3><p>No analytics, no cookies, nothing about your child is sent to us.</p></li>
<li>{ico('offline')}<h3>Works offline</h3><p>Once installed, it needs no internet connection to learn or play.</p></li>
</ul>
<p class="more"><a href="privacy.html">Read the privacy policy {ico('arrow')}</a></p>
</div>
</section>

<section class="wrap" aria-labelledby="rep-h">
<div class="split-in">
<div class="split-art">{tablet('report', 'The report card for Ava: 66 minutes on 6 of the last 7 days, stops passed, skills that got stronger, and two questions for dinner', eager=True)}</div>
<div class="split-copy">
<h2 id="rep-h">See what they learned this week</h2>
<p>The report card shows the time spent, the stops passed, the skills that got stronger and what to practice next. It even suggests two questions to talk about at dinner.</p>
<ul class="ticks">
<li>{ico('chart')}Minutes per day for the last two weeks</li>
<li>{ico('bulb')}The mistakes your child is working on</li>
<li>{ico('star')}A certificate to print</li>
</ul>
</div>
</div>
</section>

<section class="band" aria-labelledby="ctl-h">
<div class="wrap">
<h2 id="ctl-h">Game time on your terms</h2>
<ul class="cards">
<li>{ico('clock')}<h3>Earned, not given</h3><p>Children earn game minutes by finishing rounds and lessons.</p></li>
<li>{ico('lock')}<h3>Daily limit</h3><p>Set the most game time a day, or ask for some learning first each day.</p></li>
<li>{ico('game')}<h3>Pause or gift</h3><p>Pause the games, or give a few extra minutes for a job well done.</p></li>
<li>{ico('ear')}<h3>Sound and calm mode</h3><p>Turn the read-aloud voice, sounds and music on or off, or choose less movement.</p></li>
</ul>
</div>
</section>

<section class="wrap" aria-labelledby="kids-h">
<h2 id="kids-h">Several children, one tablet</h2>
<p>Add up to 4 children. Each one picks their own pet and has their own grade, map and progress. Children can have a picture password so siblings stay out of each other's games. Grown-ups get a PIN for settings.</p>
<p>Progress is saved on the tablet. You can save a backup file and load it on another device.</p>
</section>

<section class="band pricing" aria-labelledby="unlock-h">
<div class="wrap narrow">
<h2 id="unlock-h">How the free sample and the unlock work</h2>
<ol class="nums">
<li><b>Install it free</b> from Google Play.</li>
<li><b>Try the free sample:</b> the first 5 stops of math, reading, Spanish and Discover at your child's grade, with their lessons, every game, the pet and the report card, for one child.</li>
<li><b>Unlock everything</b> with one purchase in the grown-up area{(" (" + e(SITE["PRICE"]) + ")") if SITE["PRICE"] else ""}: every stop from Pre-K to 6th grade, Brain Teasers, and up to 4 children. No subscription.</li>
<li><b>Got a new tablet?</b> Use "Restore purchase" with the same Google account.</li>
</ol>
{cta('price')}
</div>
</section>

<section class="wrap narrow" aria-labelledby="ct-h">
<h2 id="ct-h">Questions or ideas?</h2>
<p>We read every message. Write to <a href="mailto:{SITE['EMAIL']}">{SITE['EMAIL']}</a>.</p>
</section>
'''
    return page('parents.html', 'For parents: safety, progress and game time in Whistlestop',
                'No ads, no accounts, no tracking. See the weekly report card, set game time limits, add up to 4 children, and learn how the free sample and one-time unlock work.',
                body, cur='parents.html')


GAMES = [
    ('Hill Climb', 'Drive a 4x4 truck over hills. Let go of the gas in the air, land flat and save fuel to reach the flag.'),
    ('Sky Hop', 'Hold to hop higher from cloud to cloud, time the moving clouds and collect gems.'),
    ('Block Builder', 'Build in a 3D block world, then take on challenges: builds that must work when you press Go.'),
    ('Star Rally', 'Race karts with your pet at the wheel. Steer well, drift round corners and beat fair rivals.'),
    ('Snack Stand', 'Serve animal customers: count, add up the order, give the right change and remember who ordered what.'),
    ('Art Studio', 'Color-by-number pictures, pixel art and challenges like painting from memory and mirror pictures.'),
]


def games():
    cards = ''.join(f'<li><h3>{e(n)}</h3><p>{e(d)}</p></li>' for n, d in GAMES)
    body = f'''
<section class="phead">
<div class="wrap narrow">
<p class="eyebrow">The games</p>
<h1>Games worth learning for</h1>
<p class="lead">Six real games that take skill, unlocked with game time your child earns by learning. Stars are won by playing well, not by paying.</p>
</div>
</section>

<section class="wrap" aria-labelledby="six-h">
<div class="split-in">
<div class="split-art">{tablet('hill', 'Hill Climb: the pet drives a red 4x4 truck over green hills', eager=True)}</div>
<div class="split-copy">
<h2 id="six-h">Six games</h2>
<ul class="glist">{cards}</ul>
</div>
</div>
</section>

<section class="band" aria-labelledby="room-h">
<div class="wrap">
<div class="split-in rev">
<div class="split-art">{tablet('games', 'The Game Room with game time left, today\'s challenges and the collection book')}</div>
<div class="split-copy">
<h2 id="room-h">The Game Room</h2>
<ul class="ticks">
<li>{ico('clock')}Game time earned by learning, shown as a ticket</li>
<li>{ico('star')}Today's challenges, with a streak that forgives a missed day</li>
<li>{ico('book')}A collection book of prizes earned with skill stars</li>
</ul>
</div>
</div>
</div>
</section>

<section class="wrap" aria-labelledby="pet-h">
<div class="split-in">
<div class="split-art">{tablet('pet', 'Pet Care: Sparky the dragon with food, clean and fun meters')}</div>
<div class="split-copy">
<h2 id="pet-h">A pet that grows with them</h2>
<p>Each child picks a pet: a dragon, a dino, a bird or a sea pal. It cheers them on in lessons, grows up as they earn stars, and can be fed, bathed and dressed in hats with the coins they win.</p>
<div class="pets"><img src="img/pet-dragon.svg" width="200" height="200" alt="A green dragon" loading="lazy"><img src="img/pet-dino.svg" width="200" height="200" alt="A blue dino" loading="lazy"><img src="img/pet-bird.svg" width="200" height="200" alt="A yellow bird" loading="lazy"><img src="img/pet-ocean.svg" width="200" height="200" alt="A sea pal" loading="lazy"></div>
</div>
</div>
</section>

<section class="final" aria-labelledby="final-h">
<div class="wrap final-in">
<h2 id="final-h">Every game is in the free sample</h2>
<p class="sub">{e(price_line())}</p>
{cta('final', light=True)}
</div>
</section>
'''
    return page('games.html', 'The games: Hill Climb, Sky Hop, Block Builder and more in Whistlestop',
                'Six games your child earns with learning: Hill Climb, Sky Hop, Block Builder, Star Rally, Snack Stand and Art Studio, plus daily challenges, a collection book and a pet.',
                body, cur='games.html')


CSS = r'''/* The marketing site (tools/site.py writes this file). Colours are the app's design tokens (src/css/00-tokens.css), with a dark
   theme. Text is at least 16 px; contrast is WCAG AA in both themes. Motion only on hover, and none with reduced motion. */
@font-face{font-family:Andika;font-style:normal;font-weight:400;font-display:swap;src:url(fonts/andika-400.woff2) format("woff2")}
@font-face{font-family:Andika;font-style:normal;font-weight:700;font-display:swap;src:url(fonts/andika-700.woff2) format("woff2")}
:root{--ink:#1F2440;--ink-2:#3D4263;--paper:#FFF9EF;--surface:#FFFFFF;--surface-2:#F4F5FB;--line:#E3E5EF;
--brand:#3B5BDB;--brand-shade:#2F49B8;--brand-tint:#E3E9FF;--on-brand:#FFFFFF;--link:#2F49B8;
--star:#FFC93C;--star-tint:#FFF1C7;--good:#147A3C;--warm:#FFE3B3;--band:#FFF1D6;
--math:#1F4FB8;--read:#A61E4D;--es:#0F5F3A;--disc:#0A5A62;--bt:#5B21B6;
--math-t:#E1EBFF;--read-t:#FFE3EC;--es-t:#DDF5E7;--disc-t:#D9F3F5;--bt-t:#EDE4FF;
--bezel:#1F2440;--shadow:0 10px 30px rgba(31,36,64,.14);--r:22px;
--font:Andika,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
@media (prefers-color-scheme:dark){:root{--ink:#F4F5FB;--ink-2:#C9CCE0;--paper:#14172B;--surface:#1E2240;--surface-2:#262B4D;--line:#363C63;
--brand:#8FA6FF;--brand-shade:#6F89F0;--brand-tint:#262E5C;--on-brand:#14172B;--link:#A9BBFF;--star-tint:#3A3220;--good:#7BD69E;--warm:#2A2440;--band:#1A1D35;
--math:#A9C4FF;--read:#FFB3CB;--es:#8FE0B4;--disc:#8FDDE4;--bt:#CDB6FF;
--math-t:#20305C;--read-t:#4A2034;--es-t:#1C3E2E;--disc-t:#163F44;--bt-t:#30245A;
--bezel:#0B0D1A;--shadow:0 10px 30px rgba(0,0,0,.45)}
.word .w1{fill:#F4F5FB}.word .w2{fill:#A9BBFF}}
*{box-sizing:border-box}
html{background:var(--paper);-webkit-text-size-adjust:100%;scroll-padding-top:88px}
body{margin:0;color:var(--ink);background:var(--paper);font:18px/1.55 var(--font);overflow-wrap:break-word}
img{max-width:100%;height:auto}
a{color:var(--link);font-weight:700;text-underline-offset:3px}
a:focus-visible,summary:focus-visible,.tblw:focus-visible{outline:3px solid var(--brand);outline-offset:3px;border-radius:6px}
h1,h2,h3{line-height:1.15;margin:0 0 12px;letter-spacing:-.01em}
h1{font-size:clamp(34px,5.6vw,58px)}
h2{font-size:clamp(28px,3.6vw,40px)}
h3{font-size:22px}
p{margin:0 0 14px}
.wrap{max-width:1180px;margin:0 auto;padding:0 20px}
.narrow{max-width:820px}
.skip{position:absolute;left:12px;top:-60px;z-index:9;background:var(--surface);color:var(--ink);padding:10px 14px;border-radius:10px}
.skip:focus{top:12px}
.word .w1{fill:#1F2440}.word .w2{fill:#3B5BDB}
@media (prefers-color-scheme:dark){.word .w1{fill:#F4F5FB}.word .w2{fill:#A9BBFF}}
.i{width:24px;height:24px;flex:none}
/* header */
.top{position:sticky;top:0;z-index:5;background:var(--paper);border-bottom:1px solid var(--line)}
.top-in{display:flex;align-items:center;gap:16px;min-height:72px;flex-wrap:wrap;padding-top:8px;padding-bottom:8px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;min-height:44px}
.logo .mk{width:44px;height:44px;border-radius:10px;background:linear-gradient(#1F449E,#FFB66E 35%,#FFE3B3)}
.logo .word{width:150px;height:auto}
.top nav{display:flex;gap:4px 18px;flex-wrap:wrap;margin-left:auto}
.top nav a{color:var(--ink);text-decoration:none;font-weight:700;padding:10px 2px;font-size:17px}
.top nav a:hover,.top nav a[aria-current]{color:var(--link);text-decoration:underline}
@media (max-width:900px){.top nav{order:3;width:100%;margin:0;justify-content:space-between;gap:0 12px}.top nav a{padding:6px 0;font-size:16px}.top .btn-sm{margin-left:auto}}
/* buttons */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:52px;padding:12px 24px;border-radius:16px;background:var(--brand);
color:var(--on-brand);text-decoration:none;font-weight:700;font-size:19px;box-shadow:0 4px 0 var(--brand-shade);transition:transform .12s}
.btn:hover{transform:translateY(-1px)}.btn:active{transform:translateY(2px);box-shadow:0 1px 0 var(--brand-shade)}
.btn:focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.btn-lg{min-height:60px;font-size:21px;padding:14px 30px}
.btn-sm{min-height:44px;font-size:17px;padding:8px 16px;box-shadow:0 3px 0 var(--brand-shade)}
.cta{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px;margin:22px 0 10px}
.soon{display:flex;align-items:center;gap:8px;margin:0;font-weight:700;color:var(--ink-2);width:100%}
.try{font-size:17px}
.badge img{display:block;width:220px;height:auto}
.fine{color:var(--ink-2);font-size:16px}
.eyebrow{font-weight:700;color:var(--link);text-transform:uppercase;letter-spacing:.06em;font-size:16px;margin-bottom:10px}
@media (max-width:380px){.eyebrow{letter-spacing:.02em;font-size:15px}}
.lead{font-size:clamp(19px,2vw,22px);color:var(--ink-2);max-width:40em}
.sub{color:var(--ink-2);font-size:19px;max-width:44em}
.more{margin-top:22px}.more a{display:inline-flex;align-items:center;gap:6px}
/* hero */
.hero{background:linear-gradient(var(--warm),var(--paper));padding:48px 0 40px;overflow:hidden}
.hero-in{display:grid;grid-template-columns:1fr;gap:36px;align-items:center}
@media (min-width:960px){.hero-in{grid-template-columns:1.02fr 1.1fr}.hero{padding:64px 0 72px}}
.pills{list-style:none;padding:0;margin:18px 0 0;display:flex;flex-wrap:wrap;gap:8px}
.pills li{display:flex;align-items:center;gap:6px;padding:6px 12px 6px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--line);font-weight:700;font-size:16px}
.pills .i{color:var(--good);width:20px;height:20px}
.hero-art{position:relative}
.hero-pet{position:absolute;width:30%;max-width:180px;left:-6%;bottom:-12%;filter:drop-shadow(0 6px 10px rgba(31,36,64,.2))}
@media (max-width:959px){.hero-pet{left:auto;right:-2%;bottom:-14%;width:26%}}
/* device frame */
.tab{background:var(--bezel);padding:clamp(8px,1.4vw,16px);border-radius:clamp(18px,2.4vw,30px);box-shadow:var(--shadow)}
.tab img{display:block;width:100%;border-radius:clamp(8px,1vw,14px);background:var(--surface-2)}
/* sections */
section{padding:56px 0}
.band{background:var(--band)}
section.wrap{padding-top:56px;padding-bottom:56px}
.steps{list-style:none;padding:0;margin:28px 0 0;display:grid;gap:28px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))}
.steps h3{display:flex;align-items:center;gap:10px;margin-top:18px}
.n{display:inline-grid;place-items:center;width:36px;height:36px;border-radius:50%;background:var(--brand);color:var(--on-brand);font-size:19px}
.split-in{display:grid;gap:32px;align-items:center}
@media (min-width:900px){.split-in{grid-template-columns:1.05fr 1fr;gap:56px}.rev .split-art,.split-in.rev .split-art{order:2}}
.duo2 .split-in+.split-in{margin-top:56px}
.ticks{list-style:none;padding:0;margin:16px 0 0}
.ticks li{display:flex;gap:12px;align-items:flex-start;margin:0 0 12px}
.ticks .i{color:var(--link);margin-top:2px}
.nums{padding-left:24px}.nums li{margin:0 0 12px;padding-left:4px}
.grades{list-style:none;padding:0;margin:28px 0 0;display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}
.g{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:18px 20px}
.g p{font-size:16px;margin:0 0 8px;color:var(--ink-2)}
.gr{display:inline-block;font-size:20px;margin-bottom:8px;color:var(--ink)}
.g span{display:inline-block;font-weight:700;margin-right:4px}
.m{color:var(--math)}.r{color:var(--read)}
.gchips{list-style:none;padding:0;margin:22px 0 28px;display:flex;flex-wrap:wrap;gap:10px}
.gchips li{padding:8px 16px;border-radius:999px;background:var(--surface);border:2px solid var(--line);font-weight:700}
.duo{display:grid;gap:24px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr))}
.cards{list-style:none;padding:0;margin:28px 0 0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(250px,1fr))}
.cards.c3{grid-template-columns:repeat(auto-fill,minmax(300px,1fr))}
.cards li{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:22px}
.cards .i{color:var(--link);width:32px;height:32px;margin-bottom:10px}
.cards p{color:var(--ink-2);margin:0;font-size:17px}
.plans{display:grid;gap:18px;margin:28px 0 8px;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));max-width:860px}
.plan{background:var(--surface);border:2px solid var(--line);border-radius:var(--r);padding:26px}
.plan.best{border:3px solid var(--brand)}
.price{font-size:44px;font-weight:700;line-height:1;margin:6px 0 4px}
.once{font-weight:700;color:var(--ink-2);margin:0 0 6px}
.note{font-size:16px;color:var(--ink-2)}
.faq details{border-bottom:1px solid var(--line)}
.faq summary{display:flex;justify-content:space-between;align-items:center;gap:12px;cursor:pointer;list-style:none;padding:18px 0;font-weight:700;font-size:20px;min-height:48px}
.faq summary::-webkit-details-marker{display:none}
.faq .dn{transition:transform .2s}.faq details[open] .dn{transform:rotate(180deg)}
.faq details p{color:var(--ink-2);margin:0 0 18px}
.final{background:#1F2440;color:#FFF9EF;text-align:center}
.final .sub{color:#FFF9EF;margin:0 auto 6px;opacity:.92}
.final-in{display:flex;flex-direction:column;align-items:center}
.final .cta{justify-content:center}
.final .soon{color:#FFF9EF;justify-content:center}
.final .btn{background:var(--star);color:#1F2440;box-shadow:0 4px 0 #C27A00}
.final .btn:focus-visible{outline-color:#FFF9EF}
.final a{color:#FFF9EF}
.train{width:min(560px,100%);margin-bottom:20px}
.phead{background:linear-gradient(var(--warm),var(--paper));padding:48px 0 24px}
.subjects{list-style:none;padding:0;margin:28px 0 0;display:grid;gap:16px;grid-template-columns:repeat(auto-fill,minmax(280px,1fr))}
.subjects li{border-radius:var(--r);padding:22px;border:1px solid var(--line)}
.subjects p{margin:0;font-size:17px}
.s-m{background:var(--math-t)}.s-m h3{color:var(--math)}.s-r{background:var(--read-t)}.s-r h3{color:var(--read)}
.s-e{background:var(--es-t)}.s-e h3{color:var(--es)}.s-d{background:var(--disc-t)}.s-d h3{color:var(--disc)}.s-b{background:var(--bt-t)}.s-b h3{color:var(--bt)}
.tblw{overflow-x:auto;border:1px solid var(--line);border-radius:var(--r);background:var(--surface)}
.tbl{border-collapse:collapse;width:100%;min-width:620px;font-size:17px}
.tbl th,.tbl td{text-align:left;vertical-align:top;padding:12px 16px;border-bottom:1px solid var(--line)}
.tbl thead th{background:var(--surface-2)}
.tbl tbody th{white-space:nowrap}
.glist{list-style:none;padding:0;margin:0}
.glist li{margin:0 0 14px}.glist h3{font-size:20px;margin:0 0 2px}.glist p{margin:0;color:var(--ink-2);font-size:17px}
.pets{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:18px}
.pets img{width:100%;background:var(--surface);border-radius:18px;border:1px solid var(--line)}
/* footer */
.foot{border-top:1px solid var(--line);padding:40px 0 48px;font-size:17px;color:var(--ink-2)}
.foot-in{display:grid;gap:18px}
.foot nav{display:flex;flex-wrap:wrap;gap:6px 22px}.foot nav a{padding:6px 0}
.foot .legal{font-size:16px;margin:0}
@media (prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
'''


def write(fn, text):
    with open(os.path.join(OUT, fn), 'w', encoding='utf-8') as f:
        f.write(text)


def images():
    """tools/out/site-raw (tools/site-shots.js) -> site/img: two WebP widths per screen, the pets as SVG, and og.jpg."""
    from PIL import Image
    d = os.path.join(OUT, 'img')
    os.makedirs(d, exist_ok=True)
    for n in ('map', 'lesson', 'why', 'games', 'prek', 'read', 'report', 'pet', 'hill'):
        im = Image.open(os.path.join(RAW, n + '.png')).convert('RGB')
        for w in (1280, 640):
            im.resize((w, w * 10 // 16), Image.LANCZOS).save(os.path.join(d, f'{n}-{w}.webp'), 'WEBP', quality=78, method=6)
    for k in ('dragon', 'dino', 'bird', 'ocean'):
        shutil.copyfile(os.path.join(RAW, 'pet-' + k + '.svg'), os.path.join(d, 'pet-' + k + '.svg'))
    og = os.path.join(RAW, 'og.png')
    if os.path.exists(og):
        Image.open(og).convert('RGB').save(os.path.join(OUT, 'og.jpg'), 'JPEG', quality=84, optimize=True, progressive=True)


def build():
    os.makedirs(os.path.join(OUT, 'fonts'), exist_ok=True)
    os.makedirs(os.path.join(OUT, 'img'), exist_ok=True)
    for w in ('400', '700'):
        shutil.copyfile(os.path.join(ROOT, 'tools', 'fonts', f'andika-latin-{w}-normal.woff2'), os.path.join(OUT, 'fonts', f'andika-{w}.woff2'))
    shutil.copyfile(os.path.join(ROOT, 'LICENSES', 'OFL-Andika.txt'), os.path.join(OUT, 'fonts', 'OFL-Andika.txt'))
    with open(os.path.join(OUT, 'img', 'train.svg'), 'w', encoding='utf-8') as f:
        f.write(train_svg())
    write('site.css', CSS)
    write('landing.html', home())
    write('learn.html', learn())
    write('parents.html', parents())
    write('games.html', games())
    urls = ['', 'learn.html', 'parents.html', 'games.html', 'privacy.html']
    write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          ''.join(f'<url><loc>{SITE["BASE"]}{u}</loc></url>\n' for u in urls) + '</urlset>\n')
    write('robots.txt', f'User-agent: *\nAllow: /\nSitemap: {SITE["BASE"]}sitemap.xml\n')


if __name__ == '__main__':
    if '--img' in sys.argv:
        images()
    build()
    print('site/: landing, learn, parents, games' + (' (PRE_LAUNCH)' if SITE['PRE_LAUNCH'] else ''))
