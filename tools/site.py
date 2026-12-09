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
    # The price shown on the site ('' shows no amount, only "one-time purchase"). Google Play shows the real price in each country.
    # The launch price ends by itself: a build before LAUNCH_END shows PRICE with PRICE_NOTE under it; a build on or after LAUNCH_END
    # shows PRICE_REGULAR and no note (the same day as PLAY.LAUNCH_END in src/js/03-play.js). The site is static, so it changes only
    # when it is rebuilt and pushed: on 2027-02-01 run python3 tools/build.py, commit and push.
    'PRICE': '$9.99',                                       # the launch price
    'PRICE_NOTE': 'Launch price until January 31, 2027.',   # the line under the launch price ('' for none)
    'LAUNCH_END': '2027-02-01',                             # the first day of the regular price (YYYY-MM-DD)
    # TODO(owner): the regular price from 2027-02-01, e.g. '$14.99'. While it is '' the site shows no amount from that day on
    # ("One-time purchase. No subscription."), so it never shows a price that is not the real one.
    'PRICE_REGULAR': '',
    # the day the site is built for: '' is the real date; 'YYYY-MM-DD' builds it as on that day (tests; env SITE_TODAY overrides both)
    'TODAY': '',
    # owner decision 2026-12-08: a quieter second link "Try a free sample in your browser". Turn on (True) only once the web version
    # at app.whistlestoplearning.com is locked to the same free sample as the Play app.
    'TRY_WEB': False,
    'TRY_URL': 'https://app.whistlestoplearning.com/',
    # site-hero2 (owner 2026-12-09: "Shouldn't promote games to the parents ... say you both learn from this and play a game"): which
    # home-page hero to build. 'A' is the live one (the Game Room tablet); 'B', 'C' and 'D' are the three options for the owner to pick
    # from, and 'E' the owner's pick D with a grid of lessons across the grades (env SITE_HERO overrides, for previews). Nothing changes until the owner picks one.
    'HERO': 'E',
    # the contact address (also the "Notify me" address)
    'EMAIL': 'hello@whistlestoplearning.com',
    # the site's own address (canonical links, Open Graph, sitemap)
    'BASE': 'https://whistlestoplearning.com/',
}
# The official "Get it on Google Play" badge: Google's badge image may only be used as Google provides it. When the listing is public,
# download the English badge from Google's badge page (play.google.com/intl/en_us/badges) and save it as site/img/google-play-badge.png;
# the build then shows it instead of the text button (with Google's trademark line in the footer). Without the file: a text button.
# ===================================================================================================

import datetime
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


# An original illustration for the site: the Whistlestop train from the side (the logo's crimson engine with its brass trim and navy
# boiler) pulling one car per subject: Math, Reading, Spanish and Discover. No track: the pages draw the rail (.rail) so it can run the
# full width. Colours are the logo's and the app's subject tokens, written out because the file is an <img>.
def train_svg():
    ink, red, red2, gold, yel, steel, navy = '#1F2440', '#C93030', '#8F1D27', '#F5A800', '#FFD23F', '#B4BBD0', '#3A3F5C'
    cars = [('#2D6BE4', '#1F4FB8', '1+2'), ('#CD3168', '#A61E4D', 'abc'), ('#17804F', '#0F5F3A', '¡Hola!'), ('#0E7C86', '#0A5A62', '')]
    s = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -24 1000 226" width="1000" height="226">']
    st = f'stroke="{ink}" stroke-linejoin="round"'
    for i, (c, d, label) in enumerate(cars):
        x = 10 + i * 164
        s.append(f'<rect x="{x - 6}" y="86" width="162" height="18" rx="7" fill="{d}" {st} stroke-width="4"/>')
        s.append(f'<rect x="{x}" y="100" width="150" height="72" rx="10" fill="{c}" {st} stroke-width="4"/>')
        s.append(f'<rect x="{x + 4}" y="158" width="142" height="5" fill="{gold}"/>')
        s.append(f'<rect x="{x + 20}" y="112" width="110" height="40" rx="9" fill="#FFF9EF" {st} stroke-width="3"/>')
        if label:
            s.append(f'<text x="{x + 75}" y="141" text-anchor="middle" font-family="Andika,system-ui,sans-serif" font-size="25" font-weight="700" fill="{d}">{label}</text>')
        else:  # Discover: a small globe
            s.append(f'<circle cx="{x + 75}" cy="132" r="13" fill="#45C6DE" stroke="{d}" stroke-width="3"/>'
                     f'<path d="M{x + 65} 127q10 5 20 0M{x + 66} 138q9 4 18 0M{x + 75} 119v26" stroke="{d}" stroke-width="2.5" fill="none"/>')
        for wx in (x + 35, x + 115):
            s.append(f'<circle cx="{wx}" cy="186" r="14" fill="{navy}" {st} stroke-width="4"/><circle cx="{wx}" cy="186" r="5" fill="{yel}"/>')
        s.append(f'<rect x="{x + 150}" y="164" width="14" height="7" fill="{ink}"/>')
    x = 670
    # steam from the stack, drifting back
    for cx, cy, r in ((x + 250, 22, 13), (x + 222, 4, 17), (x + 186, -6, 13), (x + 156, -12, 9)):
        s.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="#FFFFFF" stroke="#C9CEDD" stroke-width="3"/>')
    # cab
    s.append(f'<rect x="{x - 8}" y="48" width="118" height="18" rx="7" fill="{red2}" {st} stroke-width="4"/>')
    s.append(f'<rect x="{x}" y="62" width="100" height="110" rx="8" fill="{red}" {st} stroke-width="4"/>')
    s.append(f'<rect x="{x + 20}" y="76" width="60" height="42" rx="9" fill="#FFE3B3" {st} stroke-width="3"/>')
    s.append(f'<rect x="{x + 6}" y="126" width="88" height="5" fill="{gold}"/>')
    s.append(f'<circle cx="{x + 50}" cy="150" r="14" fill="{yel}" {st} stroke-width="3"/>'
             f'<path d="M{x + 50} 141l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" fill="{red}"/>')
    # dome, whistle, stack, boiler with brass bands
    s.append(f'<ellipse cx="{x + 190}" cy="100" rx="24" ry="17" fill="{red}" {st} stroke-width="4"/>')
    s.append(f'<rect x="{x + 135}" y="78" width="9" height="22" rx="3" fill="{gold}" {st} stroke-width="3"/><circle cx="{x + 139.5}" cy="76" r="6" fill="{yel}" {st} stroke-width="3"/>')
    s.append(f'<rect x="{x + 248}" y="50" width="26" height="50" fill="{ink}"/>')
    s.append(f'<rect x="{x + 240}" y="40" width="42" height="15" rx="5" fill="{gold}" {st} stroke-width="3"/>')
    s.append(f'<rect x="{x + 96}" y="98" width="196" height="70" rx="22" fill="{navy}" {st} stroke-width="4"/>')
    s.append(f'<rect x="{x + 104}" y="104" width="170" height="8" rx="4" fill="#5F6683"/>')
    for bx in (x + 150, x + 205, x + 252):
        s.append(f'<rect x="{bx}" y="98" width="9" height="70" fill="{gold}" {st} stroke-width="2.5"/>')
    s.append(f'<rect x="{x + 276}" y="72" width="26" height="22" rx="6" fill="{yel}" {st} stroke-width="3"/><rect x="{x + 296}" y="76" width="6" height="14" fill="#FFF3A3"/>')
    s.append(f'<rect x="{x + 88}" y="164" width="222" height="12" rx="4" fill="{red}" {st} stroke-width="4"/>')
    s.append(f'<path d="M{x + 300} 172L{x + 328} 200H{x + 296}Z" fill="{steel}" {st} stroke-width="3"/>')
    # wheels: two big drivers joined by a rod, the cab wheel and the front wheel
    for cx, cy, r in ((x + 140, 176, 24), (x + 215, 176, 24)):
        s.append(f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{navy}" {st} stroke-width="4"/><circle cx="{cx}" cy="{cy}" r="16" fill="none" stroke="#5F6683" stroke-width="3"/><circle cx="{cx}" cy="{cy}" r="7" fill="{yel}"/>')
    s.append(f'<rect x="{x + 136}" y="181" width="84" height="7" rx="3.5" fill="{steel}" {st} stroke-width="2.5"/>')
    for cx, r in ((x + 50, 14), (x + 278, 12)):
        s.append(f'<circle cx="{cx}" cy="{200 - r}" r="{r}" fill="{navy}" {st} stroke-width="4"/><circle cx="{cx}" cy="{200 - r}" r="5" fill="{yel}"/>')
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


def today():
    return os.environ.get('SITE_TODAY') or SITE['TODAY'] or datetime.date.today().isoformat()


def price_now():
    """(price, note) for the build date: the launch price and its note before LAUNCH_END, then the regular price and no note."""
    if today() < SITE['LAUNCH_END']:
        return SITE['PRICE'], SITE['PRICE_NOTE']
    return SITE['PRICE_REGULAR'], ''


def price_line():
    p = price_now()[0]
    return (f'One-time purchase of {e(p)}. No subscription.' if p else 'One-time purchase. No subscription.')


NAV = [('learn.html', 'Learning'), ('parents.html', 'Parents'), ('games.html', 'Games'), ('landing.html#faq', 'FAQ')]


def page(fn, title, desc, body, cur=None, ld=None, style=''):
    url = SITE['BASE'] + ('' if fn.startswith('landing') else fn)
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
<meta property="og:image:alt" content="Whistlestop: your child learns first, then they play. The Game Room on a tablet above a red steam train at sunset">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="icon-192.png" sizes="192x192" type="image/png">
<link rel="apple-touch-icon" href="icon-192.png">
<link rel="stylesheet" href="site.css">{style}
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
     f'No. You can try it for free, and one purchase unlocks everything for good. {e(price_line()) if price_now()[0] else ""}'.strip()),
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



