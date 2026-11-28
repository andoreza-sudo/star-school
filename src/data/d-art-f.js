/* ---------- object art: seven new reading picture words (RELC-WORDS R9-R15, owner 2026-11-28) ----------
   RVW and VTW (20-words.js) swap torch, sword, church, clown, draw, noise and dawn for acorn (the owner's fork has no wrong choices:
   fark, ferk, firk and furk are on PHBAD), horn, nurse, town, straw, soil and lawn. Rules as DRAW8 (d-art-d.js); tools/test.js
   "object art RELC-WORDS" checks them; review sheet docs/drafts/RELC-PICS.png. */
Object.assign(ART, {
  acorn:
    '<ellipse cx="32" cy="61" rx="13" ry="1.8" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-g2)" d="M40 22Q46 12 58 10Q60 16 55 18Q60 21 55 25Q58 29 50 30Q46 28 40 22Z"/>' +
    '<path fill="none" stroke="var(--a-g3)" stroke-width="1.2" d="M41 22Q49 16 57 11"/><path fill="var(--a-n2)" d="M18 30Q18 52 32 59Q46 52 46 30Z"/>' +
    '<path fill="var(--a-n)" d="M19.8 30Q19.8 50.4 32 57Q44.2 50.4 44.2 30Z"/>' +
    '<path fill="var(--a-n1)" opacity="0.8" d="M23 33Q23 45 28.6 52Q25.6 43 26.4 33Z"/>' +
    '<path fill="var(--a-n3)" d="M14 29Q14 16 32 15Q50 16 50 29Q50 33 46 33H18Q14 33 14 29Z"/>' +
    '<path fill="none" stroke="var(--a-t)" stroke-width="1" opacity="0.6" d="M17 24L23 32M21 19L31 32M27 16L39 32M34 16L45 30M41 18L48 26M47 23L41 32M43 18L32 32M36 16L25 32M29 16L18 30M22 18L16 25"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="3" d="M32 16Q32 10 36 6"/>' +
    '<path fill="none" stroke="var(--a-n1)" stroke-width="1.2" opacity="0.7" d="M18 26Q24 18 32 17.6"/>',
  horn:
    '<ellipse cx="32" cy="57" rx="24" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<circle cx="25" cy="38" r="11" fill="none" stroke="var(--a-y3)" stroke-width="6"/>' +
    '<circle cx="25" cy="38" r="11" fill="none" stroke="var(--a-y2)" stroke-width="4"/>' +
    '<path fill="none" stroke="var(--a-y1)" stroke-width="1.2" d="M15.4 34Q18 28.4 24 27.6"/>' +
    '<path fill="none" stroke="var(--a-y3)" stroke-width="6" d="M9 27H40"/><path fill="none" stroke="var(--a-y)" stroke-width="4" d="M9 27H40"/>' +
    '<path fill="none" stroke="var(--a-y1)" stroke-width="1.2" d="M11 25.9H38"/>' +
    '<ellipse cx="7" cy="27" rx="2.2" ry="3.6" fill="var(--a-y3)"/><ellipse cx="6.6" cy="27" rx="1.2" ry="2.2" fill="var(--a-y2)"/>' +
    '<path fill="var(--a-y3)" d="M37 23Q47 21 54 10L57 10L57 44L54 44Q47 33 37 31Z"/>' +
    '<path fill="var(--a-y)" d="M37 24Q47 22.2 54 11.6L55.4 11.6L55.4 42.4L54 42.4Q47 31.8 37 30Z"/>' +
    '<path fill="var(--a-y1)" opacity="0.8" d="M39 24.8Q47 22.6 52.6 15Q48 25.6 39 26.6Z"/>' +
    '<ellipse cx="55.6" cy="27" rx="3.4" ry="17" fill="var(--a-y2)"/><ellipse cx="56" cy="27" rx="2" ry="14.6" fill="var(--a-y3)"/>',
  nurse:
    '<ellipse cx="32" cy="61" rx="22" ry="2" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-c2)" d="M9 62Q9 44 22 41L42 41Q55 44 55 62Z"/>' +
    '<path fill="var(--a-c)" d="M11 62Q11 46 23 43L41 43Q53 46 53 62Z"/>' +
    '<path fill="var(--a-s)" d="M26 43L38 43L32 52Z"/><path fill="var(--a-s2)" d="M27.5 41H36.5V45Q32 48 27.5 45Z"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="1.6" d="M24 43Q22 52 28 55M40 43Q42 52 36 55"/>' +
    '<circle cx="32" cy="55.6" r="2.6" fill="var(--a-e2)"/><circle cx="32" cy="55.6" r="1.4" fill="var(--a-e1)"/>' +
    '<path fill="var(--a-n3)" d="M19.6 34Q17.6 17 32 16Q46.4 17 44.4 34Q43 27 40 24H24Q21 27 19.6 34Z"/>' +
    '<circle cx="32" cy="29" r="11" fill="var(--a-s2)"/><circle cx="32" cy="28.4" r="10.2" fill="var(--a-s)"/>' +
    '<path fill="var(--a-n3)" d="M21.6 26Q22 18 32 17.6Q42 18 42.4 26Q37 21.6 32 22.4Q27 21.6 21.6 26Z"/>' +
    '<path fill="var(--a-w3)" d="M20 19Q20 8 32 7Q44 8 44 19Q32 15.4 20 19Z"/>' +
    '<path fill="var(--a-w)" d="M21.4 17.6Q21.4 9.2 32 8.4Q42.6 9.2 42.6 17.6Q32 14.6 21.4 17.6Z"/>' +
    '<path fill="var(--a-r)" d="M30.6 9.6H33.4V11.6H35.4V14.4H33.4V16.4H30.6V14.4H28.6V11.6H30.6Z"/>' +
    '<circle cx="28" cy="28.6" r="1.4" fill="var(--a-k)"/><circle cx="36" cy="28.6" r="1.4" fill="var(--a-k)"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="1.3" d="M28.6 33Q32 35.8 35.4 33"/>' +
    '<ellipse cx="25.6" cy="32" rx="2" ry="1.2" fill="var(--a-p1)" opacity="0.8"/><ellipse cx="38.4" cy="32" rx="2" ry="1.2" fill="var(--a-p1)" opacity="0.8"/>',
  town:
    '<rect x="2" y="54" width="60" height="7" fill="var(--a-g2)"/><rect x="2" y="54" width="60" height="2.4" fill="var(--a-g)"/>' +
    '<rect x="24" y="14" width="16" height="40" fill="var(--a-b2)"/><rect x="25.4" y="15.4" width="13.2" height="38.6" fill="var(--a-b)"/>' +
    '<path fill="var(--a-y1)" d="M27.6 19H31V23H27.6ZM33 19H36.4V23H33ZM27.6 27H31V31H27.6ZM33 27H36.4V31H33ZM27.6 35H31V39H27.6ZM33 35H36.4V39H33Z"/>' +
    '<path fill="var(--a-b3)" d="M29 45H35V54H29Z"/>' +
    '<rect x="5" y="36" width="18" height="18" fill="var(--a-m2)"/><rect x="6" y="37" width="16" height="17" fill="var(--a-m)"/>' +
    '<path fill="var(--a-r2)" d="M3 37L14 25L25 37Z"/><path fill="var(--a-r)" d="M5.6 36L14 26.8L22.4 36Z"/>' +
    '<path fill="var(--a-n2)" d="M12 45H16V54H12Z"/><path fill="var(--a-c1)" d="M8 40H11V43H8ZM17 40H20V43H17Z"/>' +
    '<rect x="41" y="30" width="20" height="24" fill="var(--a-y2)"/><rect x="42" y="31" width="18" height="23" fill="var(--a-y)"/>' +
    '<path fill="var(--a-n2)" d="M40 31L51 21L62 31Z"/><path fill="var(--a-n)" d="M42.6 30L51 22.8L59.4 30Z"/>' +
    '<path fill="var(--a-c1)" d="M44.6 35H48.4V39H44.6ZM53.6 35H57.4V39H53.6ZM44.6 43H48.4V47H44.6Z"/><path fill="var(--a-g3)" d="M53 46H57.6V54H53Z"/>',
  straw:
    '<ellipse cx="32" cy="61" rx="15" ry="1.8" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-c1)" opacity="0.5" d="M17 24H47L43.6 59Q43.4 60.4 42 60.4H22Q20.6 60.4 20.4 59Z"/>' +
    '<path fill="none" stroke="var(--a-r3)" stroke-width="5.4" d="M35 54V14L46 4"/><path fill="none" stroke="var(--a-r)" stroke-width="3.8" d="M35 54V14L46 4"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="2.4" d="M33.2 20H36.8M33.2 27H36.8M33.2 34H36.8M37.6 9.4L40.2 12M42 5.4L44.6 8"/>' +
    '<path fill="var(--a-o)" opacity="0.85" d="M18.4 32H45.6L43.6 59Q43.4 60.4 42 60.4H22Q20.6 60.4 20.4 59Z"/>' +
    '<ellipse cx="32" cy="32" rx="13.6" ry="2" fill="var(--a-o1)"/>' +
    '<path fill="none" stroke="var(--a-c2)" stroke-width="1.6" d="M17 24L20.4 59Q20.6 60.4 22 60.4H42Q43.4 60.4 43.6 59L47 24"/>' +
    '<ellipse cx="32" cy="24" rx="15" ry="2.4" fill="none" stroke="var(--a-c2)" stroke-width="1.6"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="2" opacity="0.7" d="M21 29L23.4 55"/>',
  soil:
    '<ellipse cx="32" cy="58" rx="28" ry="3" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-n3)" d="M4 58Q6 44 18 40Q24 30 34 32Q46 32 52 42Q60 46 60 58Z"/>' +
    '<path fill="var(--a-n2)" d="M6.4 56.6Q8.4 45.4 19 41.8Q24.6 33 34 34.6Q44.6 34.6 50.4 43.4Q57.4 47 57.6 56.6Z"/>' +
    '<path fill="var(--a-n)" opacity="0.7" d="M16 44Q22 40 25 36Q30 34 34 35.6Q26 37 22 44Z"/>' +
    '<circle cx="14" cy="50" r="1.2" fill="var(--a-n3)"/><circle cx="24" cy="46" r="1" fill="var(--a-n3)"/><circle cx="31" cy="52" r="1.3" fill="var(--a-n3)"/>' +
    '<circle cx="44" cy="48" r="1.1" fill="var(--a-n3)"/>' +
    '<ellipse cx="37" cy="45" rx="3" ry="2.2" fill="var(--a-e2)"/><ellipse cx="36.5" cy="44.5" rx="2.2" ry="1.5" fill="var(--a-e)"/>' +
    '<ellipse cx="11" cy="55" rx="2.4" ry="1.7" fill="var(--a-e2)"/>' +
    '<path fill="var(--a-e2)" d="M38.6 36.6L45 20Q46 17.6 48.4 18.6Q50.8 19.6 49.8 22L43.4 38.6Q41.4 40 38.6 36.6Z"/>' +
    '<path fill="var(--a-e)" d="M39.8 36.2L45.8 20.6Q46.4 19.2 47.8 19.8Q49.2 20.4 48.6 21.8L42.6 37.4Q41.4 38 39.8 36.2Z"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="3.6" d="M48.4 19.6L52.4 9.2"/><path fill="none" stroke="var(--a-n1)" stroke-width="2" d="M48.6 18.6L52.2 9.4"/>' +
    '<path fill="none" stroke="var(--a-p2)" stroke-width="3.6" d="M16 41.4Q15 36 19 35.4Q23 35 22.6 39"/>' +
    '<path fill="none" stroke="var(--a-p)" stroke-width="2.4" d="M16 41.4Q15 36 19 35.4Q23 35 22.6 39"/><circle cx="18.6" cy="35.6" r="0.6" fill="var(--a-k)"/>',
  lawn:
    '<path fill="none" stroke="var(--a-w3)" stroke-width="3.4" d="M6 34V18M16 34V18M26 34V18M36 34V18M46 34V18M56 34V18M3 22H61M3 30H61"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="2.2" d="M6 34V18.6M16 34V18.6M26 34V18.6M36 34V18.6M46 34V18.6M56 34V18.6M3 22H61M3 30H61"/>' +
    '<path fill="var(--a-g2)" d="M2 34H62V58H2Z"/><path fill="var(--a-g)" d="M2 34H12L4 58H2ZM22 34H32L28 58H16ZM42 34H52L58 58H46Z"/>' +
    '<path fill="var(--a-g1)" opacity="0.6" d="M12 34H22L16 58H4ZM32 34H42L46 58H28ZM52 34H62V58H58Z"/>' +
    '<path fill="var(--a-g3)" d="M2 58V54L4 56L6 52L8 56L10 53L12 56L14 52L16 56L18 53L20 56L22 52L24 56L26 53L28 56L30 52L32 56L34 53L36 56L38 52L40 56L42 53L44 56L46 52L48 56L50 53L52 56L54 52L56 56L58 53L60 56L62 52V58Z"/>' +
    '<ellipse cx="32" cy="60" rx="30" ry="2" fill="var(--a-k)" opacity="0.1"/>'
});