# Direction A's hero picture (owner 2026-12-08: "more dynamic ... something you want to get on and ride if you're 10 or 12 ... coming at
# you"): the Whistlestop engine (the logo's head-on engine: navy smokebox, gold star door, crimson tanks and buffer beam, the lamp)
# charging toward the viewer down a track that runs to a sunset, its subject cars trailing behind. An original drawing in one-point
# perspective: everything is placed in metres (X right, Y up from the rail, Z away from the viewer) and projected, so the fronts keep
# their true shape and every side runs to the vanishing point. Three layers that share one frame (1440x830) so the page can move them:
# a-scene.svg (sky, sun, hills, ground, track; still), a-train.svg (train, shadow, lamp light, dust, speed lines; grows toward you once)
# and a-steam.svg (the plume; drifts back once).
import math as _m

JW, JH = 1440, 830
# owner 2026-12-09: the app tablet is the hero's main picture and the train a small one arriving from the sunset below it: the whole
# picture moves right (_SHIFT) and the horizon moves down (_DROP), so the sky behind the tablet is tall and the track a strip below
_SHIFT, _DROP = 580.0, 140.0
_F, _H, _CX, _CY = 900.0, 1.6, 570.0 + _SHIFT, 600.0 + _DROP   # focal length (px), eye height (m), vanishing point
_XC = 5.0                                       # the track's centre line, right of the eye
INK, RED, RED2, GOLD, YEL, STEEL, NAVY = '#1F2440', '#C93030', '#8F1D27', '#F5A800', '#FFD23F', '#B4BBD0', '#3A3F5C'


def _n(v):
    s = f'{v:.1f}'
    return s[:-2] if s.endswith('.0') else s


_DZ = [0.0]  # how far back the train layers stand (the train and its steam are drawn from Z = 0 at the front of their own model)


def _p(X, Y, Z):
    Z += _DZ[0]
    return (_CX + _F * X / Z, _CY + _F * (_H - Y) / Z)


def _path(pts, attrs):
    d = 'M' + 'L'.join(_n(x) + ' ' + _n(y) for x, y in pts) + 'Z'
    return f'<path d="{d}" {attrs}/>'


def _quad_side(X, y0, y1, z0, z1, attrs):
    """A face in the plane X (a side of the train), from height y0 to y1 and depth z0 to z1."""
    return _path([_p(X, y0, z0), _p(X, y1, z0), _p(X, y1, z1), _p(X, y0, z1)], attrs)


def _quad_ground(x0, x1, z0, z1, attrs, y=0.0):
    return _path([_p(x0, y, z0), _p(x1, y, z0), _p(x1, y, z1), _p(x0, y, z1)], attrs)


def _rect_front(x0, x1, y0, y1, z, attrs, rx=0):
    (a, b), (c, d) = _p(x0, y1, z), _p(x1, y0, z)
    r = f' rx="{_n(rx * _F / z)}"' if rx else ''
    return f'<rect x="{_n(a)}" y="{_n(b)}" width="{_n(c - a)}" height="{_n(d - b)}"{r} {attrs}/>'


def _circ_front(x, y, z, r, attrs):
    cx, cy = _p(x, y, z)
    return f'<circle cx="{_n(cx)}" cy="{_n(cy)}" r="{_n(_F * r / z)}" {attrs}/>'


def _wheel(X, yc, zc, r, attrs, n=20):
    """A circle standing in the plane X (a wheel seen from the side), projected point by point."""
    return _path([_p(X, yc + r * _m.sin(t), zc + r * _m.cos(t)) for t in (2 * _m.pi * i / n for i in range(n))], attrs)


def _hull(pts):
    pts = sorted(set((round(x, 1), round(y, 1)) for x, y in pts))
    def half(ps):
        h = []
        for q in ps:
            while len(h) > 1 and (h[-1][0] - h[-2][0]) * (q[1] - h[-2][1]) - (h[-1][1] - h[-2][1]) * (q[0] - h[-2][0]) <= 0:
                h.pop()
            h.append(q)
        return h
    lo, up = half(pts), half(pts[::-1])
    return lo[:-1] + up[:-1]


def _side_matrix(X, ytop, ybot, z0, z1, w, h):
    """An affine map from a w x h box onto a side panel (for the car labels): near top corner, far top, near bottom."""
    # seen from the left, a side's far end is on the left of the picture, so the words run from the far end to the near end
    (ax, ay), (bx, by), (cx, cy) = _p(X, ytop, z1), _p(X, ytop, z0), _p(X, ybot, z1)
    return f'matrix({(bx - ax) / w:.4f} {(by - ay) / w:.4f} {(cx - ax) / h:.4f} {(cy - ay) / h:.4f} {_n(ax)} {_n(ay)})'


def _svg(body, defs=''):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {JW} {JH}" width="{JW}" height="{JH}">'
            + (f'<defs>{defs}</defs>' if defs else '') + body + '</svg>')


def journey_scene():
    defs = ('<linearGradient id="sk" x1="0" y1="0" x2="0" y2="600" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#11142A"/>'
            '<stop offset=".38" stop-color="#1D2142"/><stop offset=".66" stop-color="#2B3F8C"/><stop offset=".84" stop-color="#A65C68"/>'
            '<stop offset=".94" stop-color="#F28C58"/><stop offset="1" stop-color="#FFC98A"/></linearGradient>'
            '<radialGradient id="sun" cx="' + _n(_CX) + '" cy="600" r="420" gradientTransform="matrix(1 0 0 .42 0 348)" gradientUnits="userSpaceOnUse">'
            '<stop offset="0" stop-color="#FFF4DC"/><stop offset=".18" stop-color="#FFD9A0" stop-opacity=".85"/><stop offset="1" stop-color="#FF9A5C" stop-opacity="0"/></radialGradient>'
            '<linearGradient id="gr" x1="0" y1="600" x2="0" y2="830" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#C98458"/>'
            '<stop offset=".25" stop-color="#8A5548"/><stop offset="1" stop-color="#3A2533"/></linearGradient>'
            '<linearGradient id="bd" x1="0" y1="' + _n(_CY) + '" x2="0" y2="' + str(JH) + '" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#B58F78"/>'
            '<stop offset="1" stop-color="#5E4646"/></linearGradient>'
            '<filter id="bl" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="1.6 4"/></filter>')
    s = [f'<rect width="{JW}" height="{_n(_DROP + 1)}" fill="#11142A"/><g transform="translate(0 {_n(_DROP)})">', f'<rect width="{JW}" height="601" fill="url(#sk)"/>']
    for x, y, r in ((90, 60, 1.6), (240, 140, 1.2), (380, 40, 1.8), (610, 90, 1.3), (760, 30, 1.6), (980, 70, 1.2), (1180, 40, 1.8),
                    (1330, 120, 1.3), (1400, 30, 1.2), (60, 250, 1.1), (300, 300, 1.2), (690, 230, 1.0), (1250, 260, 1.1)):
        s.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#FFF3D6" opacity=".8"/>')
    s.append(f'<ellipse cx="{_n(_CX)}" cy="600" rx="820" ry="260" fill="url(#sun)"/>')
    s.append(f'<circle cx="{_n(_CX)}" cy="600" r="38" fill="#FFF6E0"/>')
    # far hills, two layers, moved with the picture; a mirror image fills in on the left
    hills = []
    hills.append('<path d="M0 600V560C80 540 150 548 230 566C300 552 360 560 420 590H520C600 570 700 540 800 552C900 562 980 530 1090 540'
             'C1200 548 1300 520 1440 536V600Z" fill="#6A4A6E" opacity=".8"/>')
    hills.append('<path d="M0 600V582C120 570 220 580 330 596H600C720 584 860 570 1000 580C1150 590 1300 574 1440 580V600Z" fill="#4C3A5E"/>')
    h = ''.join(hills)
    s.append(f'<g transform="translate({_n(_SHIFT)} 0)">{h}</g><g transform="translate({_n(_SHIFT)} 0) scale(-1 1)">{h}</g>')
    s.append(f'<rect y="600" width="{JW}" height="{JH - 600}" fill="url(#gr)"/></g>')
    # a light path from the sun along the track's bed
    s.append(_quad_ground(_XC - 2.4, _XC + 2.4, 3.2, 900, 'fill="url(#bd)"'))
    # sleepers: near ones blurred by speed
    near, far = [], []
    z = 3.4
    while z < 90:
        a = max(.35, min(1, 9 / z))
        q = _quad_ground(_XC - 1.4, _XC + 1.4, z, z + .26, f'fill="#4A2E26" opacity="{a:.2f}"')
        (near if z < 9 else far).append(q)
        z += .8 if z < 30 else 1.4
    s += far
    s.append('<g filter="url(#bl)" opacity=".85">' + ''.join(near) + '</g>')
    # rails: the steel, then a bright top edge catching the sunset
    for side in (-1, 1):
        x = _XC + side * .75
        s.append(_quad_ground(x - .06, x + .06, 3.2, 900, 'fill="#5F6683"', y=.12))
        s.append(_quad_ground(x - .035, x + .035, 3.2, 900, 'fill="#F3D6B8"', y=.16))
    # speed streaks on the ground beside the track
    for x, z0, z1 in ((_XC - 2.6, 3.4, 7.5), (_XC - 3.6, 3.3, 6.2), (_XC + 2.7, 3.4, 8.5), (_XC - 2.1, 9, 14), (_XC + 3.8, 3.3, 5.8)):
        s.append(_quad_ground(x - .03, x + .03, z0, z1, 'fill="#FFE3B3" opacity=".35"'))
    return _svg(''.join(s), defs)


CARS = [('#2D6BE4', '#1F4FB8', '1+2'), ('#CD3168', '#A61E4D', 'abc'), ('#17804F', '#0F5F3A', '¡Hola!'), ('#0E7C86', '#0A5A62', '')]


TRAIN_DZ = 1.8
# owner 2026-12-09: the same train, smaller and wholly inside the hero ("I don't want it to blast off the screen"): the train and
# steam layers are the 2026-12-08 drawing shrunk uniformly about the vanishing point. That keeps every proportion, and because a
# shrink about the vanishing point maps the ground onto itself, the train still stands on the same track, just further off.
TRAIN_S = .27


def _shrink(body):
    return f'<g transform="translate({_n(_CX * (1 - TRAIN_S))} {_n(_CY * (1 - TRAIN_S))}) scale({TRAIN_S})">{body}</g>'


def journey_train():
    _DZ[0] = TRAIN_DZ
    defs = ('<radialGradient id="glow"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".25" stop-color="#FFF3A3" stop-opacity=".9"/>'
            '<stop offset=".6" stop-color="#FFD23F" stop-opacity=".25"/><stop offset="1" stop-color="#FFD23F" stop-opacity="0"/></radialGradient>'
            '<linearGradient id="beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFF3A3" stop-opacity=".3"/>'
            '<stop offset="1" stop-color="#FFF3A3" stop-opacity="0"/></linearGradient>'
            '<filter id="soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>'
            '<filter id="dust" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="9"/></filter>')
    s = []
    st = f'stroke="{INK}" stroke-linejoin="round"'
    X0 = _XC - 1.5
    # the train's shadow, thrown toward you by the low sun behind it
    s.append(_path([_p(_XC - 1.3, 0, 5.2), _p(_XC + 2.6, 0, 4.6), _p(_XC + 2.4, 0, 22), _p(_XC - 1.4, 0, 22)], 'fill="#1A0F1E" opacity=".45" filter="url(#soft)"'))
    # the subject cars, far to near
    for k in (3, 2, 1, 0):
        c, d, label = CARS[k]
        z0 = 21 + k * 7
        z1 = z0 + 6
        s.append(_rect_front(X0, X0 + 2.9, .75, 2.9, z0, f'fill="{d}" {st} stroke-width="2"'))
        s.append(_quad_side(X0, .75, 2.9, z0, z1, f'fill="{c}" {st} stroke-width="2"'))
        s.append(_quad_side(X0, 2.78, 2.9, z0, z1, 'fill="#FFB66E" opacity=".7"'))  # sunset rim light
        s.append(_quad_side(X0 - .02, .95, 1.05, z0 + .2, z1 - .2, f'fill="{GOLD}"'))
        s.append(_quad_side(X0 - .1, 2.9, 3.12, z0 - .15, z1 + .15, f'fill="{d}" {st} stroke-width="1.5"'))
        m = _side_matrix(X0 - .01, 2.5, 1.3, z0 + .9, z1 - .9, 100, 40)
        s.append(f'<g transform="{m}"><rect width="100" height="40" rx="7" fill="#FFF9EF" stroke="{INK}" stroke-width="2.5"/>')
        if label:
            s.append(f'<text x="50" y="29" text-anchor="middle" font-family="Andika,system-ui,sans-serif" font-size="24" font-weight="700" fill="{d}">{label}</text>')
        else:
            s.append(f'<circle cx="50" cy="20" r="12" fill="#45C6DE" stroke="{d}" stroke-width="3"/><path d="M40 16q10 5 20 0M41 25q9 4 18 0M50 8v24" stroke="{d}" stroke-width="2.5" fill="none"/>')
        s.append('</g>')
        for zc in (z0 + 1.2, z1 - 1.2):
            s.append(_wheel(X0 - .05, .48, zc, .46, f'fill="#2A2F4A" {st} stroke-width="1.5"', 14))
    # the tender
    s.append(_rect_front(X0, X0 + 3, .75, 2.7, 15, f'fill="{RED2}" {st} stroke-width="2.5"'))
    s.append(_quad_side(X0, .75, 2.7, 15, 20, f'fill="{RED}" {st} stroke-width="2.5"'))
    s.append(_quad_side(X0, 2.56, 2.7, 15, 20, 'fill="#FFB66E" opacity=".75"'))
    s.append(_quad_side(X0 - .02, 2.3, 2.38, 15.3, 19.7, f'fill="{GOLD}"'))
    s.append(_quad_side(X0 - .02, .75, 1.05, 15, 20, f'fill="{NAVY}"'))
    for zc in (15.9, 17.5, 19.1):
        s.append(_wheel(X0 - .05, .48, zc, .46, f'fill="#2A2F4A" {st} stroke-width="1.5"', 14))
    # the engine. Cab at the back
    s.append(_rect_front(_XC - 1.6, _XC + 1.6, .9, 3.7, 11.3, f'fill="{RED2}" {st} stroke-width="3"'))
    for x in (_XC - 1.35, _XC + .85):
        s.append(_rect_front(x, x + .5, 2.9, 3.4, 11.29, f'fill="#FFD98A" {st} stroke-width="2"', rx=.08))
    s.append(_quad_side(_XC - 1.6, .9, 3.7, 11.3, 14.4, f'fill="{RED}" {st} stroke-width="3"'))
    s.append(_quad_side(_XC - 1.61, 2.35, 3.3, 11.9, 13.7, f'fill="#FFD98A" {st} stroke-width="2.5"'))
    s.append(_quad_side(_XC - 1.62, 3.15, 3.3, 11.9, 13.7, 'fill="#FFFFFF" opacity=".45"'))
    s.append(_quad_side(_XC - 1.72, 3.7, 3.98, 11.1, 14.6, f'fill="{RED2}" {st} stroke-width="3"'))
    # dome and whistle on top (the whistle gives a little toot)
    s.append(_rect_front(_XC - .42, _XC + .42, 2.85, 3.5, 8.6, f'fill="{RED}" {st} stroke-width="3"', rx=.38))
    s.append(_rect_front(_XC - .08, _XC + .08, 2.85, 3.55, 9.9, f'fill="{GOLD}" {st} stroke-width="2"'))
    s.append(_circ_front(_XC, 3.62, 9.9, .13, f'fill="{YEL}" {st} stroke-width="2"'))
    for i, (dy, dz, r) in enumerate(((.25, .5, .16), (.5, 1.1, .22), (.8, 1.8, .26))):
        s.append(_circ_front(_XC + .1 * i, 3.75 + dy, 9.9 + dz, r, 'fill="#FFFFFF" opacity=".9"'))
    # the chimney (behind the lamp)
    s.append(_rect_front(_XC - .34, _XC + .34, 2.9, 3.68, 7.0, f'fill="{NAVY}" {st} stroke-width="3"'))
    s.append(_quad_side(_XC - .34, 2.9, 3.68, 7.0, 7.5, f'fill="#2A2F4A" {st} stroke-width="2"'))
    s.append(_rect_front(_XC - .5, _XC + .5, 3.66, 3.9, 6.95, f'fill="{GOLD}" {st} stroke-width="3"', rx=.08))
    s.append(_quad_side(_XC - .5, 3.66, 3.9, 6.95, 7.55, f'fill="#C27A00" {st} stroke-width="2"'))
    # running board and the side tanks, crimson with brass rails
    s.append(_quad_side(_XC - 1.62, .55, 1.05, 6.3, 14.4, f'fill="#A8262A" {st} stroke-width="3"'))
    s.append(_quad_side(_XC - 1.63, .92, 1.0, 6.5, 14.2, f'fill="{GOLD}"'))
    s.append(_quad_side(_XC - 1.5, 1.05, 2.9, 6.5, 11.3, f'fill="{RED}" {st} stroke-width="3"'))
    s.append(_quad_side(_XC - 1.5, 2.72, 2.9, 6.5, 11.3, 'fill="#FFB66E" opacity=".8"'))
    s.append(_quad_side(_XC - 1.51, 2.42, 2.5, 6.8, 11.0, f'fill="{GOLD}"'))
    s.append(_quad_side(_XC - 1.51, 1.22, 1.3, 6.8, 11.0, f'fill="{GOLD}"'))
    # wheels: three red drivers with brass hubs, a rod between them, a trailing wheel
    for zc in (7.9, 9.6, 11.3):
        s.append(_wheel(_XC - 1.66, .75, zc, .75, f'fill="#2A2F4A" {st} stroke-width="3"'))
        s.append(_wheel(_XC - 1.67, .75, zc, .58, f'fill="{RED}"'))
        for t in range(0, 360, 45):
            a = _m.radians(t)
            p1, p2 = _p(_XC - 1.68, .75, zc), _p(_XC - 1.68, .75 + .58 * _m.sin(a), zc + .58 * _m.cos(a))
            s.append(f'<path d="M{_n(p1[0])} {_n(p1[1])}L{_n(p2[0])} {_n(p2[1])}" stroke="{RED2}" stroke-width="3"/>')
        s.append(_wheel(_XC - 1.68, .75, zc, .2, f'fill="{YEL}" {st} stroke-width="2"', 12))
    s.append(_path([_p(_XC - 1.72, .56, 7.9), _p(_XC - 1.72, .7, 7.9), _p(_XC - 1.72, .7, 11.3), _p(_XC - 1.72, .56, 11.3)], f'fill="#E7EAF3" {st} stroke-width="2"'))
    s.append(_wheel(_XC - 1.66, .5, 13.2, .5, f'fill="#2A2F4A" {st} stroke-width="2"', 16))
    s.append(_wheel(_XC - 1.67, .5, 13.2, .18, f'fill="{YEL}"', 10))
    # the front: tanks' faces (crimson, the right edge in shade), the lamps at the corners
    s.append(_rect_front(_XC - 1.5, _XC + 1.5, 1.05, 2.9, 6.5, f'fill="{RED}" {st} stroke-width="3.5"', rx=.08))
    s.append(_rect_front(_XC + 1.12, _XC + 1.5, 1.05, 2.9, 6.49, f'fill="{RED2}"'))
    s.append(_rect_front(_XC - 1.32, _XC - .98, 2.42, 2.76, 6.48, f'fill="{YEL}" {st} stroke-width="2.5"', rx=.06))
    s.append(_rect_front(_XC + .98, _XC + 1.32, 2.42, 2.76, 6.48, f'fill="{GOLD}" {st} stroke-width="2.5"', rx=.06))
    # the smokebox: navy, with depth, a ring of brass rivets, the gold door and its crimson star
    cs = [_p(_XC + 1.0 * _m.cos(t), 2.0 + 1.0 * _m.sin(t), z) for z in (6.25, 6.6) for t in (2 * _m.pi * i / 40 for i in range(40))]
    s.append(_path(_hull(cs), f'fill="{INK}" {st} stroke-width="3"'))
    s.append(_circ_front(_XC, 2.0, 6.25, 1.0, f'fill="{INK}"'))
    s.append(_circ_front(_XC, 2.0, 6.25, .82, f'fill="{NAVY}"'))
    s.append(_path([_p(_XC + .82 * _m.cos(t), 2.0 + .82 * _m.sin(t), 6.25) for t in (_m.pi * (.55 + .4 * i / 12) for i in range(13))] +
                   [_p(_XC + .6 * _m.cos(t), 2.0 + .6 * _m.sin(t), 6.25) for t in (_m.pi * (.95 - .4 * i / 12) for i in range(13))], 'fill="#5F6683" opacity=".8"'))
    for i in range(14):
        t = 2 * _m.pi * i / 14
        s.append(_circ_front(_XC + .91 * _m.cos(t), 2.0 + .91 * _m.sin(t), 6.24, .045, f'fill="{GOLD}"'))
    s.append(_circ_front(_XC, 2.0, 6.24, .38, f'fill="#C27A00"'))
    s.append(_circ_front(_XC - .02, 2.02, 6.23, .32, f'fill="{YEL}"'))
    cx, cy = _p(_XC - .02, 2.02, 6.23)
    k = _F / 6.23 * .22
    star = ' '.join(f'{_n(cx + k * (1 if i % 2 == 0 else .45) * _m.sin(_m.pi * i / 5))} {_n(cy - k * (1 if i % 2 == 0 else .45) * _m.cos(_m.pi * i / 5))}' for i in range(10))
    s.append(f'<path d="M{star}Z" fill="{RED}"/>')
    # buffer beam with its brass buffers, and the steel pilot below
    s.append(_quad_side(_XC - 1.65, .55, 1.05, 6.2, 6.5, f'fill="{RED2}" {st} stroke-width="2.5"'))
    s.append(_rect_front(_XC - 1.65, _XC + 1.65, .55, 1.05, 6.2, f'fill="{RED}" {st} stroke-width="3.5"', rx=.05))
    s.append(_rect_front(_XC - 1.6, _XC + 1.6, .92, 1.0, 6.19, f'fill="{GOLD}"'))
    for x in (-1.25, 1.25):
        s.append(_rect_front(_XC + x - .07, _XC + x + .07, .72, .88, 6.0, f'fill="{STEEL}"'))
        s.append(_circ_front(_XC + x, .8, 5.95, .2, f'fill="{YEL}" {st} stroke-width="3"'))
    a, b = _p(_XC - 1.3, .55, 6.1), _p(_XC + 1.3, .55, 6.1)
    c, d = _p(_XC + .75, .06, 5.8), _p(_XC - .75, .06, 5.8)
    s.append(_path([a, b, c, d], f'fill="{STEEL}" {st} stroke-width="3"'))
    for i in range(1, 6):
        u = i / 6
        top, bot = (a[0] + (b[0] - a[0]) * u, a[1]), (d[0] + (c[0] - d[0]) * u, d[1])
        s.append(f'<path d="M{_n(top[0])} {_n(top[1])}L{_n(bot[0])} {_n(bot[1])}" stroke="{INK}" stroke-width="3"/>')
    # the headlamp on top, its light thrown toward you
    lx, ly = _p(_XC, 3.18, 6.35)
    s.append(_path([_p(_XC - .3, 3.18, 6.35), _p(_XC + .3, 3.4, 6.35), _p(_XC + 1.5, 4.0, 3.8), _p(_XC + .7, 2.7, 3.8)], 'fill="url(#beam)"'))
    s.append(_rect_front(_XC - .36, _XC + .36, 2.86, 3.5, 6.4, f'fill="{NAVY}" {st} stroke-width="3"', rx=.12))
    s.append(_circ_front(_XC, 3.18, 6.35, .27, f'fill="{GOLD}" {st} stroke-width="3"'))
    s.append(_circ_front(_XC, 3.18, 6.34, .2, 'fill="#FFF3A3"'))
    s.append(f'<circle cx="{_n(lx)}" cy="{_n(ly)}" r="{_n(_F * 1.75 / (6.35 + _DZ[0]))}" fill="url(#glow)"/>')
    # dust kicked up at the wheels
    for x, y, z, r, o in ((_XC - 2.0, .3, 6.6, .55, .45), (_XC - 2.3, .45, 8.2, .7, .35), (_XC - 2.4, .55, 10.5, .85, .25), (_XC + 1.9, .25, 5.9, .5, .4), (_XC - .2, .2, 5.6, .6, .35)):
        s.append(_circ_front(x, y, z, r, f'fill="#F2CFA0" opacity="{o}" filter="url(#dust)"'))
    # speed lines streaming back past the train
    for X, Y, z0, z1 in ((_XC - 2.3, 1.6, 6.4, 13), (_XC - 2.7, 2.6, 6.0, 11), (_XC - 2.1, 3.5, 7.2, 15), (_XC - 3.0, .9, 5.8, 10), (_XC + 2.2, 3.0, 5.6, 9)):
        s.append(_path([_p(X, Y - .03, z0), _p(X, Y + .03, z0), _p(X, Y, z1)], 'fill="#FFF9EF" opacity=".55"'))
    _DZ[0] = 0.0
    return _svg(_shrink(''.join(s)), defs)


def journey_steam():
    """The plume from the chimney, streaming back and up over the train: lit puffs over their own shade."""
    _DZ[0] = TRAIN_DZ
    s = []
    pts = []
    for i in range(12):  # a curling column: it rises, swings out and back, and grows as it streams behind the train
        X = _XC + .55 * _m.sin(i * .75) + .1 * i
        Y = 4.1 + .5 * i
        Z = 7.0 + .8 * i
        r = .38 + .16 * i
        pts.append((X, Y, Z, r))
        for j, (dx, dy, f) in enumerate(((.7, .2, .55), (-.6, .45, .5))):
            if i > 2 and (i + j) % 2:
                pts.append((X + dx * r, Y + dy * r, Z + .2, r * f))
    pts.sort(key=lambda q: -q[2])
    for X, Y, Z, r in pts:
        s.append(_circ_front(X + r * .22, Y - r * .28, Z, r, 'fill="#AEB5CF"'))
    for X, Y, Z, r in pts:
        s.append(_circ_front(X - r * .06, Y + r * .06, Z, r * .86, 'fill="#FFFFFF"'))
    _DZ[0] = 0.0
    return _svg(_shrink(f'<g opacity=".96">{"".join(s)}</g>'))


# ---------------------------------------------------------------- the home page's hero
PILLS = (('noads', 'No ads'), ('lock', 'No accounts'), ('eye', 'No tracking'), ('offline', 'Works offline'))
EYEBROW = 'Math · Reading · Spanish · Science'
H1 = 'Your child learns first. Then they play.'
LEAD = ('Whistlestop teaches math, reading, Spanish, science and geography with short spoken lessons and hints that show why an answer '
        'was wrong. Then your child plays real games with the game time they earn by learning.')
STATIONS = ['Pre-K', 'K', '1st', '2nd', '3rd', '4th', '5th', '6th']
# owner 2026-12-09: the hero shows the Game Room ("pick a different app screenshot, the one you have is pretty bland"); its words are
# the approved description of the same screenshot further down the page
GAMES_ALT = 'The Game Room: game time left, today\'s challenges, Hill Climb, Coloring and Block Builder'


def pills(cls='pills'):
    return f'<ul class="{cls}" aria-label="Safe by design">' + ''.join(f'<li>{ico(i)}{t}</li>' for i, t in PILLS) + '</ul>'


def copy_block():
    return (f'<p class="eyebrow">{EYEBROW}</p>\n<h1>{H1}</h1>\n<p class="lead">{LEAD}</p>\n{cta("hero")}\n'
            f'<p class="fine">Free to try. {e(price_line())}</p>')


def hero():
    """The Journey (owner's pick 2026-12-08; 2026-12-09: the train smaller and contained, and the real app in the hero "so everybody
    understands"): the words in the calm evening sky, the app on a tablet, and the Whistlestop engine coming down the track beside it
    into the sunset (picture layers a-scene, a-train, a-steam). The grades stand as signs along the platform below. The tablet comes
    first in the page, so it is the first picture loaded; on a phone the order is words, tablet, train."""
    st = ''.join(f'<li>{g}</li>' for g in STATIONS)
    return f'''<section class="hero hA">
<div class="hA-stage">
<div class="hA-app">{tablet('games', GAMES_ALT, eager=True, sizes='(min-width: 1200px) 47vw, (min-width: 640px) 560px, 92vw')}</div>
<div class="hA-art">
<img class="hA-l" src="img/a-scene.svg" width="1440" height="830" alt="" decoding="async">
<img class="hA-l hA-train" src="img/a-train.svg" width="1440" height="830" alt="The red Whistlestop engine coming down the track toward you into the sunset, its headlamp glowing and steam streaming back, pulling cars for Math, Reading, Spanish and Discover" decoding="async">
<img class="hA-l hA-steam" src="img/a-steam.svg" width="1440" height="830" alt="" decoding="async">
</div>
<div class="wrap hA-copy">
{copy_block()}
</div>
</div>
<div class="hA-platform"><div class="wrap"><ol class="stations" aria-label="The stations along the line are the grades, Pre-K to 6th">{st}</ol></div></div>
<div class="wrap hA-foot">{pills()}</div>
</section>'''


# ---------------------------------------------------------------- site-hero2: three options for the owner (SITE HERO, env SITE_HERO)
# The brief (owner 2026-12-09): parents come first, so the learning screen leads and the game is second; one glance says the child
# learns and that learning earns the game time. Every picture is a real app screen (tools/site-shots.js: why, earn, games, hill,
# phone-games); the words are the approved ones (the hero's headline and lines, the "How it works" labels Learn / Earn game time /
# Play, and "learning earns playing" from its line). The approved train and sunset stay (a-scene, a-train, a-steam).
def hero_kind():
    return (os.environ.get('SITE_HERO') or SITE['HERO']).upper()


WHY_ALT = 'A wrong answer to 8 minus 2: the hint says look at the sign, it says take away, and shows 8 blocks with 2 crossed out'
EARN_ALT = 'The end of a learning round: 10 out of 10, three stars, and plus 4 and a half minutes of game time'
HILL_ALT = 'Hill Climb: the pet drives a red 4x4 truck over green hills'
TRAIN_ALT = ('The red Whistlestop engine coming down the track toward you into the sunset, its headlamp glowing and steam streaming '
             'back, pulling cars for Math, Reading, Spanish and Discover')


def _hero_wrap(kind, pic):
    st = ''.join(f'<li>{g}</li>' for g in STATIONS)
    return (f'<section class="hero hA h{kind}">\n<div class="hA-stage">\n<div class="hA-app">{pic}</div>\n<div class="hA-art">\n'
            '<img class="hA-l" src="img/a-scene.svg" width="1440" height="830" alt="" decoding="async">\n'
            f'<img class="hA-l hA-train" src="img/a-train.svg" width="1440" height="830" alt="{TRAIN_ALT}" decoding="async">\n'
            '<img class="hA-l hA-steam" src="img/a-steam.svg" width="1440" height="830" alt="" decoding="async">\n</div>\n'
            f'<div class="wrap hA-copy">\n{copy_block()}\n</div>\n</div>\n'
            f'<div class="hA-platform"><div class="wrap"><ol class="stations" aria-label="The stations along the line are the grades, Pre-K to 6th">{st}</ol></div></div>\n'
            f'<div class="wrap hA-foot">{pills()}</div>\n</section>')


def _lab(n, t):
    return f'<p class="lab"><span class="n">{n}</span>{t}</p>'


def _img(n, w, h, alt, sizes, ld, ws):
    return (f'<img src="img/{n}-{ws[0]}.webp" srcset="img/{n}-{ws[1]}.webp {ws[1]}w, img/{n}-{ws[0]}.webp {ws[0]}w" sizes="{sizes}" '
            f'width="{w}" height="{h}" alt="{e(alt)}" decoding="async"{ld}>')


HI, LZ = ' fetchpriority="high"', ' loading="lazy"'


def hero_b():
    """B: Learn, Earn, Play as three cars on the rail, pulled by the Whistlestop engine (the site's own side-view train art)."""
    SZ = '(min-width: 1200px) 330px, (min-width: 640px) 30vw, 92vw'
    cars = [('why', WHY_ALT, 'Learn', HI), ('earncard', EARN_ALT, 'Earn game time', HI), ('games', GAMES_ALT, 'Play', LZ)]
    lis = ''.join(f'<li class="car">{_lab(i + 1, t)}<div class="tab">'
                  f'{_img(n, *((980, 530, a, SZ, ld, (980, 490)) if n == "earncard" else (1280, 800, a, SZ, ld, (1280, 640))))}</div></li>'
                  for i, (n, a, t, ld) in enumerate(cars))
    pic = (f'<ol class="hB-cars" aria-label="How it works">{lis}<li class="hB-eng" aria-hidden="true">'
           '<img src="img/engine.svg" width="345" height="226" alt="" decoding="async"></li></ol><div class="rail" aria-hidden="true"></div>')
    return _hero_wrap('B', pic)


def hero_c():
    """C: the lesson tablet in front, large (a "see why" hint), the Game Room on a phone behind it, and "Learning earns playing"."""
    pic = ('<div class="hC-pic"><div class="hC-ph">'
           f'{_img("phone-games", 780, 1688, GAMES_ALT + ", on a phone", "(min-width: 1200px) 170px, 26vw", LZ, (780, 390))}</div>'
           f'{tablet("why", WHY_ALT, eager=True, sizes="(min-width: 1200px) 480px, 76vw")}'
           f'<p class="hC-badge">{ico("arrow")}Learning earns playing</p></div>')
    return _hero_wrap('C', pic)


def hero_d():
    """D: the earning moment itself: the lesson tablet in front, the real "+4 1/2 min of game time!" card handed out like a ticket,
    and the game it buys (Hill Climb) smaller behind it, toward the sunset."""
    pic = ('<div class="hD-pic">'
           f'<div class="hD-play">{_lab(3, "Play")}<div class="tab">{_img("hill", 1280, 800, HILL_ALT, "(min-width: 1200px) 240px, 37vw", LZ, (640, 1280))}</div></div>'
           f'<div class="hD-learn">{_lab(1, "Learn")}{tablet("why", WHY_ALT, eager=True, sizes="(min-width: 1200px) 470px, 76vw")}</div>'
           f'<div class="hD-earn">{_lab(2, "Earn game time")}{_img("earncard", 980, 530, EARN_ALT, "(min-width: 1200px) 290px, 48vw", HI, (980, 490))}</div>'
           '</div>')
    return _hero_wrap('D', pic)


# E (owner 2026-12-09, on D: "it looks like it's an app for first graders if you don't read the text"): D with a grid of real lessons
# across the grades and subjects in place of the one 1st-grade screen. Each tile pops out larger on hover, keyboard focus or a tap
# (CSS only: tabindex, :hover / :focus; no motion with reduced motion). Tiles: tools/site-shots.js g-* (and why), site.py --img.
TILES = [('g-pk-math', 'Pre-K · Math', 'Pre-K math: how many stars? Five stars, a speaker button, and the answers 4, 1 and 5'),
         ('why', '1st · Math', WHY_ALT),
         ('g-3-read', '3rd · Reading', "3rd grade reading: a short story, The Lost Kite, and the question What color was Mia's kite?"),
         ('g-es', 'Spanish', 'Spanish: tap the picture for el pato, with a bird, a fish and a duck'),
         ('g-5-sci', '5th · Science', '5th grade science: match each layer of the Earth, crust, mantle and core, to what it is'),
         ('g-6-math', '6th · Math', '6th grade math: put the pin on minus 8 on a number line from minus 10 to 0')]
E_GRADES = 'Pre-K to 6th grade'


def hero_e():
    tiles = ''.join(f'<li><figure class="tile" tabindex="0"><div class="tile-s">'
                    f'{_img("tile-" + n, 1280, 800, a, "(min-width: 1200px) 400px, 80vw", "", (800, 400))}</div>'
                    f'<figcaption>{e(t)}</figcaption></figure></li>' for n, t, a in TILES)
    pic = ('<div class="hE-pic">'
           f'<div class="hE-learn"><p class="lab"><span class="n">1</span>Learn<span class="hE-gr">{E_GRADES}</span></p>'
           f'<ul class="hE-grid" aria-label="Lessons from {E_GRADES}">{tiles}</ul></div>'
           f'<div class="hE-earn">{_lab(2, "Earn game time")}{_img("earncard", 980, 530, EARN_ALT, "(min-width: 1200px) 300px, 48vw", "", (980, 490))}</div>'
           f'<div class="hE-play">{_lab(3, "Play")}<div class="tab">{_img("hill", 1280, 800, HILL_ALT, "(min-width: 1200px) 150px, 40vw", LZ, (640, 1280))}</div></div>'
           '</div>')
    return _hero_wrap('E', pic)


def story():
    """Why Whistlestop (owner 2026-12-08: say why it is called that): the name, the short stops, a map of stops for every subject."""
    rt = [('m', 'Math', 4), ('r', 'Reading', 6), ('e', 'Spanish', 3), ('d', 'Discover', 2)]
    routes = ''.join(f'<li class="rt rt-{k}"><b>{n}</b><span class="stops" aria-hidden="true">' +
                     ''.join('<i class="{}"></i>'.format('done' if j < done else 'here' if j == done else 'next') for j in range(9)) +
                     '</span></li>' for k, n, done in rt)
    return f'''<section class="story" aria-labelledby="story-h">
<div class="wrap story-in">
<div class="story-copy">
<p class="eyebrow">Why Whistlestop</p>
<h2 id="story-h">Short stops on a long journey</h2>
<p>A whistle-stop is a small station where the train pauses for a moment, then rolls on. Every Whistlestop lesson is a stop like that: a few minutes, one skill, then on to the next.</p>
<p>Each subject has its own map of stops, so your child always sees where they are and what comes next. Stop by stop, the journey runs from Pre-K to 6th grade.</p>
</div>
<div class="story-map"><p class="story-cap">A map of stops for every subject</p><ul class="routes">{routes}</ul></div>
</div>
</section>'''


def home():
    grades = ''.join(f'<li class="g"><b class="gr">{g}</b><p><span class="m">Math</span> {e(m)}</p><p><span class="r">Reading</span> {e(r)}</p></li>' for g, m, r in GRADES)
    faq = ''.join(f'<details><summary>{e(q)}{ico("down", "i dn")}</summary><p>{a}</p></details>' for q, a in FAQ)
    price, pnote = price_now()
    note = f'<p class="note">{e(pnote)}</p>' if price and pnote else ''
    pricebig = f'<p class="price">{e(price)}</p>' if price else ''
    games = ''.join(f'<li>{e(g)}</li>' for g in ('Hill Climb', 'Sky Hop', 'Block Builder', 'Star Rally', 'Snack Stand', 'Art Studio'))
    body = f'''
{ {'B': hero_b, 'C': hero_c, 'D': hero_d, 'E': hero_e}.get(hero_kind(), hero)() }
{story()}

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
<img class="train" src="img/train.svg" width="1000" height="226" alt="">
<div class="rail" aria-hidden="true"></div>
<h2 id="final-h">All aboard for a little learning every day</h2>
<p class="sub">Free to try. {e(price_line())}</p>
{cta('final', light=True)}
</div>
</section>
'''
    return page('landing.html', 'Whistlestop: Math, Reading, Spanish & Science, Pre-K to 6th Grade',
                'A math, reading, Spanish, science and geography app for Pre-K to 6th grade. Short lessons, hints that show why an answer was wrong, and games earned by learning. No ads, no accounts, works offline.',
                body, ld=app_ld(), style='\n<style>' + HOME_CSS + HERO_CSS.get(hero_kind(), '') + '</style>')


def app_ld():
    """The home page's structured data. Offers only once the listing is public: the free download, and the one-time unlock at the
    price for the build date (the launch price valid until the day before LAUNCH_END, then the regular price, or none if unknown)."""
    # 'name' is the Play listing's own name (Play's 30-character limit), so it stays "Whistlestop: Math & Reading"
    ld = {'@context': 'https://schema.org', '@type': 'SoftwareApplication', 'name': 'Whistlestop: Math & Reading',
          'operatingSystem': 'Android, ChromeOS', 'applicationCategory': 'EducationalApplication',
          'description': 'Math, reading, Spanish, science and geography practice for Pre-K to 6th grade. Learn first, then play. No ads, no accounts, no tracking. Works offline.',
          'image': SITE['BASE'] + 'og.jpg', 'url': SITE['BASE'],
          'audience': {'@type': 'EducationalAudience', 'educationalRole': 'student'}}
    if not SITE['PRE_LAUNCH']:
        # true once the listing is public: the app is a free download (the unlock is an in-app purchase)
        offers = [{'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}]
        price, note = price_now()
        if price:
            unlock = {'@type': 'Offer', 'name': 'Unlock everything (one-time in-app purchase)', 'price': price.lstrip('$'), 'priceCurrency': 'USD'}
            if note:
                unlock['priceValidUntil'] = (datetime.date.fromisoformat(SITE['LAUNCH_END']) - datetime.timedelta(days=1)).isoformat()
            offers.append(unlock)
        ld['offers'] = offers
        ld['downloadUrl'] = SITE['BUY_URL']
    return ld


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
<li><b>Unlock everything</b> with one purchase in the grown-up area{(" (" + e(price_now()[0]) + ")") if price_now()[0] else ""}: every stop from Pre-K to 6th grade, Brain Teasers, and up to 4 children. No subscription.</li>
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



# The home page's hero and its "Why Whistlestop" band: inline in landing.html, the rest is site.css. Text on the fixed dark sky:
# #FFF9EF / #E4E7F5 / #FFD23F on navy, all at least 6:1 (measured over the picture, under its shade, from 1200 to 1920 px); the gold
# button has --ink text (9.9:1). Motion: the train comes toward you and the steam drifts once; nothing moves with reduced motion.
STORY_CSS = '''
.story{padding:64px 0}
.story-in{display:grid;gap:32px;align-items:center}
@media (min-width:900px){.story-in{grid-template-columns:1fr 1fr;gap:56px}}
.story-copy p:not(.eyebrow){font-size:19px;color:var(--ink-2)}
.story-map{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:22px 24px;box-shadow:var(--shadow)}
.story-cap{font-weight:700;margin:0 0 16px}
.routes{list-style:none;margin:0;padding:0;display:grid;gap:16px}
.rt{display:grid;grid-template-columns:84px 1fr;align-items:center;gap:10px}
.rt b{font-size:17px;color:var(--c)}
.stops{display:flex;justify-content:space-between;align-items:center;position:relative}
.stops::before{content:"";position:absolute;left:8px;right:8px;top:50%;height:4px;margin-top:-2px;background:var(--line);border-radius:2px}
.stops i{position:relative;width:16px;height:16px;border-radius:50%;background:var(--surface);border:3px solid var(--c)}
.stops i.done{background:var(--c)}
.stops i.here{width:26px;height:26px;background:var(--gold-2);border:4px solid var(--brand)}
.rt-m{--c:var(--math)}.rt-r{--c:var(--read)}.rt-e{--c:var(--es)}.rt-d{--c:var(--disc)}
'''

HOME_CSS = STORY_CSS + '''
.hA{padding:0;background:var(--paper)}
.hA-stage{position:relative;display:flex;flex-direction:column;color:#FFF9EF;background:linear-gradient(#11142A,#1A1E3D)}
.hA-copy{order:1;position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;padding-top:40px}
.hA-app{order:2;position:relative;z-index:2;width:min(560px,calc(100% - 32px));margin:32px auto 0}
.hA-app .tab{box-shadow:0 18px 40px rgba(0,0,0,.45)}
/* narrower windows (words, then the tablet, then the train): a window on the picture around the train and its cars, edges faded */
.hA-art{order:3;position:relative;overflow:hidden;width:min(520px,100%);margin:0 auto;aspect-ratio:480/330;
-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.hA-l{position:absolute;left:-200%;bottom:0;width:300%;height:auto;max-width:none}
.hA .eyebrow{color:#FFD23F}
.hA h1{color:#FFF9EF;max-width:13em}
.hA .lead{color:#E4E7F5;max-width:36em}
.hA .cta{justify-content:center;margin:14px 0 6px}
.hA .soon{color:#FFF9EF;justify-content:center}
.hA .fine{color:#E4E7F5;margin:0}
.hA .try{color:#FFF9EF}
.hA .btn{background:#FFC93C;color:#1F2440;box-shadow:0 4px 0 #C27A00}
.hA .btn:focus-visible{outline-color:#FFF9EF}
/* a wide, tall enough window: the picture fills the hero; the words sit in the sky on the left, over a soft shade; the tablet is in
   the middle of the sky and the train comes down the line to its right, wholly inside the picture */
@media (min-width:1200px) and (min-height:760px){
.hA-stage{display:block;height:clamp(700px,calc(100vh - 136px),900px)}
.hA-art{position:absolute;inset:0;width:auto;margin:0;aspect-ratio:auto;-webkit-mask-image:none;mask-image:none}
.hA-l{inset:0;left:0;bottom:0;width:100%;height:100%;object-fit:cover;object-position:60% 100%}
.hA-art::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(17,20,42,.9),rgba(17,20,42,.88) calc(50% - 30px),rgba(17,20,42,.4) calc(50% + 20px),rgba(17,20,42,0) calc(50% + 120px))}
.hA-app{position:absolute;left:calc(50% - 10px);top:28px;width:min(calc(50% - 40px),760px);margin:0}
.hA-copy{align-items:flex-start;text-align:left;padding-top:52px}
.hA .hA-copy>*{max-width:540px}
.hA h1{font-size:52px}
.hA .cta,.hA .soon{justify-content:flex-start}}
.hA-train{transform-origin:79.9% 89.2%;animation:approach 2.2s cubic-bezier(.15,.75,.25,1) both}
@keyframes approach{from{transform:scale(.84);opacity:0}35%{opacity:1}to{transform:none;opacity:1}}
.hA-steam{transform-origin:86.8% 84.3%;animation:drift 3s ease-out .3s both}
@keyframes drift{from{transform:translate(4%,5%) scale(.8);opacity:0}to{transform:none;opacity:1}}
@media (prefers-reduced-motion:reduce){.hA-train,.hA-steam{animation:none}}
.hA-platform{background:#1F2440;border-top:5px solid #F5A800;padding:12px 0}
.stations{list-style:none;margin:0;padding:0;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px}
.stations li{background:#FFF9EF;color:#1F2440;font-weight:700;font-size:16px;line-height:1.3;padding:4px 12px;border-radius:7px;border-bottom:3px solid #C93030}
@media (max-width:560px){.stations{gap:4px}.stations li{padding:3px 6px}}
.hA-foot{display:flex;justify-content:center;padding-top:20px;padding-bottom:40px}
.hA .pills{justify-content:center;margin:0}
.story{background:var(--surface)}
'''

# site-hero2: each option's own CSS, after HOME_CSS (the A hero's), which it adjusts. Labels: the "How it works" step numbers.
_LAB = '''
.hA .lab{display:inline-flex;align-items:center;gap:8px;margin:0 0 8px;font-weight:700;font-size:17px;line-height:1.2;color:#FFF9EF}
.hA .lab .n{width:28px;height:28px;font-size:16px;background:#FFC93C;color:#1F2440}
'''
HERO_CSS = {'B': _LAB + '''
.hB .hA-app{width:calc(100% - 32px);max-width:620px}
.hB-cars{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:14px 12px}
.hB .car:first-child{grid-column:1/-1}
.hB .car{position:relative;display:flex;flex-direction:column}
.hB .car .tab{padding:6px;border-radius:14px}.hB .car .tab img{border-radius:8px}
.hB .car .tab img[src*=earncard]{aspect-ratio:16/10;object-fit:contain;background:#FFF9EF}
.hB .car::after{content:"";display:block;height:26px;margin:-2px 6% 0;background:radial-gradient(circle at 20% 15px,#FFD23F 0 3px,#3A3F5C 4px 10px,#11142A 11px 12px,transparent 13px),radial-gradient(circle at 80% 15px,#FFD23F 0 3px,#3A3F5C 4px 10px,#11142A 11px 12px,transparent 13px),linear-gradient(#C93030,#C93030) 0 0/100% 9px no-repeat}
.hB-eng{display:none}
.hB .rail{margin:-4px 0 0}
@media (min-width:640px){.hB-cars{grid-template-columns:repeat(3,1fr)}.hB .car:first-child{grid-column:auto}}
@media (min-width:1200px) and (min-height:760px){
.hB .hA-stage{display:grid;height:auto;grid-template-columns:1fr 1fr;grid-template-rows:auto auto}
.hB .hA-copy{grid-area:1/1/2/2;max-width:none;margin:0;padding:22px 0 10px max(20px,calc(50vw - 570px))}
.hB .hA-copy>*{max-width:530px}
.hB .eyebrow{margin-bottom:6px}.hB h1{font-size:40px;margin-bottom:8px}.hB .lead{font-size:18px;margin-bottom:6px}.hB .cta{margin:6px 0 2px;gap:8px 18px}.hB .btn-lg{min-height:52px;font-size:19px;padding:10px 24px}
.hB .hA-art{grid-area:1/2/2/3;position:relative;inset:auto;width:min(470px,100%);aspect-ratio:480/330;margin:18px max(20px,calc(50vw - 570px)) 0 auto;
-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 12%,#000 92%,transparent)}
.hB .hA-art::after{content:none}
.hB .hA-l{inset:auto;left:-200%;bottom:0;width:300%;height:auto;object-fit:fill}
.hB .hA-app{grid-area:2/1/3/3;position:relative;left:auto;top:auto;width:min(1040px,calc(100% - 40px));max-width:none;margin:0 auto}
.hB-cars{grid-template-columns:1fr 1fr 1fr 130px;align-items:end;gap:0 16px}
.hB-eng{display:block}.hB-eng img{display:block;width:130px;height:auto;margin-bottom:-4px}
.hB .car:not(:first-child)::before{content:"";position:absolute;left:-17px;bottom:13px;width:18px;height:5px;background:#3A3F5C}
}
''', 'C': '''
.hC-pic{position:relative;padding:5% 21% 0 0}
.hC .hC-pic>.tab{position:relative;z-index:2}
.hC-ph{position:absolute;right:0;top:0;width:27%;background:#0B0D1A;padding:5px;border-radius:18px;box-shadow:0 14px 30px rgba(0,0,0,.5);z-index:1}
.hC-ph img{display:block;width:100%;height:auto;border-radius:13px}
.hC-badge{position:absolute;z-index:3;right:0;bottom:-14px;display:flex;align-items:center;gap:8px;margin:0;padding:8px 16px 8px 12px;border-radius:999px;background:#FFC93C;color:#1F2440;font-weight:700;font-size:17px;line-height:1.2;box-shadow:0 6px 16px rgba(0,0,0,.35)}
.hC-badge .i{width:22px;height:22px}
.hC .hA-app .tab{box-shadow:0 18px 40px rgba(0,0,0,.45)}
@media (max-width:640px){.hC-badge{font-size:16px;padding:6px 12px 6px 10px}}
@media (min-width:1200px) and (min-height:760px){.hC .hA-app{top:36px}}
''', 'D': _LAB + '''
.hD-pic{position:relative;padding:12% 0 19% 0}
.hD-learn{position:relative;z-index:2;width:80%}
.hD-play{position:absolute;z-index:1;right:0;top:0;width:38%;text-align:right}
.hD-play .tab{padding:5px;border-radius:12px}.hD-play .tab img{border-radius:7px}
.hD-earn{position:absolute;z-index:3;right:0;bottom:0;width:50%;text-align:right}
.hD-earn img{display:block;width:100%;height:auto;border-radius:16px;border:3px solid #FFC93C;box-shadow:0 14px 30px rgba(0,0,0,.5);transform:rotate(-2deg)}
.hD .lab{margin-bottom:6px}
/* narrow windows: Learn across the top, then Earn game time and Play side by side (nothing overlaps) */
@media (max-width:640px){.hD-pic{display:grid;grid-template-columns:1.25fr 1fr;gap:16px 12px;padding:0;align-items:start}
.hD-learn{grid-column:1/-1;order:1;width:auto}.hD-earn{order:2}.hD-play{order:3}
.hD-earn,.hD-play{position:static;width:auto;text-align:left}.hD-earn img{transform:none;border-radius:12px}
.hD .lab{font-size:16px;gap:6px}.hD .lab .n{width:24px;height:24px}}
@media (min-width:1200px) and (min-height:760px){.hD .hA-app{top:10px}}
''', 'E': _LAB + '''
.hE-pic{display:grid;grid-template-columns:1.2fr 1fr;gap:18px 16px;align-items:start}
.hE-learn{grid-column:1/-1}
.hE-gr{font-weight:400;color:#FFD23F;margin-left:4px}
.hE-gr::before{content:"· ";color:#E4E7F5}
.hE-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
.tile{position:relative;margin:0;border-radius:12px;outline:none;transition:transform .2s ease-out;transform-origin:50% 50%;cursor:zoom-in}
.tile-s{background:#0B0D1A;padding:4px;border-radius:12px;box-shadow:0 8px 20px rgba(0,0,0,.4)}
.tile img{display:block;width:100%;height:auto;border-radius:8px}
.tile figcaption{margin-top:6px;font-weight:700;font-size:16px;line-height:1.2;color:#FFF9EF}
/* pop out: twice the size, over its neighbours, toward the middle of the grid so it stays in the picture */
.tile:hover,.tile:focus{z-index:4;transform:scale(1.9);cursor:default}
.tile:hover .tile-s,.tile:focus .tile-s{box-shadow:0 10px 24px rgba(0,0,0,.6)}
.tile:hover figcaption,.tile:focus figcaption{opacity:0}
.tile:focus-visible .tile-s{outline:3px solid #FFD23F;outline-offset:2px}
.hE-grid li:nth-child(odd) .tile{transform-origin:0 50%}.hE-grid li:nth-child(even) .tile{transform-origin:100% 50%}
.hE-grid li:nth-child(1) .tile{transform-origin:0 0}.hE-grid li:nth-child(2) .tile{transform-origin:100% 0}
.hE-grid li:nth-child(5) .tile{transform-origin:0 100%}.hE-grid li:nth-child(6) .tile{transform-origin:100% 100%}
.hE-earn img{display:block;width:100%;height:auto;border-radius:12px;border:3px solid #FFC93C;box-shadow:0 14px 30px rgba(0,0,0,.5)}
.hE-play .tab{padding:5px;border-radius:12px}.hE-play .tab img{border-radius:7px}
.hE .lab{margin-bottom:6px;flex-wrap:wrap}
@media (max-width:560px){.hE .lab{font-size:16px;gap:6px}.hE .lab .n{width:24px;height:24px}}
@media (prefers-reduced-motion:reduce){.tile{transition:none}}
@media (min-width:1200px) and (min-height:760px){
.hE .hA-app{top:10px;width:min(calc(50% - 20px),640px);z-index:3}
.hE-pic{grid-template-columns:minmax(0,300px) minmax(0,150px);justify-content:start;gap:12px 18px}
/* owner 2026-12-09: the Play picture small, so the whole train (steam and stack) shows below it */
.hE-play .lab{margin-bottom:4px}
.hE-grid{grid-template-columns:repeat(3,1fr);gap:10px 12px}
.hE-grid li .tile{transform-origin:50% 0}
.hE-grid li:nth-child(1) .tile{transform-origin:0 0}.hE-grid li:nth-child(3) .tile{transform-origin:100% 0}
.hE-grid li:nth-child(4) .tile{transform-origin:0 50%}.hE-grid li:nth-child(5) .tile{transform-origin:50% 50%}.hE-grid li:nth-child(6) .tile{transform-origin:100% 50%}
.tile:hover,.tile:focus{transform:scale(2.1)}}
'''}

CSS = r'''/* The marketing site (tools/site.py writes this file). Colours are the app's design tokens (src/css/00-tokens.css), with a dark
   theme; the accents are the logo's (owner 2026-12-08): crimson engine (--brand), brass (--gold) and navy (--ink). Text is at least
   16 px; contrast is WCAG AA in both themes. Motion only on hover and once in the home hero, none with reduced motion. */
@font-face{font-family:Andika;font-style:normal;font-weight:400;font-display:swap;src:url(fonts/andika-400.woff2) format("woff2")}
@font-face{font-family:Andika;font-style:normal;font-weight:700;font-display:swap;src:url(fonts/andika-700.woff2) format("woff2")}
:root{--ink:#1F2440;--ink-2:#3D4263;--paper:#FFF9EF;--surface:#FFFFFF;--surface-2:#F4F5FB;--line:#E3E5EF;
--brand:#C93030;--brand-shade:#8F1D27;--brand-tint:#FCE4E1;--on-brand:#FFFFFF;--link:#A3242A;--gold:#F5A800;--gold-2:#FFD23F;--tie:#DCC7A4;
--star:#FFC93C;--star-tint:#FFF1C7;--good:#147A3C;--warm:#FFE3B3;--band:#FFF1D6;
--math:#1F4FB8;--read:#A61E4D;--es:#0F5F3A;--disc:#0A5A62;--bt:#5B21B6;
--math-t:#E1EBFF;--read-t:#FFE3EC;--es-t:#DDF5E7;--disc-t:#D9F3F5;--bt-t:#EDE4FF;
--bezel:#1F2440;--shadow:0 10px 30px rgba(31,36,64,.14);--r:22px;
--font:Andika,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
@media (prefers-color-scheme:dark){:root{--ink:#F4F5FB;--ink-2:#C9CCE0;--paper:#14172B;--surface:#1E2240;--surface-2:#262B4D;--line:#363C63;
--brand:#FF7A6E;--brand-shade:#B8463D;--brand-tint:#3A1F28;--on-brand:#14172B;--link:#FF9C8F;--tie:#4A3A2E;--star-tint:#3A3220;--good:#7BD69E;--warm:#2A2440;--band:#1A1D35;
--math:#A9C4FF;--read:#FFB3CB;--es:#8FE0B4;--disc:#8FDDE4;--bt:#CDB6FF;
--math-t:#20305C;--read-t:#4A2034;--es-t:#1C3E2E;--disc-t:#163F44;--bt-t:#30245A;
--bezel:#0B0D1A;--shadow:0 10px 30px rgba(0,0,0,.45)}
.word .w1{fill:#F4F5FB}.word .w2{fill:#FF7A6E}}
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
.word .w1{fill:#1F2440}.word .w2{fill:#C93030}
@media (prefers-color-scheme:dark){.word .w1{fill:#F4F5FB}.word .w2{fill:#FF7A6E}}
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
@media (max-width:380px){.eyebrow{letter-spacing:0}}
.lead{font-size:clamp(19px,2vw,22px);color:var(--ink-2);max-width:40em}
.sub{color:var(--ink-2);font-size:19px;max-width:44em}
.more{margin-top:22px}.more a{display:inline-flex;align-items:center;gap:6px}
/* hero (each home-page direction adds its own, inline) */
.hero{overflow:hidden}
.pills{list-style:none;padding:0;margin:18px 0 0;display:flex;flex-wrap:wrap;gap:8px}
.pills li{display:flex;align-items:center;gap:6px;padding:6px 12px 6px 10px;border-radius:999px;background:var(--surface);border:1px solid var(--line);font-weight:700;font-size:16px}
.pills .i{color:var(--good);width:20px;height:20px}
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
.train{display:block;width:min(640px,100%);margin:0 auto -3px}
.rail{height:14px;background:linear-gradient(#5F6683,#5F6683) 0 0/100% 5px no-repeat,repeating-linear-gradient(90deg,#8A5028 0 14px,transparent 14px 32px) 0 6px/100% 8px no-repeat}
.final .rail{width:100%;margin-bottom:28px;background:linear-gradient(#8C94AE,#8C94AE) 0 0/100% 5px no-repeat,repeating-linear-gradient(90deg,#6B4A35 0 14px,transparent 14px 32px) 0 6px/100% 8px no-repeat}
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
    # site-hero2: the game time card of a learning round's end (earn.png), and the Game Room on a phone
    if os.path.exists(os.path.join(RAW, 'earn.png')):
        im = Image.open(os.path.join(RAW, 'earn.png')).convert('RGB')
        card = im.crop((1300, 30, 2280, 560))
        for w in (980, 490):
            card.resize((w, w * 530 // 980), Image.LANCZOS).save(os.path.join(d, f'earncard-{w}.webp'), 'WEBP', quality=80, method=6)
    for n, _t, _a in TILES:  # site-hero2 option E: the grid's lesson tiles
        im = Image.open(os.path.join(RAW, n + '.png')).convert('RGB')
        for w in (800, 400):
            im.resize((w, w * 10 // 16), Image.LANCZOS).save(os.path.join(d, f'tile-{n}-{w}.webp'), 'WEBP', quality=74, method=6)
    if os.path.exists(os.path.join(RAW, 'phone-games.png')):
        im = Image.open(os.path.join(RAW, 'phone-games.png')).convert('RGB')
        for w in (780, 390):
            im.resize((w, w * 1688 // 780), Image.LANCZOS).save(os.path.join(d, f'phone-games-{w}.webp'), 'WEBP', quality=78, method=6)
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
    if hero_kind() == 'B':  # site-hero2 option B: the engine of the same drawing, alone
        with open(os.path.join(OUT, 'img', 'engine.svg'), 'w', encoding='utf-8') as f:
            f.write(train_svg().replace('viewBox="0 -24 1000 226" width="1000"', 'viewBox="656 -24 345 226" width="345"', 1))
    for n, fn in (('a-scene', journey_scene), ('a-train', journey_train), ('a-steam', journey_steam)):
        with open(os.path.join(OUT, 'img', n + '.svg'), 'w', encoding='utf-8') as f:
            f.write(fn())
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
