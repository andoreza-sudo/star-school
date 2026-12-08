/* Whistlestop data banks v223. BUILT by tools/build.py from src/data/*.js (sorted): never edit by hand.
   index.html v223 loads this file with <script src="data.v223.js"> between the code and the start-up script. */
/* ---------- object art set B: 40 pictures (P4-14; DESIGN_SYSTEM.md section 6.5) ----------
   The words children see most that set A (src/js/16-art-a.js) did not draw: picture words, Spanish units (animals, food, body,
   house, clothes, school, transport), riddles, Memory Match, Discover, vocabulary and counting. Same style, rules and limits
   as set A: 64x64 grid, light from the top left, up to four tones per colour area (base, shade x2 lower right, highlight x1,
   deep accent x3), white and cream objects edged in their own deep tone, faces only on animals; only var(--a-x) roles from
   src/css/21-art.css; <path>/<circle>/<ellipse>/<rect>, no ids, defs, gradients, filters, text or raw hex; up to 2.5 KB each.
   This file is data (A11): it loads after all code, and ART is read only inside functions (picFor/picArt at render time), so a
   drawing here shows wherever a question asks picFor for its word. tools/test.js "object art set B P4-14" checks the rules.
   Review: node tools/shots.js art-b (this set) and art (sets A and B together). */
Object.assign(ART, {
  balloon:
    '<path fill="none" stroke="var(--a-e2)" stroke-width="1.6" d="M32 50Q27.5 54 31.5 57.2Q35 60.4 30.5 62.4"/>' +
    '<path fill="var(--a-r2)" d="M28.4 51Q32 48.8 35.6 51L33.6 46H30.4Z"/>' +
    '<path fill="var(--a-r2)" d="M32 3C44.5 3 52 12.5 52 24C52 36.5 42 46 32 47.5C22 46 12 36.5 12 24C12 12.5 19.5 3 32 3Z"/>' +
    '<path fill="var(--a-r)" d="M30.3 3.2C41.6 3.2 48.3 11.8 48.3 22.1C48.3 33.4 39.3 41.9 30.3 43.3C21.3 41.9 12.3 33.4 12.3 22.1C12.3 11.8 19.1 3.2 30.3 3.2Z"/>' +
    '<ellipse cx="22.4" cy="16.6" rx="3.4" ry="7.6" fill="var(--a-r1)" transform="rotate(30 22.4 16.6)"/>' +
    '<circle cx="19.4" cy="27" r="1.8" fill="var(--a-w)" opacity="0.75"/>' +
    '<path fill="var(--a-r3)" opacity="0.35" d="M45.6 30Q44 39 34.6 44.4Q43.4 43.6 48 34.6Z"/>',
  book:
    '<path fill="var(--a-b2)" d="M2 21Q17 15.5 32 21.5Q47 15.5 62 21V54Q47 49 32 55.5Q17 49 2 54Z"/>' +
    '<path fill="var(--a-b)" d="M2 21Q17 15.5 32 21.5V55.5Q17 49 2 54Z"/>' +
    '<path fill="var(--a-w3)" d="M5 17.6Q18.5 12.6 31 19V52Q18.5 46 5 51Z"/>' +
    '<path fill="var(--a-w3)" d="M33 19Q45.5 12.6 59 17.6V51Q45.5 46 33 52Z"/>' +
    '<path fill="var(--a-w)" d="M5 15Q18.5 10 31 16.5V49Q18.5 43 5 48Z"/>' +
    '<path fill="var(--a-w)" d="M33 16.5Q45.5 10 59 15V48Q45.5 43 33 49Z"/>' +
    '<path fill="var(--a-w2)" d="M33 16.5Q36.6 14.6 40 13.4V45Q36.6 46.6 33 49Z"/>' +
    '<path fill="var(--a-w2)" opacity="0.7" d="M31 16.5Q28.6 15 26 14V45.6Q28.6 47 31 49Z"/>' +
    '<path fill="none" stroke="var(--a-e)" stroke-width="1.8" d="M10 21.6Q16.5 19.2 23 21.4M10 27.6Q16.5 25.2 23 27.4M10 33.6Q16.5 31.2 23 33.4M10 39.6Q14 38 17.6 39"/>' +
    '<path fill="none" stroke="var(--a-e)" stroke-width="1.8" d="M42.6 20.8Q48.5 18.6 54.4 20.2M42.6 26.8Q48.5 24.6 54.4 26.2M42.6 32.8Q48.5 30.6 54.4 32.2M42.6 38.8Q46.4 37.4 50 38"/>' +
    '<path fill="var(--a-r2)" d="M44 46V59L46.8 56.4L49.6 59V44.6Z"/><path fill="var(--a-r)" d="M44 46V59L46.8 56.4V45.3Z"/>',
  moon:
    '<path fill="var(--a-y2)" d="M30.4 6A27 27 0 1 0 56.3 39A21 21 0 0 1 30.4 6Z"/>' +
    '<path fill="var(--a-y)" d="M29.5 6.8A24.8 24.8 0 1 0 51.2 41.7A21 21 0 0 1 29.5 6.8Z"/>' +
    '<path fill="none" stroke="var(--a-y1)" stroke-width="3" d="M9.2 38.6A20.6 20.6 0 0 1 9.9 22.9"/>' +
    '<circle cx="14.4" cy="23.6" r="1.6" fill="var(--a-w)" opacity="0.8"/>' +
    '<ellipse cx="16.6" cy="41.6" rx="3.8" ry="3.2" fill="var(--a-y2)"/>' +
    '<ellipse cx="16" cy="41" rx="2.8" ry="2.2" fill="var(--a-y3)" opacity="0.5"/>' +
    '<ellipse cx="28.6" cy="50.4" rx="2.8" ry="2.3" fill="var(--a-y2)"/>' +
    '<ellipse cx="10.6" cy="32" rx="1.9" ry="1.7" fill="var(--a-y2)"/>',
  sock:
    '<path fill="var(--a-b2)" d="M26 4H46Q48 4 48 6V38Q48 44 44 49L37 56.5Q32 61 24 61H13Q4 61 4 53Q4 45.5 12 44.5L24 42Q26 41.6 26 39Z"/>' +
    '<path fill="var(--a-b)" d="M25.3 4.3H44.1Q46 4.3 46 6.2V36.3Q46 41.9 42.2 46.6L35.6 53.6Q30.9 57.9 23.4 57.9H13.1Q4.6 57.9 4.6 50.4Q4.6 43.3 12.1 42.4L23.4 40Q25.3 39.6 25.3 37.2Z"/>' +
    '<path fill="var(--a-w2)" d="M26 18H48V23.6H26Z"/><path fill="var(--a-w)" d="M26 18H46.4V23.6H26Z"/>' +
    '<path fill="var(--a-w2)" d="M26 28H48V33.6H26Z"/><path fill="var(--a-w)" d="M26 28H46.4V33.6H26Z"/>' +
    '<path fill="var(--a-w2)" d="M37.6 45.6Q44.4 43.6 47.8 37.6Q48.4 44.6 44 49L37 56.5Q35 52 37.6 45.6Z"/>' +
    '<path fill="var(--a-w)" d="M37.6 45.6Q43.4 43.8 46.6 39Q46 44.8 42.6 48.4L37.2 54Q35.4 50.4 37.6 45.6Z"/>' +
    '<path fill="var(--a-w2)" d="M12 44.5Q4 45.5 4 53Q4 61 13 61H15.6Q11 53 12 44.5Z"/>' +
    '<path fill="var(--a-w)" d="M12 44.6Q4.6 45.8 4.6 52.6Q4.8 58.6 12 59.2H14.6Q10.6 52 12 44.6Z"/>' +
    '<path fill="var(--a-w3)" d="M24 2.6H46.6Q49 2.6 49 5V13.6H23.6V5Q23.6 2.6 26 2.6Z"/>' +
    '<path fill="var(--a-w)" d="M24 2.6H45.6Q47.6 2.6 47.6 4.6V12.4H23.6V4.6Q23.6 2.6 25.6 2.6Z"/>' +
    '<path fill="none" stroke="var(--a-w3)" stroke-width="1.4" d="M28.6 5V11M33.6 5V11M38.6 5V11M43.6 5V11"/>' +
    '<ellipse cx="30" cy="40" rx="1.6" ry="4.6" fill="var(--a-b1)" opacity="0.8" transform="rotate(10 30 40)"/>',
  cow:
    '<ellipse cx="9.6" cy="25" rx="8.6" ry="4.6" fill="var(--a-w3)" transform="rotate(-22 9.6 25)"/>' +
    '<ellipse cx="9.2" cy="24.5" rx="7.6" ry="3.7" fill="var(--a-w)" transform="rotate(-22 9.2 24.5)"/>' +
    '<ellipse cx="10" cy="25.1" rx="4.6" ry="2" fill="var(--a-p)" transform="rotate(-22 10 25.1)"/>' +
    '<ellipse cx="54.4" cy="25" rx="8.6" ry="4.6" fill="var(--a-w3)" transform="rotate(22 54.4 25)"/>' +
    '<ellipse cx="54" cy="24.5" rx="7.6" ry="3.7" fill="var(--a-w)" transform="rotate(22 54 24.5)"/>' +
    '<ellipse cx="54.8" cy="25.1" rx="4.6" ry="2" fill="var(--a-p)" transform="rotate(22 54.8 25.1)"/>' +
    '<path fill="var(--a-m3)" d="M21 15Q15.6 13 14.6 5.6Q19.8 6 24 11Z"/>' +
    '<path fill="var(--a-m)" d="M20.6 14.2Q16.4 12.6 15.6 6.8Q19.4 7.6 22.8 11.4Z"/>' +
    '<path fill="var(--a-m3)" d="M43 15Q48.4 13 49.4 5.6Q44.2 6 40 11Z"/>' +
    '<path fill="var(--a-m)" d="M43.4 14.2Q47.6 12.6 48.4 6.8Q44.6 7.6 41.2 11.4Z"/>' +
    '<path fill="var(--a-w3)" d="M32 9C44 9 50 16 50 27C50 34 47.4 38 46 42H18C16.6 38 14 34 14 27C14 16 20 9 32 9Z"/>' +
    '<path fill="var(--a-w2)" d="M31.8 9.2C43.4 9.2 49.2 16 49.2 26.7C49.2 33.5 46.7 37.3 45.3 41.2H18.2C16.8 37.3 14.3 33.5 14.3 26.7C14.3 16 20.1 9.2 31.8 9.2Z"/>' +
    '<path fill="var(--a-w)" d="M30.5 9.3C41.3 9.3 46.7 15.6 46.7 25.5C46.7 31.8 44.4 35.4 43.1 39H17.9C16.6 35.4 14.3 31.8 14.3 25.5C14.3 15.6 19.7 9.3 30.5 9.3Z"/>' +
    '<path fill="var(--a-k2)" d="M20 12Q26 9.2 31 10Q30.4 16 25.4 19Q19.6 21 15.6 19.4Q16.4 14 20 12Z"/>' +
    '<path fill="var(--a-k2)" d="M44.6 23Q49 24 49.4 29.6Q48.4 35 45.6 36.4Q41.6 30.6 44.6 23Z"/>' +
    '<ellipse cx="24" cy="29.6" rx="2.8" ry="3.3" fill="var(--a-k)"/><circle cx="23.1" cy="28.3" r="1.1" fill="var(--a-w)"/>' +
    '<ellipse cx="40" cy="29.6" rx="2.8" ry="3.3" fill="var(--a-k)"/><circle cx="39.1" cy="28.3" r="1.1" fill="var(--a-w)"/>' +
    '<ellipse cx="32" cy="46" rx="17.4" ry="11.4" fill="var(--a-p2)"/><ellipse cx="31.2" cy="45" rx="16" ry="10.2" fill="var(--a-p)"/>' +
    '<ellipse cx="24.4" cy="40.6" rx="5" ry="1.8" fill="var(--a-p1)" transform="rotate(-12 24.4 40.6)"/>' +
    '<ellipse cx="26" cy="46.4" rx="2.4" ry="3.2" fill="var(--a-p3)"/><ellipse cx="38" cy="46.4" rx="2.4" ry="3.2" fill="var(--a-p3)"/>' +
    '<path fill="none" stroke="var(--a-p3)" stroke-width="1.8" d="M27.6 52.4Q32 55 36.4 52.4"/>',
  cheese:
    '<path fill="var(--a-y1)" stroke="var(--a-y1)" stroke-width="2.4" d="M4 31L42 13L60 25Z"/>' +
    '<path fill="var(--a-y)" stroke="var(--a-y)" stroke-width="2.4" d="M4 31L60 25V48L4 53Z"/>' +
    '<path fill="var(--a-y2)" opacity="0.55" d="M44.6 26.6L61.2 24.8V48L44.6 49.5Z"/>' +
    '<path fill="var(--a-y2)" stroke="var(--a-y2)" stroke-width="2.4" d="M4 49.4L60 44.4V48L4 53Z"/>' +
    '<ellipse cx="16" cy="40.6" rx="4.4" ry="3.8" fill="var(--a-y2)"/><ellipse cx="15.4" cy="40" rx="3.4" ry="2.8" fill="var(--a-y3)"/>' +
    '<ellipse cx="33.4" cy="35.6" rx="3" ry="2.6" fill="var(--a-y2)"/><ellipse cx="33" cy="35.2" rx="2.2" ry="1.8" fill="var(--a-y3)"/>' +
    '<ellipse cx="47.4" cy="39.6" rx="4.8" ry="4.2" fill="var(--a-y3)"/>' +
    '<ellipse cx="48" cy="40.2" rx="3.8" ry="3.2" fill="var(--a-y2)"/><ellipse cx="26" cy="46.6" rx="2.4" ry="2" fill="var(--a-y2)"/>' +
    '<ellipse cx="30" cy="22.4" rx="3.2" ry="1.4" fill="var(--a-y2)"/><ellipse cx="46" cy="21.4" rx="2.2" ry="1" fill="var(--a-y2)"/>' +
    '<ellipse cx="17.6" cy="27.6" rx="1.8" ry="0.9" fill="var(--a-y2)"/>' +
    '<path fill="none" stroke="var(--a-y1)" stroke-width="1.6" opacity="0.9" d="M7 33.4L56 28"/>',
  bell:
    '<path fill="none" stroke="var(--a-y3)" stroke-width="3.2" d="M28.4 10Q28.4 3.6 32 3.6Q35.6 3.6 35.6 10"/>' +
    '<circle cx="32" cy="55.6" r="5" fill="var(--a-y3)"/><circle cx="31" cy="54.6" r="3.4" fill="var(--a-y2)"/>' +
    '<path fill="var(--a-y2)" d="M32 8C42 8 46 16 46.5 26C47 36 50 42 55 46.5Q57 49 54 50H10Q7 49 9 46.5C14 42 17 36 17.5 26C18 16 22 8 32 8Z"/>' +
    '<path fill="var(--a-y)" d="M30.9 8.2C40.2 8.2 43.9 15.6 44.3 24.9C44.8 34.2 47.6 39.8 52.2 44Q54.1 46.3 51.3 47.3H10.4Q7.6 46.3 9.5 44C14.1 39.8 16.9 34.2 17.4 24.9C17.8 15.6 21.6 8.2 30.9 8.2Z"/>' +
    '<ellipse cx="32" cy="49.6" rx="23.6" ry="5" fill="var(--a-y2)"/><ellipse cx="31.4" cy="48.8" rx="22.6" ry="4" fill="var(--a-y)"/>' +
    '<ellipse cx="32" cy="50.6" rx="19.4" ry="3" fill="var(--a-y3)"/>' +
    '<path fill="var(--a-y1)" d="M23 16Q25.4 12.4 28.2 12.4Q24.4 20 24 32Q23.6 39 20.4 43.4Q21.4 34 21.4 27Q21.4 20 23 16Z"/>' +
    '<ellipse cx="27" cy="15" rx="1.6" ry="2.6" fill="var(--a-w)" opacity="0.8" transform="rotate(30 27 15)"/>' +
    '<path fill="none" stroke="var(--a-y2)" stroke-width="1.6" d="M18 38Q32 41.4 46.8 38"/>',
  bird:
    '<path fill="none" stroke="var(--a-o2)" stroke-width="2.2" d="M26.6 50V56.4M35.4 50V56.4"/>' +
    '<path fill="none" stroke="var(--a-o2)" stroke-width="2" d="M23 57.2H29.6M31.8 57.2H38.4"/>' +
    '<path fill="var(--a-b2)" d="M44 36Q52 27 59.6 24.4Q62.6 24.4 61.6 27.6Q58 35.6 50 43Z"/>' +
    '<path fill="var(--a-b)" d="M44.6 35.2Q52 27.6 58.4 25.6Q60.4 25.8 59.8 27.8Q56.6 34.4 49.6 41.4Z"/>' +
    '<ellipse cx="32" cy="37" rx="21" ry="17" fill="var(--a-b2)"/><circle cx="22" cy="22" r="13" fill="var(--a-b2)"/>' +
    '<ellipse cx="30.8" cy="35.8" rx="19" ry="15.4" fill="var(--a-b)"/><circle cx="21" cy="21" r="11.6" fill="var(--a-b)"/>' +
    '<path fill="var(--a-m2)" d="M13 40Q16 33 25 34Q33 36 34 44Q34 51.6 25 52Q16 51 13 40Z"/>' +
    '<path fill="var(--a-m)" d="M13.6 39.4Q16.6 33.4 24.4 34.2Q31.6 36 32.4 43Q32.4 49.6 24.6 50.2Q16.6 49.4 13.6 39.4Z"/>' +
    '<path fill="var(--a-b2)" d="M30 33Q40 27 49.6 32Q50.6 41.6 41 46Q32.6 46 30 33Z"/>' +
    '<path fill="none" stroke="var(--a-b1)" stroke-width="1.6" opacity="0.9" d="M33 33Q40 29 47 31.6"/>' +
    '<ellipse cx="17.6" cy="13.4" rx="4.2" ry="2.2" fill="var(--a-b1)" transform="rotate(-28 17.6 13.4)"/>' +
    '<path fill="var(--a-o)" d="M10.4 19.6L2.4 23.6L10.4 26.4Z"/><path fill="var(--a-o2)" d="M10.4 23.8L3 23.6L10.4 26.6Z"/>' +
    '<ellipse cx="17" cy="20" rx="2.5" ry="3" fill="var(--a-k)"/><circle cx="16.2" cy="18.9" r="1" fill="var(--a-w)"/>' +
    '<ellipse cx="19.6" cy="26.6" rx="2.6" ry="1.7" fill="var(--a-p)" opacity="0.6"/>',
  egg:
    '<ellipse cx="33" cy="58.6" rx="17" ry="3" fill="var(--a-k)" opacity="0.12"/>' +
    '<path fill="var(--a-m3)" d="M32 5C44 5 52 23 52 36.5C52 50 43 58 32 58C21 58 12 50 12 36.5C12 23 20 5 32 5Z"/>' +
    '<path fill="var(--a-m2)" d="M31.7 5.2C43.3 5.2 51.1 22.7 51.1 35.8C51.1 48.9 42.4 56.6 31.7 56.6C21 56.6 12.3 48.9 12.3 35.8C12.3 22.7 20.1 5.2 31.7 5.2Z"/>' +
    '<path fill="var(--a-m)" d="M30.2 5.6C40.8 5.6 47.8 21.4 47.8 33.3C47.8 45.2 39.9 52.2 30.2 52.2C20.5 52.2 12.6 45.2 12.6 33.3C12.6 21.4 19.6 5.6 30.2 5.6Z"/>' +
    '<ellipse cx="23.6" cy="22" rx="4.4" ry="8.8" fill="var(--a-m1)" transform="rotate(22 23.6 22)"/>' +
    '<circle cx="22.4" cy="15.8" r="1.8" fill="var(--a-w)" opacity="0.9"/>',
  pencil:
    '<path fill="var(--a-p2)" d="M40.5 13.6L45.4 8.7Q47.8 6.3 50.2 8.7L55.3 13.8Q57.7 16.2 55.3 18.6L50.4 23.5Z"/>' +
    '<path fill="var(--a-p)" d="M40.5 13.6L45.4 8.7Q47.8 6.3 50.2 8.7L53.8 12.2Q55.3 13.8 53.6 15.5L48 21.1Z"/>' +
    '<path fill="var(--a-e2)" d="M40.8 12.5L51.5 23.2L45.9 28.9L35.1 18.1Z"/>' +
    '<path fill="var(--a-e)" d="M40.8 12.5L47.6 19.3L41.9 24.9L35.1 18.1Z"/>' +
    '<path fill="var(--a-e1)" d="M40.8 12.5L43 14.7L37.4 20.4L35.1 18.1Z"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="1.4" d="M39.1 14.5L49.5 24.9M37.1 16.4L47.6 26.9"/>' +
    '<path fill="var(--a-y2)" d="M35.5 18.6L45.4 28.5L25.6 48.3L15.7 38.4Z"/>' +
    '<path fill="var(--a-y)" d="M35.5 18.6L42.2 25.2L22.4 45L15.7 38.4Z"/>' +
    '<path fill="var(--a-y1)" d="M35.5 18.6L38.8 21.8L19 41.6L15.7 38.4Z"/>' +
    '<path fill="var(--a-t)" d="M15.7 38.4L10.8 53.2L25.6 48.3L22.5 48L22.4 45L19.3 44.7L19 41.6L16 41.5Z"/>' +
    '<path fill="var(--a-t2)" d="M10.8 53.2L25.6 48.3L22.5 48L22.4 45L19.3 44.7Z"/>' +
    '<path fill="var(--a-k2)" d="M12.8 47.3L16.7 51.2L10.8 53.2Z"/>',
  plane:
    '<path fill="var(--a-b3)" d="M27 28.4L22 19.4Q21.6 18.4 22.8 18.4H26.6L37.4 28.4Z"/>' +
    '<path fill="var(--a-b2)" d="M7.6 31L3.6 11.6Q3.4 9 6 9H10Q12 9 13.4 10.8L25.4 28Z"/>' +
    '<path fill="var(--a-b)" d="M8.4 30.4L4.8 12.4Q4.8 10.4 6.8 10.4H9.6Q11 10.4 12.2 12L23.4 28Z"/>' +
    '<path fill="var(--a-w3)" d="M7 31Q7 27 11 27H45Q55 27 59.4 33.6Q61 36.4 58.6 38.6Q54.6 43 45 43H14Q8.6 43 7.4 38.6Z"/>' +
    '<path fill="var(--a-w2)" d="M7.3 31Q7.3 27.1 11.2 27.1H44.5Q54.3 27.1 58.7 33.6Q60.2 36.3 57.9 38.5Q53.9 42.8 44.5 42.8H14.2Q8.9 42.8 7.7 38.5Z"/>' +
    '<path fill="var(--a-w)" d="M7.4 30.9Q7.4 27.2 11.1 27.2H42.7Q52 27.2 56.1 33.3Q57.6 35.9 55.4 38Q51.7 42.1 42.7 42.1H13.9Q8.9 42.1 7.8 38Z"/>' +
    '<path fill="var(--a-b)" d="M7.4 38.6Q8.6 43 14 43H45Q54.6 43 58.6 38.6L58 38.4Q54 40.6 45 40.6H14Q9.4 40.6 7.4 38.6Z"/>' +
    '<path fill="var(--a-b1)" d="M46.4 29.4H50Q54.4 30.4 56.4 33.4Q56.6 34.6 55.4 34.6H46.4Q45.4 34.6 45.4 33.4V30.4Q45.4 29.4 46.4 29.4Z"/>' +
    '<circle cx="16" cy="33.6" r="1.8" fill="var(--a-b1)"/><circle cx="22" cy="33.6" r="1.8" fill="var(--a-b1)"/>' +
    '<circle cx="28" cy="33.6" r="1.8" fill="var(--a-b1)"/><circle cx="34" cy="33.6" r="1.8" fill="var(--a-b1)"/>' +
    '<circle cx="40" cy="33.6" r="1.8" fill="var(--a-b1)"/>' +
    '<path fill="var(--a-b2)" d="M27.6 37L19.4 53.4Q18.6 55.4 21 55.4H26.4Q28.6 55.4 30 53.4L41.6 37Z"/>' +
    '<path fill="var(--a-b)" d="M27.6 37L19.6 52.6Q19.2 54 20.8 54H25.6Q27.4 54 28.4 52.4L38.6 37Z"/>' +
    '<rect x="7" y="34" width="9" height="3.6" rx="1.8" fill="var(--a-b2)"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="1.4" opacity="0.9" d="M14 30H44"/>',
  bread:
    '<path fill="var(--a-n)" d="M17.6 27.4Q9.6 25.4 9.6 18Q10.6 8.4 21.6 8.4H47.6Q59.2 8.4 60.2 18Q60.2 25.4 53.2 27.4V57Q53.2 61.4 49.2 61.4H21.6Q17.6 61.4 17.6 57Z"/>' +
    '<path fill="var(--a-t2)" d="M14 25Q6 23 6 15.6Q7 6 18 6H44Q55.6 6 56.6 15.6Q56.6 23 49.6 25V54.6Q49.6 59 45.6 59H18Q14 59 14 54.6Z"/>' +
    '<path fill="var(--a-m)" d="M16.8 26.1Q10 24.4 10 18.2Q10.9 10.1 20.1 10.1H42Q51.7 10.1 52.5 18.2Q52.5 24.4 46.7 26.1V50.9Q46.7 54.6 43.3 54.6H20.1Q16.8 54.6 16.8 50.9Z"/>' +
    '<ellipse cx="22.6" cy="17.4" rx="6" ry="2.4" fill="var(--a-m1)" transform="rotate(-10 22.6 17.4)"/>' +
    '<path fill="var(--a-t1)" opacity="0.9" d="M9.6 13.4Q11 8.6 18 8.4H40Q32 9.4 20 10Q12.6 10.6 9.6 13.4Z"/>' +
    '<ellipse cx="26" cy="30" rx="1.4" ry="1" fill="var(--a-m2)"/><ellipse cx="37" cy="25" rx="1.6" ry="1.1" fill="var(--a-m2)"/>' +
    '<ellipse cx="31" cy="41" rx="1.4" ry="1" fill="var(--a-m2)"/><ellipse cx="40" cy="47" rx="1.6" ry="1.1" fill="var(--a-m2)"/>' +
    '<ellipse cx="22" cy="49" rx="1.2" ry="0.9" fill="var(--a-m2)"/><ellipse cx="42" cy="36" rx="1.2" ry="0.9" fill="var(--a-m2)"/>',
  tree:
    '<ellipse cx="32" cy="60" rx="20" ry="2.8" fill="var(--a-g1)"/>' +
    '<path fill="var(--a-n2)" d="M27 38Q28.6 50 26 60.6H38.4Q35.6 50 37.2 38Z"/>' +
    '<path fill="var(--a-n)" d="M27 38Q28.6 50 26 60.6H32.4Q31.4 50 32.4 38Z"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="1.6" opacity="0.5" d="M34 46Q36 50 39.6 51"/>' +
    '<circle cx="19.6" cy="33" r="12.6" fill="var(--a-g2)"/><circle cx="44.4" cy="33" r="12.6" fill="var(--a-g2)"/>' +
    '<circle cx="32" cy="18.6" r="15.6" fill="var(--a-g2)"/><circle cx="32" cy="37.4" r="12.6" fill="var(--a-g2)"/>' +
    '<circle cx="18.8" cy="32" r="11.4" fill="var(--a-g)"/><circle cx="43.2" cy="32" r="11.4" fill="var(--a-g)"/>' +
    '<circle cx="31" cy="17.6" r="14.2" fill="var(--a-g)"/><circle cx="31" cy="36" r="11.2" fill="var(--a-g)"/>' +
    '<ellipse cx="25" cy="10.6" rx="5.6" ry="2.8" fill="var(--a-g1)" transform="rotate(-30 25 10.6)"/>' +
    '<ellipse cx="13.6" cy="27" rx="3.6" ry="2" fill="var(--a-g1)" transform="rotate(-40 13.6 27)"/>' +
    '<ellipse cx="38.6" cy="26.4" rx="3.6" ry="2" fill="var(--a-g1)" transform="rotate(-30 38.6 26.4)"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="1.8" opacity="0.9" d="M21 39Q25.4 41 28 38.4M37 41Q41.6 42 44 39"/>' +
    '<circle cx="22" cy="24" r="2.4" fill="var(--a-r)"/><circle cx="41" cy="18" r="2.4" fill="var(--a-r)"/>' +
    '<circle cx="47" cy="37" r="2.4" fill="var(--a-r)"/><circle cx="26.6" cy="41.6" r="2.4" fill="var(--a-r)"/>',
  coat:
    '<path fill="var(--a-r3)" d="M22 9.4Q24 3 32 3Q40 3 42 9.4Q32 16 22 9.4Z"/>' +
    '<path fill="var(--a-r2)" d="M24 8L18 9Q12 10 9.6 16L4 46Q3.6 49 6.6 49.6L12 50.6Q14.6 51 15 48.4L16 41V58Q16 61 19 61H45Q48 61 48 58V41L49 48.4Q49.4 51 52 50.6L57.4 49.6Q60.4 49 60 46L54.4 16Q52 10 46 9L40 8Z"/>' +
    '<path fill="var(--a-r)" d="M23.2 8.3L17.5 9.2Q11.9 10.2 9.6 15.8L4.4 44Q4 46.8 6.8 47.4L11.9 48.3Q14.3 48.7 14.7 46.3L15.7 39.3V55.3Q15.7 58.1 18.5 58.1H42.9Q45.7 58.1 45.7 55.3V39.3L46.7 46.3Q47.1 48.7 49.5 48.3L54.6 47.4Q57.4 46.8 57 44L51.8 15.8Q49.5 10.2 43.9 9.2L38.2 8.3Z"/>' +
    '<path fill="var(--a-m)" d="M24 8Q28 13.4 32 15.4Q36 13.4 40 8Q36 10.4 32 10.4Q28 10.4 24 8Z"/>' +
    '<path fill="var(--a-r2)" d="M24 8L32 15.4L28 21L21.4 10.4Z"/><path fill="var(--a-r2)" d="M40 8L32 15.4L36 21L42.6 10.4Z"/>' +
    '<path fill="none" stroke="var(--a-r2)" stroke-width="1.6" d="M32 16V60.4M16 41L17.4 19M48 41L46.6 19"/>' +
    '<path fill="var(--a-r2)" d="M4.4 44.4L15.4 46.4L15 48.4Q14.6 51 12 50.6L6.6 49.6Q3.6 49 4 46Z"/>' +
    '<path fill="var(--a-r2)" d="M59.6 44.4L48.6 46.4L49 48.4Q49.4 51 52 50.6L57.4 49.6Q60.4 49 60 46Z"/>' +
    '<rect x="19.6" y="42" width="8" height="2.6" rx="1.3" fill="var(--a-r2)"/>' +
    '<rect x="36.4" y="42" width="8" height="2.6" rx="1.3" fill="var(--a-r2)"/><circle cx="35.6" cy="24" r="2.2" fill="var(--a-y2)"/>' +
    '<circle cx="35.2" cy="23.6" r="1.6" fill="var(--a-y)"/><circle cx="35.6" cy="32.6" r="2.2" fill="var(--a-y2)"/>' +
    '<circle cx="35.2" cy="32.2" r="1.6" fill="var(--a-y)"/><circle cx="35.6" cy="41.2" r="2.2" fill="var(--a-y2)"/>' +
    '<circle cx="35.2" cy="40.8" r="1.6" fill="var(--a-y)"/>' +
    '<ellipse cx="22" cy="22" rx="2.4" ry="7" fill="var(--a-r1)" opacity="0.8" transform="rotate(12 22 22)"/>' +
    '<ellipse cx="11.6" cy="22" rx="1.6" ry="6" fill="var(--a-r1)" opacity="0.8" transform="rotate(14 11.6 22)"/>',
  foot:
    '<circle cx="23.4" cy="14.6" r="6.6" fill="var(--a-s2)"/><circle cx="22.6" cy="13.7" r="5.7" fill="var(--a-s)"/>' +
    '<ellipse cx="22.7" cy="12.5" rx="3.2" ry="2.2" fill="var(--a-s1)"/><circle cx="33.4" cy="11.4" r="4.6" fill="var(--a-s2)"/>' +
    '<circle cx="32.8" cy="10.8" r="4" fill="var(--a-s)"/><ellipse cx="32.9" cy="9.9" rx="2.2" ry="1.6" fill="var(--a-s1)"/>' +
    '<circle cx="41" cy="13.4" r="4" fill="var(--a-s2)"/><circle cx="40.5" cy="12.8" r="3.4" fill="var(--a-s)"/>' +
    '<ellipse cx="40.6" cy="12.1" rx="1.9" ry="1.4" fill="var(--a-s1)"/><circle cx="47" cy="17.6" r="3.5" fill="var(--a-s2)"/>' +
    '<circle cx="46.6" cy="17.1" r="3" fill="var(--a-s)"/><ellipse cx="46.7" cy="16.5" rx="1.7" ry="1.2" fill="var(--a-s1)"/>' +
    '<circle cx="51" cy="23.6" r="3" fill="var(--a-s2)"/><circle cx="50.6" cy="23.2" r="2.6" fill="var(--a-s)"/>' +
    '<ellipse cx="50.7" cy="22.6" rx="1.4" ry="1" fill="var(--a-s1)"/>' +
    '<path fill="var(--a-s2)" d="M21.4 22Q15 26 15 35Q15 46 18.4 53Q21.6 60 29.4 60Q37 60 38.6 52.4Q40 45.6 43.4 39Q47.4 31.6 46.4 25Q44.6 19.6 37 19.6Q28 19.6 21.4 22Z"/>' +
    '<path fill="var(--a-s)" d="M21.4 22Q15.5 25.7 15.5 34Q15.5 44.1 18.6 50.5Q21.6 57 28.7 57Q35.7 57 37.2 50Q38.5 43.7 41.6 37.6Q45.3 30.8 44.4 24.8Q42.7 19.8 35.7 19.8Q27.5 19.8 21.4 22Z"/>' +
    '<ellipse cx="23" cy="37" rx="2.6" ry="8" fill="var(--a-s1)" transform="rotate(8 23 37)"/>' +
    '<circle cx="22" cy="28.4" r="1.4" fill="var(--a-w)" opacity="0.6"/>' +
    '<path fill="none" stroke="var(--a-s2)" stroke-width="1.8" opacity="0.7" d="M18.6 47Q20 44 21 38"/>',
  cloud:
    '<path fill="var(--a-w3)" stroke="var(--a-w3)" stroke-width="1.6" d="M14 47.6Q4.6 47.6 4.6 39.6Q4.6 31 13.6 30.6Q15 21.6 23.4 20Q27.6 11 37.4 12Q47.4 13 49 22.4Q58.4 23.6 59.4 33.6Q60 47.6 49 47.6Z"/>' +
    '<path fill="var(--a-w2)" d="M13.9 46.6Q4.8 46.6 4.8 38.8Q4.8 30.5 13.5 30.1Q14.9 21.4 23 19.8Q27.1 11.1 36.6 12.1Q46.3 13 47.9 22.2Q57 23.3 58 33Q58.5 46.6 47.9 46.6Z"/>' +
    '<path fill="var(--a-w)" d="M13.5 43.4Q5.2 43.4 5.2 36.4Q5.2 28.8 13.1 28.4Q14.4 20.5 21.7 19.1Q25.4 11.2 34.1 12.1Q42.9 13 44.3 21.2Q52.5 22.3 53.4 31.1Q54 43.4 44.3 43.4Z"/>' +
    '<path fill="var(--a-w2)" opacity="0.9" d="M9.4 43.6Q20 40.4 30 43Q42 39.6 55.6 42.4Q54.6 46.4 49 46.6H14Q10.4 46.4 9.4 43.6Z"/>' +
    '<path fill="none" stroke="var(--a-w2)" stroke-width="2" opacity="0.9" d="M19.4 37.6Q24 34.4 28.6 36.6M36 32.4Q40 29 45 30.6"/>',
  rainbow:
    '<path fill="none" stroke="var(--a-r)" stroke-width="4.4" d="M5.6 50A26.4 26.4 0 0 1 58.4 50"/>' +
    '<path fill="none" stroke="var(--a-o)" stroke-width="4.4" d="M9.8 50A22.2 22.2 0 0 1 54.2 50"/>' +
    '<path fill="none" stroke="var(--a-y)" stroke-width="4.4" d="M14 50A18 18 0 0 1 50 50"/>' +
    '<path fill="none" stroke="var(--a-g)" stroke-width="4.4" d="M18.2 50A13.8 13.8 0 0 1 45.8 50"/>' +
    '<path fill="none" stroke="var(--a-b)" stroke-width="4.4" d="M22.4 50A9.6 9.6 0 0 1 41.6 50"/>' +
    '<path fill="none" stroke="var(--a-v)" stroke-width="4.4" d="M26.6 50A5.4 5.4 0 0 1 37.4 50"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="1.4" opacity="0.6" d="M6.4 40.7A27.2 27.2 0 0 1 20.5 25.3"/>' +
    '<path fill="var(--a-w3)" d="M4.6 56Q2.2 56 2.2 53.2Q2.2 50.3 4.9 49.9Q5.8 46.2 9.5 46.2Q12.8 44.2 15.8 47Q20.2 47 20.7 51.1Q21.8 51.6 21.8 53.5Q21.8 56 19.4 56Z"/>' +
    '<path fill="var(--a-w)" d="M4.9 55.1Q2.7 55.1 2.7 52.6Q2.7 50 5.1 49.6Q5.9 46.3 9.3 46.3Q12.2 44.5 14.9 47Q18.9 47 19.4 50.7Q20.3 51.2 20.3 52.9Q20.3 55.1 18.2 55.1Z"/>' +
    '<path fill="var(--a-w3)" d="M44.6 56Q42.2 56 42.2 53.2Q42.2 50.3 44.9 49.9Q45.8 46.2 49.5 46.2Q52.8 44.2 55.8 47Q60.2 47 60.7 51.1Q61.8 51.6 61.8 53.5Q61.8 56 59.4 56Z"/>' +
    '<path fill="var(--a-w)" d="M44.9 55.1Q42.7 55.1 42.7 52.6Q42.7 50 45.1 49.6Q45.9 46.3 49.3 46.3Q52.2 44.5 54.9 47Q58.9 47 59.4 50.7Q60.3 51.2 60.3 52.9Q60.3 55.1 58.2 55.1Z"/>',
  house:
    '<ellipse cx="33" cy="59.6" rx="29" ry="2.6" fill="var(--a-g1)"/><path fill="var(--a-t)" d="M31 33.4L57.6 29.4V55.4L31 59Z"/>' +
    '<path fill="var(--a-t1)" d="M6 34L18.4 17L31 34.4V59H6Z"/>' +
    '<path fill="var(--a-n2)" d="M42.4 18.4V8.6Q42.4 7.6 43.4 7.6H48.6Q49.6 7.6 49.6 8.6V15.4Z"/>' +
    '<path fill="var(--a-r)" stroke="var(--a-r)" stroke-width="2" d="M18.4 13L47 9L61 30L31.6 34.4Z"/>' +
    '<path fill="var(--a-r2)" d="M31.6 34.4L61 30L62 31.6L32 36.4Z"/>' +
    '<path fill="var(--a-r1)" opacity="0.8" d="M18.4 13L47 9L48.4 11.4L20.4 15.2Z"/>' +
    '<path fill="none" stroke="var(--a-r2)" stroke-width="3.6" d="M3 36L18.4 13L33 35.6"/>' +
    '<path fill="none" stroke="var(--a-r1)" stroke-width="1.4" opacity="0.9" d="M5.2 33.6L17.4 15.4"/>' +
    '<path fill="var(--a-n2)" d="M12.6 59V48.6Q12.6 44 17.6 44Q22.4 44 22.4 48.6V59Z"/>' +
    '<path fill="var(--a-n)" d="M12.6 59V48.6Q12.6 44 17 44Q20.6 44 20.6 48.6V59Z"/>' +
    '<circle cx="18.6" cy="52.4" r="1" fill="var(--a-y)"/><circle cx="18.4" cy="27.4" r="3.6" fill="var(--a-w3)"/>' +
    '<circle cx="18.4" cy="27.4" r="2.6" fill="var(--a-c1)"/><path fill="var(--a-w3)" d="M35.4 38.6L44.6 37.4V47L35.4 48.2Z"/>' +
    '<path fill="var(--a-c1)" d="M36.6 39.6L43.4 38.7V46L36.6 46.9Z"/><path fill="var(--a-w3)" d="M48 36.6L54.6 35.7V45.2L48 46.1Z"/>' +
    '<path fill="var(--a-c1)" d="M49.2 37.6L53.4 37V44.2L49.2 44.8Z"/>' +
    '<path fill="var(--a-w)" opacity="0.7" d="M37.4 44.6L41.6 40H43L38.4 45Z"/>',
  grapes:
    '<path fill="none" stroke="var(--a-n2)" stroke-width="3" d="M32 15Q32.6 8.6 37.6 4"/>' +
    '<path fill="var(--a-g)" d="M33.6 11.6Q40 3.4 50.6 5.6Q47.6 14.4 36 14Z"/>' +
    '<path fill="var(--a-g2)" d="M33.6 11.6Q42 9.6 50.6 5.6Q47.6 14.4 36 14Z"/><circle cx="14" cy="21" r="6.8" fill="var(--a-v2)"/>' +
    '<circle cx="13.3" cy="20.3" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="11.6" cy="18.4" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 11.6 18.4)"/>' +
    '<circle cx="26" cy="20" r="6.8" fill="var(--a-v2)"/><circle cx="25.3" cy="19.3" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="23.6" cy="17.4" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 23.6 17.4)"/>' +
    '<circle cx="38" cy="20" r="6.8" fill="var(--a-v2)"/><circle cx="37.3" cy="19.3" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="35.6" cy="17.4" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 35.6 17.4)"/>' +
    '<circle cx="50" cy="21" r="6.8" fill="var(--a-v2)"/><circle cx="49.3" cy="20.3" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="47.6" cy="18.4" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 47.6 18.4)"/>' +
    '<circle cx="20" cy="31.4" r="6.8" fill="var(--a-v2)"/><circle cx="19.3" cy="30.7" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="17.6" cy="28.8" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 17.6 28.8)"/>' +
    '<circle cx="32" cy="31" r="6.8" fill="var(--a-v2)"/><circle cx="31.3" cy="30.3" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="29.6" cy="28.4" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 29.6 28.4)"/>' +
    '<circle cx="44" cy="31.4" r="6.8" fill="var(--a-v2)"/><circle cx="43.3" cy="30.7" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="41.6" cy="28.8" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 41.6 28.8)"/>' +
    '<circle cx="26" cy="41.6" r="6.8" fill="var(--a-v2)"/><circle cx="25.3" cy="40.9" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="23.6" cy="39" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 23.6 39)"/>' +
    '<circle cx="38" cy="41.6" r="6.8" fill="var(--a-v2)"/><circle cx="37.3" cy="40.9" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="35.6" cy="39" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 35.6 39)"/>' +
    '<circle cx="32" cy="51.6" r="6.8" fill="var(--a-v2)"/><circle cx="31.3" cy="50.9" r="5.8" fill="var(--a-v)"/>' +
    '<ellipse cx="29.6" cy="49" rx="1.6" ry="1.1" fill="var(--a-v1)" transform="rotate(-35 29.6 49)"/>',
  truck:
    '<rect x="3.6" y="42.6" width="56" height="5.4" rx="1.6" fill="var(--a-k2)"/>' +
    '<path fill="var(--a-b2)" d="M6 12H36Q38.4 12 38.4 14.4V44H3.6V14.4Q3.6 12 6 12Z"/>' +
    '<path fill="var(--a-b)" d="M6.3 12.2H34.8Q37.1 12.2 37.1 14.5V42.6H4V14.5Q4 12.2 6.3 12.2Z"/>' +
    '<rect x="6" y="14.2" width="29" height="2.2" rx="1.1" fill="var(--a-b1)"/>' +
    '<path fill="none" stroke="var(--a-b2)" stroke-width="1.4" opacity="0.8" d="M15.6 18V40M26.4 18V40"/>' +
    '<path fill="var(--a-o2)" d="M38 22H50Q53 22 55 25L59.4 32.6Q61 35.4 61 38V44.4Q61 47 58.4 47H38Z"/>' +
    '<path fill="var(--a-o)" d="M38.4 22.2H49.8Q52.7 22.2 54.6 25.1L58.7 32.3Q60.2 34.9 60.2 37.4V43.5Q60.2 46 57.8 46H38.4Z"/>' +
    '<path fill="var(--a-c1)" d="M41.6 25H49.4Q51 25 52 26.6L55.6 33H41.6Z"/>' +
    '<path fill="var(--a-w)" opacity="0.7" d="M44 31.4L48.6 25.6H50.4L45.8 31.4Z"/>' +
    '<ellipse cx="59.6" cy="39.6" rx="1.5" ry="2.4" fill="var(--a-y)"/>' +
    '<rect x="55" y="44" width="7" height="3" rx="1.5" fill="var(--a-e)"/><circle cx="15" cy="49" r="9.2" fill="var(--a-b3)"/>' +
    '<circle cx="15" cy="49" r="7.4" fill="var(--a-k2)"/><circle cx="15" cy="49" r="3.4" fill="var(--a-e)"/>' +
    '<circle cx="13.9" cy="47.9" r="1.2" fill="var(--a-w)"/><circle cx="48.4" cy="49" r="9.2" fill="var(--a-o3)"/>' +
    '<circle cx="48.4" cy="49" r="7.4" fill="var(--a-k2)"/><circle cx="48.4" cy="49" r="3.4" fill="var(--a-e)"/>' +
    '<circle cx="47.3" cy="47.9" r="1.2" fill="var(--a-w)"/>',
  train:
    '<circle cx="48" cy="8" r="4" fill="var(--a-w3)"/><circle cx="47.4" cy="7.4" r="3.2" fill="var(--a-w)"/>' +
    '<circle cx="55" cy="4.6" r="3" fill="var(--a-w3)"/><circle cx="54.6" cy="4.2" r="2.3" fill="var(--a-w)"/>' +
    '<path fill="var(--a-k2)" d="M41.6 25L40.4 13.6H49.6L48.4 25Z"/>' +
    '<rect x="39.4" y="11.4" width="11.2" height="3.6" rx="1.6" fill="var(--a-k)"/>' +
    '<path fill="var(--a-g2)" d="M22 24H52Q57 24 57 34Q57 44 52 44H22Z"/>' +
    '<path fill="var(--a-g)" d="M22.4 24.2H50.6Q55.3 24.2 55.3 33.6Q55.3 43 50.6 43H22.4Z"/>' +
    '<ellipse cx="53.6" cy="34" rx="3.4" ry="9.4" fill="var(--a-g2)"/><circle cx="56" cy="34" r="2.4" fill="var(--a-y)"/>' +
    '<rect x="22" y="27.6" width="31" height="2" rx="1" fill="var(--a-g1)"/>' +
    '<path fill="var(--a-y2)" d="M28 24Q28 18.6 32.6 18.6Q37 18.6 37 24Z"/>' +
    '<path fill="var(--a-y)" d="M28 24Q28 19.6 32 19.6Q35.4 19.6 35.4 24Z"/><path fill="var(--a-r2)" d="M5 16H25V46H5Z"/>' +
    '<path fill="var(--a-r)" d="M5.3 16.2H24.3V44.7H5.3Z"/><rect x="2.6" y="11" width="25" height="5.6" rx="2.4" fill="var(--a-k2)"/>' +
    '<rect x="2.6" y="11" width="23" height="2.4" rx="1.2" fill="var(--a-e3)"/>' +
    '<rect x="9" y="20" width="12" height="10" rx="2" fill="var(--a-c1)"/>' +
    '<path fill="var(--a-w)" opacity="0.7" d="M11 27.6L15.4 21.4H17.6L13 27.6Z"/>' +
    '<rect x="3" y="43" width="54" height="5" rx="1.6" fill="var(--a-k2)"/>' +
    '<path fill="var(--a-e2)" d="M53 43L62 51.6Q62.4 53 61 53H52Z"/><circle cx="13.6" cy="51" r="8" fill="var(--a-k2)"/>' +
    '<circle cx="13.6" cy="51" r="6.2" fill="var(--a-r)"/><circle cx="11.2" cy="48.6" r="2.4" fill="var(--a-r1)"/>' +
    '<circle cx="13.6" cy="51" r="1.4" fill="var(--a-k2)"/><circle cx="32" cy="51" r="6.4" fill="var(--a-k2)"/>' +
    '<circle cx="32" cy="51" r="4.6" fill="var(--a-r)"/><circle cx="30.1" cy="49.1" r="1.9" fill="var(--a-r1)"/>' +
    '<circle cx="32" cy="51" r="1.4" fill="var(--a-k2)"/><circle cx="45.6" cy="51" r="6.4" fill="var(--a-k2)"/>' +
    '<circle cx="45.6" cy="51" r="4.6" fill="var(--a-r)"/><circle cx="43.7" cy="49.1" r="1.9" fill="var(--a-r1)"/>' +
    '<circle cx="45.6" cy="51" r="1.4" fill="var(--a-k2)"/><path fill="none" stroke="var(--a-e)" stroke-width="2.2" d="M32 51H45.6"/>',
  tooth:
    '<path fill="var(--a-w3)" stroke="var(--a-w3)" stroke-width="1.8" d="M14 16Q14 6 24 7Q28 7.5 32 10Q36 7.5 40 7Q50 6 50 16Q50 25 46 31Q44 36 43.5 45Q43 57 38.5 58Q35 58.5 34.5 52L33.5 44Q32 41.5 30.5 44L29.5 52Q29 58.5 25.5 58Q21 57 20.5 45Q20 36 18 31Q14 25 14 16Z"/>' +
    '<path fill="var(--a-w2)" d="M14.3 15.9Q14.3 6.2 24 7.2Q27.9 7.7 31.8 10.1Q35.6 7.7 39.5 7.2Q49.2 6.2 49.2 15.9Q49.2 24.6 45.3 30.5Q43.4 35.3 42.9 44Q42.4 55.7 38.1 56.6Q34.7 57.1 34.2 50.8L33.2 43.1Q31.8 40.6 30.3 43.1L29.3 50.8Q28.9 57.1 25.5 56.6Q21.1 55.7 20.6 44Q20.1 35.3 18.2 30.5Q14.3 24.6 14.3 15.9Z"/>' +
    '<path fill="var(--a-w)" d="M14.6 15.2Q14.6 6.6 23.2 7.5Q26.6 7.9 30.1 10Q33.5 7.9 37 7.5Q45.6 6.6 45.6 15.2Q45.6 22.9 42.1 28.1Q40.4 32.4 40 40.1Q39.5 50.5 35.7 51.3Q32.7 51.8 32.2 46.2L31.4 39.3Q30.1 37.1 28.8 39.3L27.9 46.2Q27.5 51.8 24.5 51.3Q20.6 50.5 20.2 40.1Q19.8 32.4 18 28.1Q14.6 22.9 14.6 15.2Z"/>' +
    '<ellipse cx="21" cy="18" rx="2.2" ry="5.6" fill="var(--a-w2)" opacity="0.9" transform="rotate(20 21 18)"/>' +
    '<path fill="none" stroke="var(--a-w2)" stroke-width="1.8" opacity="0.9" d="M27 11Q32 15 37 11"/>' +
    '<path fill="var(--a-y)" d="M51 2.6L52.4 7.6L57.4 9L52.4 10.4L51 15.4L49.6 10.4L44.6 9L49.6 7.6Z"/>' +
    '<path fill="var(--a-y)" d="M57 15L57.8 17.6L60.4 18.4L57.8 19.2L57 21.8L56.2 19.2L53.6 18.4L56.2 17.6Z"/>',
  shirt:
    '<path fill="var(--a-g3)" d="M23.4 7.6Q27.6 4.6 32 4.6Q36.4 4.6 40.6 7.6Q36.4 11 32 11Q27.6 11 23.4 7.6Z"/>' +
    '<path fill="var(--a-g2)" d="M23 7Q27 11 32 11Q37 11 41 7L52 11Q56 12.6 58 17L61 26Q62 29 59 30L51 32V57Q51 60 48 60H16Q13 60 13 57V32L5 30Q2 29 3 26L6 17Q8 12.6 12 11Z"/>' +
    '<path fill="var(--a-g)" d="M22.2 7.3Q26 11.1 30.7 11.1Q35.4 11.1 39.2 7.3L49.5 11.1Q53.3 12.6 55.1 16.7L58 25.2Q58.9 28 56.1 28.9L48.6 30.8V54.3Q48.6 57.1 45.7 57.1H15.7Q12.8 57.1 12.8 54.3V30.8L5.3 28.9Q2.5 28 3.4 25.2L6.3 16.7Q8.1 12.6 11.9 11.1Z"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="2.4" d="M23 7Q27 12.6 32 12.6Q37 12.6 41 7"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="1.6" d="M13 32L12 14M51 32L52 14M14 56H50"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="1.6" d="M37 21H45V27.4Q45 29 43.4 29H38.6Q37 29 37 27.4Z"/>' +
    '<ellipse cx="19.6" cy="22" rx="2.6" ry="7.4" fill="var(--a-g1)" opacity="0.9" transform="rotate(16 19.6 22)"/>' +
    '<ellipse cx="8.6" cy="20" rx="1.4" ry="4" fill="var(--a-g1)" opacity="0.9" transform="rotate(22 8.6 20)"/>',
  mouth:
    '<path fill="var(--a-p2)" d="M5 30Q12 20 22 20Q27 20 32 23Q37 20 42 20Q52 20 59 30Q52 47 32 47Q12 47 5 30Z"/>' +
    '<path fill="var(--a-p)" d="M5.6 29.8Q12.2 20.3 21.8 20.3Q26.5 20.3 31.3 23.2Q36 20.3 40.8 20.3Q50.3 20.3 56.9 29.8Q50.3 45.9 31.3 45.9Q12.2 45.9 5.6 29.8Z"/>' +
    '<path fill="var(--a-r3)" d="M11 30.4Q32 26 53 30.4Q46 41.4 32 41.4Q18 41.4 11 30.4Z"/>' +
    '<path fill="var(--a-p)" d="M21 39.6Q25.6 35 32 35.4Q38.4 35 43 39.6Q37.6 41.4 32 41.4Q26.4 41.4 21 39.6Z"/>' +
    '<path fill="var(--a-w2)" d="M13.4 30.6Q32 27 50.6 30.6Q49 34.6 46 35H18Q15 34.6 13.4 30.6Z"/>' +
    '<path fill="var(--a-w)" d="M13.4 30.6Q32 27 50.6 30.6Q49.6 33 47 33.4H17Q14.6 33 13.4 30.6Z"/>' +
    '<path fill="none" stroke="var(--a-w3)" stroke-width="1.2" d="M24 28.8V34.6M32 28.2V34.8M40 28.8V34.6"/>' +
    '<ellipse cx="21" cy="23.8" rx="6" ry="1.7" fill="var(--a-p1)" transform="rotate(-12 21 23.8)"/>' +
    '<ellipse cx="30" cy="43.4" rx="8" ry="1.8" fill="var(--a-p1)"/>',
  mouse:
    '<path fill="none" stroke="var(--a-p2)" stroke-width="2.2" d="M50 52Q61 55 60 45Q59 37.6 53 39.6"/>' +
    '<circle cx="36" cy="18.6" r="7.6" fill="var(--a-e2)"/><ellipse cx="36.2" cy="19" rx="4.2" ry="5" fill="var(--a-p2)"/>' +
    '<path fill="var(--a-e2)" d="M4 41Q8 34 16 30Q24 22 36 22Q53 23 54 44Q54 56 42 56H22Q12 56 9 47Q5 45.6 4 41Z"/>' +
    '<path fill="var(--a-e)" d="M4.4 40Q8.1 33.5 15.6 29.7Q23 22.3 34.2 22.3Q50 23.2 50.9 42.8Q50.9 53.9 39.7 53.9H21.1Q11.8 53.9 9.1 45.6Q5.3 44.2 4.4 40Z"/>' +
    '<path fill="var(--a-e1)" d="M12.4 48Q20 44.4 28 47.6Q32 51 31 56H22Q14.6 55 12.4 48Z"/>' +
    '<ellipse cx="33" cy="27.6" rx="6.6" ry="2.4" fill="var(--a-e1)" transform="rotate(-14 33 27.6)"/>' +
    '<circle cx="22.6" cy="21.6" r="9.2" fill="var(--a-e2)"/><circle cx="21.8" cy="20.8" r="8.2" fill="var(--a-e)"/>' +
    '<ellipse cx="22" cy="21.4" rx="5" ry="5.8" fill="var(--a-p)"/>' +
    '<ellipse cx="20.6" cy="19" rx="2" ry="1.4" fill="var(--a-p1)" transform="rotate(-30 20.6 19)"/>' +
    '<ellipse cx="14.6" cy="35.6" rx="2.3" ry="2.7" fill="var(--a-k)"/><circle cx="13.9" cy="34.6" r="1" fill="var(--a-w)"/>' +
    '<circle cx="4.8" cy="40.6" r="2.3" fill="var(--a-p2)"/><circle cx="4.2" cy="40" r="0.9" fill="var(--a-w)" opacity="0.7"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="1.4" d="M9 43L2.4 46M9 41L2.4 38.6"/>' +
    '<ellipse cx="13.4" cy="43.4" rx="2.2" ry="1.4" fill="var(--a-p)" opacity="0.6"/>' +
    '<ellipse cx="20" cy="56.4" rx="4.4" ry="2.2" fill="var(--a-p)"/><ellipse cx="38" cy="56.4" rx="4.4" ry="2.2" fill="var(--a-p)"/>',
  table:
    '<rect x="35.6" y="24" width="3.6" height="24" rx="1.4" fill="var(--a-n3)"/>' +
    '<rect x="5.6" y="30" width="4.4" height="25" rx="1.4" fill="var(--a-n2)"/>' +
    '<rect x="5.6" y="30" width="2" height="25" rx="1" fill="var(--a-n)"/>' +
    '<rect x="53.6" y="31" width="4.4" height="23.6" rx="1.4" fill="var(--a-n2)"/>' +
    '<rect x="53.6" y="31" width="2" height="23.6" rx="1" fill="var(--a-n)"/>' +
    '<rect x="23.6" y="37" width="4.4" height="24.4" rx="1.4" fill="var(--a-n2)"/>' +
    '<rect x="23.6" y="37" width="2" height="24.4" rx="1" fill="var(--a-n)"/>' +
    '<path fill="var(--a-n2)" stroke="var(--a-n2)" stroke-width="2" d="M26 34L60 28V33L26 39Z"/>' +
    '<path fill="var(--a-n)" stroke="var(--a-n)" stroke-width="2" d="M4 27L26 34V39L4 32Z"/>' +
    '<path fill="var(--a-n1)" stroke="var(--a-n1)" stroke-width="2" d="M4 27L38 21L60 28L26 34Z"/>' +
    '<path fill="none" stroke="var(--a-n)" stroke-width="1.4" opacity="0.6" d="M14 27.4Q24 25 34 26.6M24 30.6Q36 28.6 48 30"/>' +
    '<path fill="none" stroke="var(--a-t1)" stroke-width="1.4" opacity="0.8" d="M7 27.4L37.6 22.2"/>',
  horse:
    '<path fill="var(--a-n2)" d="M37.4 11.4L40 1.6Q40.8 0.4 42 1.6L45.6 10.6Z"/><path fill="var(--a-n3)" d="M39.4 9L40.8 3.6L43 9.4Z"/>' +
    '<path fill="var(--a-n2)" d="M38 9Q31 11 27 17L11 37Q5 44 7 50Q9 56 16 56Q21 56 24 52Q28 46 35 45Q40 45 42 49L44 61H60Q61 40 55 24Q51 12 38 9Z"/>' +
    '<path fill="var(--a-n)" d="M36.6 9.3Q30 11.2 26.3 16.8L11.2 35.6Q5.6 42.2 7.5 47.8Q9.4 53.5 15.9 53.5Q20.6 53.5 23.5 49.7Q27.2 44.1 33.8 43.1Q38.5 43.1 40.4 46.9L42.3 58.2H57.3Q58.2 38.4 52.6 23.4Q48.8 12.1 36.6 9.3Z"/>' +
    '<path fill="var(--a-n1)" d="M11 37Q5 44 7 50Q9 56 16 56Q21 56 24 52Q24.4 44 18.6 40Q14.6 37 11 37Z"/>' +
    '<ellipse cx="10.6" cy="45.8" rx="1.8" ry="2.8" fill="var(--a-n3)" transform="rotate(-30 10.6 45.8)"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="1.6" d="M15.6 51.4Q19.4 52.4 22 50"/>' +
    '<path fill="var(--a-n3)" d="M38 9Q48 7.6 54.4 14Q60.4 22 61.4 34Q62.4 48 61 61H56.4Q57 46 54 34Q50.4 22 42 14Z"/>' +
    '<path fill="var(--a-n3)" d="M35.6 10.4Q30 11 28.4 17Q32.4 14 37.6 14.4Z"/>' +
    '<ellipse cx="24.6" cy="21.4" rx="2" ry="6.6" fill="var(--a-n1)" opacity="0.9" transform="rotate(40 24.6 21.4)"/>' +
    '<path fill="none" stroke="var(--a-n2)" stroke-width="1.8" opacity="0.9" d="M24 40Q30 33 38 36"/>' +
    '<ellipse cx="29.6" cy="22.6" rx="2.5" ry="3" fill="var(--a-k)"/><circle cx="28.8" cy="21.5" r="1" fill="var(--a-w)"/>' +
    '<ellipse cx="28.6" cy="32" rx="3" ry="1.9" fill="var(--a-p)" opacity="0.5"/>',
  bee:
    '<path fill="var(--a-k2)" d="M52.6 36.6L60 39.4L52.6 42.4Z"/><ellipse cx="36" cy="38" rx="18" ry="15" fill="var(--a-y2)"/>' +
    '<ellipse cx="34.6" cy="36.6" rx="16.6" ry="13.4" fill="var(--a-y)"/>' +
    '<path fill="var(--a-k2)" d="M30 23.7L32.7 23.3L35.4 23.2L35.4 50L32.7 49.9L30 49.5Z"/>' +
    '<path fill="var(--a-k2)" d="M41.4 24.4L43.9 25.5L46.4 27.2L46.4 46L43.9 47.7L41.4 48.8Z"/>' +
    '<path fill="var(--a-k2)" d="M52 32Q53.6 35 53.6 38.6Q53.6 44 50.6 46.6Q51.6 41 50.6 33.6Z"/>' +
    '<ellipse cx="28" cy="27" rx="4.4" ry="1.8" fill="var(--a-y1)" transform="rotate(-20 28 27)"/>' +
    '<ellipse cx="28" cy="17" rx="6.4" ry="10" fill="var(--a-c1)" opacity="0.75" transform="rotate(-30 28 17)"/>' +
    '<ellipse cx="41" cy="16" rx="6" ry="9.4" fill="var(--a-c1)" opacity="0.75" transform="rotate(24 41 16)"/>' +
    '<ellipse cx="26.6" cy="15" rx="2" ry="5" fill="var(--a-w)" opacity="0.8" transform="rotate(-30 26.6 15)"/>' +
    '<ellipse cx="39.8" cy="13.4" rx="1.8" ry="4.6" fill="var(--a-w)" opacity="0.8" transform="rotate(24 39.8 13.4)"/>' +
    '<path fill="none" stroke="var(--a-k2)" stroke-width="1.8" d="M13 26Q10 19.6 6.6 18.4M20.4 25Q22.4 18.6 26 17.4"/>' +
    '<circle cx="6.4" cy="18.2" r="2.2" fill="var(--a-k2)"/><circle cx="26.4" cy="17.2" r="2.2" fill="var(--a-k2)"/>' +
    '<circle cx="17" cy="36" r="11.4" fill="var(--a-y2)"/><circle cx="16" cy="35" r="10.2" fill="var(--a-y)"/>' +
    '<ellipse cx="12.4" cy="29.6" rx="3" ry="1.6" fill="var(--a-y1)" transform="rotate(-35 12.4 29.6)"/>' +
    '<ellipse cx="12.6" cy="34.4" rx="2.2" ry="2.7" fill="var(--a-k)"/><circle cx="11.9" cy="33.4" r="1" fill="var(--a-w)"/>' +
    '<ellipse cx="21.2" cy="34.4" rx="2.2" ry="2.7" fill="var(--a-k)"/><circle cx="20.5" cy="33.4" r="1" fill="var(--a-w)"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="1.8" d="M14 40.6Q16.8 43 19.6 40.6"/>' +
    '<ellipse cx="9" cy="40" rx="2.2" ry="1.5" fill="var(--a-p)" opacity="0.7"/>' +
    '<ellipse cx="24.6" cy="40" rx="2.2" ry="1.5" fill="var(--a-p)" opacity="0.7"/>',
  turtle:
    '<ellipse cx="20" cy="51" rx="4.6" ry="5.8" fill="var(--a-g)"/><ellipse cx="19.4" cy="50.4" rx="3.6" ry="4.8" fill="var(--a-g1)"/>' +
    '<ellipse cx="47" cy="51" rx="4.6" ry="5.8" fill="var(--a-g)"/><ellipse cx="46.4" cy="50.4" rx="3.6" ry="4.8" fill="var(--a-g1)"/>' +
    '<path fill="var(--a-g)" d="M56 41Q61.6 42 62 46Q58 47 55 45Z"/>' +
    '<path fill="var(--a-g)" d="M7.6 38.6Q12 47.6 22.6 46.6L23.6 38Q17 38.6 14 33Z"/>' +
    '<path fill="var(--a-g1)" d="M8.6 38Q12.6 45.6 22.2 45L22.8 39Q16.6 38.6 13.6 34.6Z"/>' +
    '<circle cx="11.4" cy="34.4" r="8.4" fill="var(--a-g)"/><circle cx="10.6" cy="33.6" r="7.4" fill="var(--a-g1)"/>' +
    '<ellipse cx="8.6" cy="29.4" rx="2.6" ry="1.4" fill="var(--a-w)" opacity="0.5" transform="rotate(-30 8.6 29.4)"/>' +
    '<ellipse cx="9.6" cy="32.6" rx="2.2" ry="2.7" fill="var(--a-k)"/><circle cx="8.9" cy="31.6" r="1" fill="var(--a-w)"/>' +
    '<path fill="none" stroke="var(--a-g3)" stroke-width="1.6" d="M4.2 37.4Q6.6 39.6 9.6 38.4"/>' +
    '<ellipse cx="14" cy="37.4" rx="2" ry="1.3" fill="var(--a-p)" opacity="0.6"/>' +
    '<path fill="var(--a-g2)" d="M13 45Q13 20 35 19Q57 20 58 45Z"/>' +
    '<path fill="var(--a-g)" d="M13.4 43.5Q13.4 20.2 33.9 19.3Q54.3 20.2 55.3 43.5Z"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="2" d="M28.6 24.6H41.4L46 32.6L41.4 40.6H28.6L24 32.6ZM28.6 24.6L25 20.8M41.4 24.6L45.4 21M46 32.6L56.4 34.6M41.4 40.6L43.6 45M28.6 40.6L26.6 45M24 32.6L13.6 34.6"/>' +
    '<ellipse cx="31.6" cy="28.4" rx="4" ry="1.8" fill="var(--a-g1)" opacity="0.8" transform="rotate(-10 31.6 28.4)"/>' +
    '<ellipse cx="21" cy="26.4" rx="3.6" ry="1.6" fill="var(--a-g1)" opacity="0.8" transform="rotate(-35 21 26.4)"/>' +
    '<path fill="var(--a-y2)" stroke="var(--a-y2)" stroke-width="1.4" d="M10 44H59Q59.6 47.6 56 47.6H13Q9.4 47.6 10 44Z"/>' +
    '<rect x="11" y="44" width="47" height="1.4" rx="0.7" fill="var(--a-y1)"/>',
  water:
    '<path fill="var(--a-c2)" d="M32 3Q38 13 46 23.6Q53.4 33 53.4 40.6Q53.4 52.6 42.6 58Q37.6 60.4 32 60.4Q21.4 60.4 15.4 52.6Q10.6 47 10.6 40.6Q10.6 33 18 23.6Q26 13 32 3Z"/>' +
    '<path fill="var(--a-c)" d="M30.3 3.3Q35.7 12.3 42.9 21.8Q49.5 30.3 49.5 37.1Q49.5 47.9 39.8 52.8Q35.3 55 30.3 55Q20.7 55 15.3 47.9Q11 42.9 11 37.1Q11 30.3 17.7 21.8Q24.9 12.3 30.3 3.3Z"/>' +
    '<ellipse cx="20.6" cy="40" rx="3" ry="8.6" fill="var(--a-c1)" transform="rotate(18 20.6 40)"/>' +
    '<circle cx="23.6" cy="27.6" r="2.2" fill="var(--a-w)" opacity="0.85"/>' +
    '<path fill="none" stroke="var(--a-c1)" stroke-width="2.2" opacity="0.8" d="M37.6 53.6Q44.6 50.6 46.4 43"/>',
  ear:
    '<path fill="var(--a-s2)" d="M29 5Q47 4 50.6 21Q52.4 31 46 39.6Q41.4 45 40.6 51Q39 60 30 60Q21.6 60 20.6 52Q20 46.4 23.4 43Q17.6 38.6 17.4 30Q17 19 21 12Q24 6 29 5Z"/>' +
    '<path fill="var(--a-s)" d="M28.5 5.2Q45.2 4.3 48.5 20.1Q50.2 29.4 44.3 37.4Q40 42.4 39.2 48Q37.8 56.4 29.4 56.4Q21.6 56.4 20.6 48.9Q20.1 43.7 23.3 40.6Q17.9 36.5 17.7 28.5Q17.3 18.3 21 11.7Q23.8 6.2 28.5 5.2Z"/>' +
    '<path fill="none" stroke="var(--a-s2)" stroke-width="3" d="M24.4 17.6Q29.6 10.6 37.6 12.2Q45.6 14.4 45.6 23.6Q45.6 31.4 40.4 37"/>' +
    '<path fill="var(--a-s3)" d="M27.6 30.6Q28.4 23.6 34.6 23.4Q39.6 24 38.6 31Q37.4 38 31.4 39.4Q27 39.6 27.6 30.6Z"/>' +
    '<path fill="var(--a-s2)" d="M24.4 33Q27.4 30 29.4 33.4Q29 37.6 25.6 37.4Z"/>' +
    '<ellipse cx="28.6" cy="52" rx="4.4" ry="4.6" fill="var(--a-s1)"/>' +
    '<ellipse cx="24.4" cy="13.2" rx="2.4" ry="4.6" fill="var(--a-s1)" opacity="0.9" transform="rotate(40 24.4 13.2)"/>',
  owl:
    '<path fill="var(--a-n2)" d="M13.6 13L19.4 20.6Q24.4 17 32 17Q39.6 17 44.6 20.6L50.4 13Q54.4 22 53.4 34Q53.4 52 42 58Q37 61 32 61Q27 61 22 58Q10.6 52 10.6 34Q9.6 22 13.6 13Z"/>' +
    '<path fill="var(--a-n)" d="M13.9 13.2L19.3 20.3Q24 17 31.2 17Q38.3 17 43 20.3L48.5 13.2Q52.2 21.7 51.3 32.9Q51.3 49.9 40.6 55.5Q35.9 58.3 31.2 58.3Q26.5 58.3 21.8 55.5Q11 49.9 11 32.9Q10.1 21.7 13.9 13.2Z"/>' +
    '<path fill="var(--a-t)" d="M21 41Q22 31 32 31Q42 31 43 41Q44 52 32 57Q20 52 21 41Z"/>' +
    '<path fill="none" stroke="var(--a-t2)" stroke-width="1.6" d="M26 42Q28 44.4 30 42M34 42Q36 44.4 38 42M30 48.6Q32 51 34 48.6"/>' +
    '<path fill="var(--a-n2)" d="M11.6 33Q7.6 46 18 54.6Q20 44 15.6 33Z"/>' +
    '<path fill="var(--a-n2)" d="M52.4 33Q56.4 46 46 54.6Q44 44 48.4 33Z"/><circle cx="23.4" cy="28.6" r="8.4" fill="var(--a-m2)"/>' +
    '<circle cx="40.6" cy="28.6" r="8.4" fill="var(--a-m2)"/><circle cx="22.8" cy="28" r="7.6" fill="var(--a-m)"/>' +
    '<circle cx="40" cy="28" r="7.6" fill="var(--a-m)"/><circle cx="24" cy="29" r="5" fill="var(--a-y)"/>' +
    '<circle cx="40" cy="29" r="5" fill="var(--a-y)"/><ellipse cx="24" cy="29.2" rx="3.2" ry="3.6" fill="var(--a-k)"/>' +
    '<circle cx="23" cy="27.8" r="1.3" fill="var(--a-w)"/><ellipse cx="40" cy="29.2" rx="3.2" ry="3.6" fill="var(--a-k)"/>' +
    '<circle cx="39" cy="27.8" r="1.3" fill="var(--a-w)"/><path fill="var(--a-o)" d="M29 34.6H35L32 40.6Z"/>' +
    '<path fill="var(--a-o2)" d="M32 34.6H35L32 40.6Z"/>' +
    '<ellipse cx="18.6" cy="18.6" rx="3.4" ry="1.6" fill="var(--a-n1)" transform="rotate(40 18.6 18.6)"/>' +
    '<path fill="none" stroke="var(--a-o)" stroke-width="2.2" d="M27 59.4V61.6M30 59.6V61.8M34 59.6V61.8M37 59.4V61.6"/>',
  helicopter:
    '<path fill="none" stroke="var(--a-k2)" stroke-width="2.8" d="M6 8.6H58"/>' +
    '<rect x="29.6" y="8" width="4.8" height="8.4" rx="1.4" fill="var(--a-e3)"/>' +
    '<rect x="27" y="6.6" width="10" height="3.6" rx="1.8" fill="var(--a-k2)"/>' +
    '<path fill="var(--a-r2)" d="M19 25L5 21.4Q2.6 21 2.6 23.6V26.6Q2.6 29 5 29L19 33Z"/>' +
    '<path fill="var(--a-r)" d="M19 25L5 21.4Q3.4 21.2 3.4 23V25.4L19 28Z"/>' +
    '<path fill="var(--a-r2)" d="M3 24L2 14.6Q2 12.6 4 12.6H6.4L9.4 23.4Z"/>' +
    '<path fill="none" stroke="var(--a-k2)" stroke-width="1.8" d="M5.6 14.6V25.4"/>' +
    '<circle cx="5.6" cy="20" r="1.8" fill="var(--a-e3)"/>' +
    '<path fill="none" stroke="var(--a-e2)" stroke-width="2.4" d="M22.6 43L20.6 51M44.6 43L46.6 51"/>' +
    '<path fill="none" stroke="var(--a-k2)" stroke-width="2.8" d="M12.6 51.6H53.6Q57 51.6 58.4 48.4"/>' +
    '<path fill="var(--a-r2)" d="M15 31Q15 16 30 15.4H40Q51.6 15.4 56 27.6Q58 34 56 38Q53 43.6 44 43.6H25Q15 43.6 15 31Z"/>' +
    '<path fill="var(--a-r)" d="M15.4 30.4Q15.4 16.3 29.5 15.7H38.9Q49.8 15.7 53.9 27.2Q55.8 33.2 53.9 36.9Q51.1 42.2 42.7 42.2H24.8Q15.4 42.2 15.4 30.4Z"/>' +
    '<path fill="var(--a-c1)" d="M39.6 18.4H42.4Q50.6 18.6 53.6 28Q54.4 31 51.6 31H39.6Q38.4 31 38.4 29.6V19.6Q38.4 18.4 39.6 18.4Z"/>' +
    '<path fill="var(--a-w)" opacity="0.7" d="M42 28L46.4 20.4H48.4L44 28Z"/>' +
    '<path fill="none" stroke="var(--a-r2)" stroke-width="1.4" d="M34.6 19V40"/>' +
    '<ellipse cx="23" cy="22.6" rx="4.4" ry="2" fill="var(--a-r1)" opacity="0.9" transform="rotate(-24 23 22.6)"/>' +
    '<rect x="26" y="26.6" width="6" height="3" rx="1.5" fill="var(--a-r2)"/>',
  rocket:
    '<path fill="var(--a-o)" d="M16.5 41.5L26.6 49.3Q22.1 55.4 13.2 56.1Q11.7 47.3 16.5 41.5Z"/>' +
    '<path fill="var(--a-y)" d="M18.7 43.2L24.4 47.6Q20.9 52 15.6 53Q15.2 47.6 18.7 43.2Z"/>' +
    '<path fill="var(--a-e2)" d="M17.8 36.2L31.4 46.8L26.1 50.2L15.7 42.1Z"/>' +
    '<path fill="var(--a-r2)" d="M41.9 39.8L42.4 55.4Q42.2 59 38.5 59.4L32.1 52.4Z"/>' +
    '<path fill="var(--a-w3)" d="M49.9 9.1Q54.2 24 42.5 39L33.9 50L14.1 34.5L22.7 23.5Q34.4 8.5 49.9 9.1Z"/>' +
    '<path fill="var(--a-w2)" d="M49.5 9.3Q53.8 23.6 42.4 38.2L34.1 48.8L14.8 33.8L23.2 23.2Q34.5 8.6 49.5 9.3Z"/>' +
    '<path fill="var(--a-w)" d="M48.3 9.7Q52.2 22.8 41.9 35.9L34.3 45.7L16.8 32L24.4 22.2Q34.7 9.1 48.3 9.7Z"/>' +
    '<path fill="var(--a-r2)" d="M49.9 9.1Q52.8 19 49.7 27.5L32 13.8Q39.5 8.7 49.9 9.1Z"/>' +
    '<path fill="var(--a-r)" d="M49.9 9.1Q51.5 16.8 48.7 24.2L33.3 12.2Q39.5 8.7 49.9 9.1Z"/>' +
    '<path fill="var(--a-r)" d="M22.1 24.2L6.8 27.5Q3.4 28.7 3.8 32.3L12.2 36.9Z"/>' +
    '<path fill="var(--a-r2)" d="M26.9 33.1L32.2 37.2L20.9 51.7L15.5 47.6Z"/><circle cx="34.5" cy="28.8" r="6.6" fill="var(--a-e2)"/>' +
    '<circle cx="34.5" cy="28.8" r="4.8" fill="var(--a-b)"/><circle cx="32.9" cy="27.2" r="1.6" fill="var(--a-w)" opacity="0.85"/>' +
    '<path fill="var(--a-w)" opacity="0.9" d="M25.1 27.9Q31.5 18.9 40.2 14.3L41.8 15.6Q33.7 20.7 27.1 29.5Z"/>',
  tie:
    '<path fill="var(--a-w3)" d="M18.6 3.6L31.4 10.6L25.4 19.6Q20.6 16.4 18.6 3.6Z"/>' +
    '<path fill="var(--a-w)" d="M19.4 5L30.4 11L25.4 18Q21.4 15 19.4 5Z"/>' +
    '<path fill="var(--a-w3)" d="M45.4 3.6L32.6 10.6L38.6 19.6Q43.4 16.4 45.4 3.6Z"/>' +
    '<path fill="var(--a-w2)" d="M44.6 5L33.6 11L38.6 18Q42.6 15 44.6 5Z"/>' +
    '<path fill="var(--a-b2)" d="M27.6 20H36.4L44.8 50Q45.2 53 42.6 55.6L34 61.6Q32 63 30 61.6L21.4 55.6Q18.8 53 19.2 50Z"/>' +
    '<path fill="var(--a-b)" d="M27.6 20.2H35.8L43.7 48.4Q44.1 51.2 41.7 53.7L33.6 59.3Q31.7 60.6 29.8 59.3L21.7 53.7Q19.3 51.2 19.7 48.4Z"/>' +
    '<path fill="var(--a-y)" d="M24.4 31.6L38 25.6L39 29.2L23.3 35.2Z"/>' +
    '<path fill="var(--a-y)" d="M21.3 42.6L41 36.6L42.1 40.2L20.3 46.2Z"/>' +
    '<path fill="var(--a-y)" d="M18.2 53.4L44.1 47.4L45.1 51L17.2 57Z"/><path fill="var(--a-b2)" d="M25.4 10.4H38.6L36.4 21.4H27.6Z"/>' +
    '<path fill="var(--a-b)" d="M25.4 10.4H37.4L35.4 20.4H27.6Z"/>' +
    '<path fill="var(--a-b1)" opacity="0.9" d="M26.4 11.6H32L31 13.6H26.8Z"/>' +
    '<path fill="none" stroke="var(--a-b1)" stroke-width="1.6" opacity="0.8" d="M26.6 24L23 47"/>',
  boots:
    '<path fill="var(--a-y3)" d="M39 6Q39 3 42 3H55Q58 3 58 6V41Q58 44 60 46.6L61 52.6Q61 57 57 57H25Q20 57 20 52Q20 45 27 43.6L37 42Q39 41.6 39 39Z"/>' +
    '<path fill="var(--a-y2)" d="M38.3 6Q38.3 3.2 41.1 3.2H53.3Q56.1 3.2 56.1 6V38.9Q56.1 41.7 58 44.2L58.9 49.8Q58.9 54 55.2 54H25.1Q20.4 54 20.4 49.3Q20.4 42.7 27 41.4L36.4 39.9Q38.3 39.5 38.3 37Z"/>' +
    '<path fill="var(--a-n3)" stroke="var(--a-n3)" stroke-width="1.4" d="M20.4 53H61V54Q61 57 57 57H25Q20.4 57 20.4 54Z"/>' +
    '<ellipse cx="48.6" cy="4.4" rx="8.6" ry="2" fill="var(--a-y3)"/>' +
    '<path fill="var(--a-y2)" d="M24 8Q24 5 27 5H40Q43 5 43 8V43Q43 46 45 48.6L46 54.6Q46 59 42 59H10Q5 59 5 54Q5 47 12 45.6L22 44Q24 43.6 24 41Z"/>' +
    '<path fill="var(--a-y)" d="M23.3 8Q23.3 5.2 26.1 5.2H38.3Q41.1 5.2 41.1 8V40.9Q41.1 43.7 43 46.2L43.9 51.8Q43.9 56 40.2 56H10.1Q5.4 56 5.4 51.3Q5.4 44.7 12 43.4L21.4 41.9Q23.3 41.5 23.3 39Z"/>' +
    '<path fill="var(--a-n3)" stroke="var(--a-n3)" stroke-width="1.4" d="M5.4 55H46V56Q46 59 42 59H10Q5.4 59 5.4 56Z"/>' +
    '<ellipse cx="33.6" cy="6.4" rx="8.6" ry="2" fill="var(--a-y3)"/>' +
    '<path fill="var(--a-y1)" opacity="0.9" d="M27 10H30V40Q30 42 28.6 43L27 44Z"/>' +
    '<ellipse cx="10.4" cy="49.6" rx="3" ry="1.4" fill="var(--a-y1)" opacity="0.9" transform="rotate(-14 10.4 49.6)"/>' +
    '<path fill="none" stroke="var(--a-y2)" stroke-width="1.6" d="M24.4 14H42.4"/>',
  dice:
    '<path fill="var(--a-r1)" stroke="var(--a-r1)" stroke-width="3" d="M32 6L56 16L32 26L8 16Z"/>' +
    '<path fill="var(--a-r)" stroke="var(--a-r)" stroke-width="3" d="M8 16L32 26V58L8 46Z"/>' +
    '<path fill="var(--a-r2)" stroke="var(--a-r2)" stroke-width="3" d="M32 26L56 16V46L32 58Z"/>' +
    '<ellipse cx="32" cy="16" rx="3.8" ry="2.2" fill="var(--a-w)"/>' +
    '<ellipse cx="14.6" cy="27.2" rx="2.6" ry="3.4" fill="var(--a-w)" transform="rotate(-22 14.6 27.2)"/>' +
    '<ellipse cx="25.4" cy="44.8" rx="2.6" ry="3.4" fill="var(--a-w)" transform="rotate(-22 25.4 44.8)"/>' +
    '<ellipse cx="38" cy="31" rx="2.6" ry="3.4" fill="var(--a-w2)" transform="rotate(22 38 31)"/>' +
    '<ellipse cx="44" cy="37" rx="2.6" ry="3.4" fill="var(--a-w2)" transform="rotate(22 44 37)"/>' +
    '<ellipse cx="50" cy="43" rx="2.6" ry="3.4" fill="var(--a-w2)" transform="rotate(22 50 43)"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="1.4" opacity="0.6" d="M11.6 16.2L30.6 8.4"/>' +
    '<path fill="none" stroke="var(--a-r1)" stroke-width="1.4" opacity="0.7" d="M9.6 20.4V42.6"/>',
  chair:
    '<rect x="33.6" y="30" width="3.6" height="22" rx="1.4" fill="var(--a-n3)"/>' +
    '<rect x="8.6" y="9" width="4.4" height="47" rx="1.6" fill="var(--a-n2)"/>' +
    '<rect x="8.6" y="9" width="2" height="47" rx="1" fill="var(--a-n)"/>' +
    '<rect x="33" y="5" width="4.4" height="27" rx="1.6" fill="var(--a-n2)"/>' +
    '<rect x="33" y="5" width="2" height="27" rx="1" fill="var(--a-n)"/>' +
    '<path fill="var(--a-n2)" stroke="var(--a-n2)" stroke-width="1.6" d="M10 9L35 5V10L10 14Z"/>' +
    '<path fill="var(--a-n)" stroke="var(--a-n)" stroke-width="1.6" d="M10 9L35 5V7.4L10 11.4Z"/>' +
    '<path fill="var(--a-n2)" stroke="var(--a-n2)" stroke-width="1.4" d="M10 20L35 16V19L10 23Z"/>' +
    '<rect x="23.6" y="41" width="4.4" height="20.6" rx="1.6" fill="var(--a-n2)"/>' +
    '<rect x="23.6" y="41" width="2" height="20.6" rx="1" fill="var(--a-n)"/>' +
    '<rect x="50" y="37" width="4.4" height="20" rx="1.6" fill="var(--a-n2)"/>' +
    '<rect x="50" y="37" width="2" height="20" rx="1" fill="var(--a-n)"/>' +
    '<path fill="var(--a-n2)" stroke="var(--a-n2)" stroke-width="1.6" d="M26 40L52 35V39.4L26 44.4Z"/>' +
    '<path fill="var(--a-n)" stroke="var(--a-n)" stroke-width="1.6" d="M9 34L26 40V44.4L9 38.4Z"/>' +
    '<path fill="var(--a-r2)" stroke="var(--a-r2)" stroke-width="2.4" d="M10 32.6L35 28.6L51 34.4L26 39Z"/>' +
    '<path fill="var(--a-r)" stroke="var(--a-r)" stroke-width="2" d="M10.6 31.6L34.6 27.8L49.4 33.2L25.6 37.4Z"/>' +
    '<path fill="none" stroke="var(--a-r1)" stroke-width="1.4" opacity="0.9" d="M13.6 31.6L33.6 28.6"/>',
  bear:
    '<circle cx="14" cy="16" r="8.4" fill="var(--a-n2)"/><circle cx="13.2" cy="15.2" r="7.4" fill="var(--a-n)"/>' +
    '<circle cx="14" cy="16" r="4" fill="var(--a-t)"/><circle cx="50" cy="16" r="8.4" fill="var(--a-n2)"/>' +
    '<circle cx="49.2" cy="15.2" r="7.4" fill="var(--a-n)"/><circle cx="50" cy="16" r="4" fill="var(--a-t)"/>' +
    '<ellipse cx="32" cy="35" rx="23" ry="21" fill="var(--a-n2)"/><ellipse cx="30.6" cy="33.6" rx="20.8" ry="19" fill="var(--a-n)"/>' +
    '<ellipse cx="21.4" cy="21.6" rx="5.6" ry="2.6" fill="var(--a-n1)" transform="rotate(-30 21.4 21.6)"/>' +
    '<ellipse cx="32" cy="43.4" rx="11.6" ry="8.8" fill="var(--a-t2)"/>' +
    '<ellipse cx="31.4" cy="42.8" rx="10.6" ry="7.8" fill="var(--a-t)"/>' +
    '<ellipse cx="27.6" cy="39.6" rx="3.6" ry="1.6" fill="var(--a-t1)" transform="rotate(-15 27.6 39.6)"/>' +
    '<ellipse cx="23.4" cy="30.4" rx="2.8" ry="3.3" fill="var(--a-k)"/><circle cx="22.5" cy="29.1" r="1.1" fill="var(--a-w)"/>' +
    '<ellipse cx="40.6" cy="30.4" rx="2.8" ry="3.3" fill="var(--a-k)"/><circle cx="39.7" cy="29.1" r="1.1" fill="var(--a-w)"/>' +
    '<path fill="var(--a-k)" d="M27.4 37.6Q32 35 36.6 37.6Q36.2 41.6 32 43Q27.8 41.6 27.4 37.6Z"/>' +
    '<ellipse cx="30.4" cy="37.6" rx="1.6" ry="0.9" fill="var(--a-w)" opacity="0.8" transform="rotate(-10 30.4 37.6)"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="2.2" d="M32 43V45.4M32 45.4Q29 48.6 26.4 46.4M32 45.4Q35 48.6 37.6 46.4"/>' +
    '<ellipse cx="16.6" cy="40.6" rx="3.2" ry="2" fill="var(--a-p)" opacity="0.55"/>' +
    '<ellipse cx="47.4" cy="40.6" rx="3.2" ry="2" fill="var(--a-p)" opacity="0.55"/>',
  dress:
    '<path fill="var(--a-p2)" d="M20.6 8.4Q13 9 11 14Q10 19.4 15.6 20.6L19.6 18.4Z"/>' +
    '<path fill="var(--a-p)" d="M20 9.4Q14 10 12.4 14Q11.6 18 15.6 19L19.4 17.4Z"/>' +
    '<path fill="var(--a-p2)" d="M43.4 8.4Q51 9 53 14Q54 19.4 48.4 20.6L44.4 18.4Z"/>' +
    '<path fill="var(--a-p2)" d="M24 6Q28 9 32 9Q36 9 40 6L44 8Q46 9 45.6 12L43 26Q42.6 29 44 31L55 52Q57 57 52 58.6Q42 61 32 61Q22 61 12 58.6Q7 57 9 52L20 31Q21.4 29 21 26L18.4 12Q18 9 20 8Z"/>' +
    '<path fill="var(--a-p)" d="M23.4 6.2Q27.1 9 30.9 9Q34.7 9 38.4 6.2L42.2 8.1Q44.1 9 43.7 11.8L41.2 25Q40.9 27.8 42.2 29.7L52.5 49.4Q54.4 54.1 49.7 55.6Q40.3 57.9 30.9 57.9Q21.5 57.9 12.1 55.6Q7.4 54.1 9.3 49.4L19.6 29.7Q20.9 27.8 20.6 25L18.1 11.8Q17.7 9 19.6 8.1Z"/>' +
    '<path fill="var(--a-p3)" d="M24 6Q28 11.6 32 11.6Q36 11.6 40 6Q36 8.4 32 8.4Q28 8.4 24 6Z"/>' +
    '<path fill="none" stroke="var(--a-p2)" stroke-width="1.6" d="M27 34L23 58.6M32 34V60.4M37 34L41 58.6"/>' +
    '<path fill="var(--a-w2)" d="M20.6 26.4Q32 29 43.4 26.4L43.6 31.6Q32 34.2 20.4 31.6Z"/>' +
    '<path fill="var(--a-w)" d="M20.6 26.4Q32 29 43.4 26.4V29.4Q32 32 20.6 29.4Z"/>' +
    '<path fill="var(--a-w2)" d="M32 30Q25 24 23.4 28Q22.4 33 32 31.4Q41.6 33 40.6 28Q39 24 32 30Z"/>' +
    '<circle cx="32" cy="30.4" r="2.2" fill="var(--a-w)"/><circle cx="18" cy="48" r="1.6" fill="var(--a-w)" opacity="0.8"/>' +
    '<circle cx="27.6" cy="44" r="1.6" fill="var(--a-w)" opacity="0.8"/>' +
    '<circle cx="37" cy="50" r="1.6" fill="var(--a-w)" opacity="0.8"/>' +
    '<circle cx="45.6" cy="46" r="1.6" fill="var(--a-w)" opacity="0.8"/>' +
    '<circle cx="24" cy="54.6" r="1.6" fill="var(--a-w)" opacity="0.8"/>' +
    '<circle cx="40.6" cy="40" r="1.6" fill="var(--a-w)" opacity="0.8"/>' +
    '<ellipse cx="25.4" cy="17" rx="2" ry="5.4" fill="var(--a-p1)" opacity="0.9" transform="rotate(12 25.4 17)"/>',
});
/* ---------- object art set C: 40 pictures (P4-15; DESIGN_SYSTEM.md section 6.5) ----------
   The next 40 picture words that still showed as emoji after sets A (src/js/16-art-a.js) and B (src/data/d-art-b.js), chosen the
   same way as set B (PROGRESS P4-15): Spanish units (places, house, school, clothes, weather, transport, adjectives, verbs), reading
   words (digraphs, vowel teams, syllables), riddles, Memory Match, logic grids and vocabulary pictures. Same style, rules and limits
   as sets A and B: 64x64 grid, light from the top left, up to four tones per colour area (base, shade x2 lower right, highlight x1,
   deep accent x3), white and cream objects edged in their own deep tone, faces only on animals (the snowman keeps his coal eyes and
   carrot nose: they are what makes him a snowman); only var(--a-x) roles from src/css/21-art.css; <path>/<circle>/<ellipse>, no
   ids, defs, gradients, filters, text or raw hex; up to 2.5 KB each.
   This file is data (A11): it loads after all code, and ART is read only inside functions (picFor/picArt at render time), so a
   drawing here shows wherever a question asks picFor for its word. tools/test.js "object art set C P4-15" checks the rules.
   Review: node tools/shots.js art-c (this set) and art (sets A, B and C together). */
Object.assign(ART, {
  pizza:
    '<path fill="var(--a-y2)" d="M7 15Q32 9 57 15L35 59Q32 63 29 59Z"/>' +
    '<path fill="var(--a-y)" d="M7.9 14.9Q31.2 9.4 54.4 14.9L34 55.9Q31.2 59.6 28.4 55.9Z"/>' +
    '<path fill="var(--a-y1)" opacity="0.8" d="M11 18Q13 18 15 19L30 52Q29 54 28 52Z"/><circle cx="22" cy="25" r="5" fill="var(--a-r2)"/>' +
    '<circle cx="21.6" cy="24.6" r="4.4" fill="var(--a-r)"/>' +
    '<ellipse cx="19.9" cy="22.8" rx="1.6" ry="0.9" fill="var(--a-r1)" transform="rotate(-40 19.9 22.8)"/>' +
    '<circle cx="41" cy="24" r="5" fill="var(--a-r2)"/><circle cx="40.6" cy="23.6" r="4.4" fill="var(--a-r)"/>' +
    '<ellipse cx="38.9" cy="21.8" rx="1.6" ry="0.9" fill="var(--a-r1)" transform="rotate(-40 38.9 21.8)"/>' +
    '<circle cx="31" cy="38" r="4.6" fill="var(--a-r2)"/><circle cx="30.7" cy="37.7" r="4" fill="var(--a-r)"/>' +
    '<ellipse cx="29.1" cy="35.9" rx="1.5" ry="0.8" fill="var(--a-r1)" transform="rotate(-40 29.1 35.9)"/>' +
    '<circle cx="32" cy="51" r="3" fill="var(--a-r2)"/><circle cx="31.7" cy="50.7" r="2.6" fill="var(--a-r)"/>' +
    '<path fill="none" stroke="var(--a-r3)" stroke-width="1.8" opacity="0.6" d="M19.6 27.4h0.1M43.4 26.4h0.1M33 40h0.1"/>' +
    '<ellipse cx="37" cy="31" rx="2.6" ry="1.3" fill="var(--a-g)" transform="rotate(-30 37 31)"/>' +
    '<ellipse cx="26" cy="44" rx="2.4" ry="1.2" fill="var(--a-g2)" transform="rotate(40 26 44)"/>' +
    '<path fill="var(--a-t2)" d="M4 15Q4 8.6 11 7.6Q32 3 53 7.6Q60 8.6 60 15Q60 19.4 56 19.6Q32 13 8 19.6Q4 19.4 4 15Z"/>' +
    '<path fill="var(--a-t)" d="M4 14Q4 8.4 10.6 7.4Q32 3 53 7.4Q58.6 8.4 58.6 13.4Q58.4 17 55 17.2Q32 11 8.4 17.4Q4 17 4 14Z"/>' +
    '<path fill="none" stroke="var(--a-t1)" stroke-width="1.8" d="M8.6 11Q30 5.8 51 9.6"/>' +
    '<path fill="none" stroke="var(--a-t2)" stroke-width="1.8" d="M16 12.4h0.1M28 9.6h0.1M41 10.2h0.1M52 12.2h0.1"/>',
  snowflake:
    '<path fill="none" stroke="var(--a-c2)" stroke-width="6" d="M32.9 32.9L32.9 4.9M32.9 18.9L26.9 12.9M32.9 18.9L38.9 12.9M32.9 11.9L28.7 7.7M32.9 11.9L37.1 7.7M32.9 32.9L57.1 18.9M45 25.9L47.2 17.7M45 25.9L53.2 28.1M51.1 22.4L52.6 16.6M51.1 22.4L56.9 24M32.9 32.9L57.1 46.9M45 39.9L53.2 37.7M45 39.9L47.2 48.1M51.1 43.4L56.9 41.8M51.1 43.4L52.6 49.2M32.9 32.9L32.9 60.9M32.9 46.9L38.9 52.9M32.9 46.9L26.9 52.9M32.9 53.9L37.1 58.1M32.9 53.9L28.7 58.1M32.9 32.9L8.7 46.9M20.8 39.9L18.6 48.1M20.8 39.9L12.6 37.7M14.7 43.4L13.2 49.2M14.7 43.4L8.9 41.8M32.9 32.9L8.7 18.9M20.8 25.9L12.6 28.1M20.8 25.9L18.6 17.7M14.7 22.4L8.9 24M14.7 22.4L13.2 16.6"/>' +
    '<path fill="none" stroke="var(--a-c)" stroke-width="4.4" d="M32 32L32 4M32 18L26 12M32 18L38 12M32 11L27.8 6.8M32 11L36.2 6.8M32 32L56.2 18M44.1 25L46.3 16.8M44.1 25L52.3 27.2M50.2 21.5L51.7 15.7M50.2 21.5L56 23.1M32 32L56.2 46M44.1 39L52.3 36.8M44.1 39L46.3 47.2M50.2 42.5L56 40.9M50.2 42.5L51.7 48.3M32 32L32 60M32 46L38 52M32 46L26 52M32 53L36.2 57.2M32 53L27.8 57.2M32 32L7.8 46M19.9 39L17.7 47.2M19.9 39L11.7 36.8M13.8 42.5L12.3 48.3M13.8 42.5L8 40.9M32 32L7.8 18M19.9 25L11.7 27.2M19.9 25L17.7 16.8M13.8 21.5L8 23.1M13.8 21.5L12.3 15.7"/>' +
    '<path fill="var(--a-c2)" d="M32.6 25L39.2 28.8L39.2 36.4L32.6 40.2L26 36.4L26 28.8Z"/>' +
    '<path fill="var(--a-c)" d="M32 25.2L37.9 28.6L37.9 35.4L32 38.8L26.1 35.4L26.1 28.6Z"/>' +
    '<path fill="var(--a-c1)" d="M32 28.4L35.1 30.2L35.1 33.8L32 35.6L28.9 33.8L28.9 30.2Z"/>' +
    '<path fill="none" stroke="var(--a-c1)" stroke-width="1.6" opacity="0.9" d="M24.2 36.5L10.3 44.5M24.2 27.5L10.3 19.5M32 23L32 7"/>' +
    '<circle cx="32" cy="4.4" r="1.6" fill="var(--a-w)" opacity="0.9"/><circle cx="9.6" cy="18.6" r="1.4" fill="var(--a-w)" opacity="0.9"/>' +
    '<circle cx="28.6" cy="28.6" r="1.2" fill="var(--a-w)"/>',
  elephant:
    '<ellipse cx="36" cy="59.6" rx="24" ry="2.6" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-e3)" d="M35 46H41V57Q41 59 39 59H37Q35 59 35 57Z"/>' +
    '<path fill="var(--a-e3)" d="M50.6 46H56V56.6Q56 58.6 54 58.6H52.6Q50.6 58.6 50.6 56.6Z"/>' +
    '<path fill="none" stroke="var(--a-e2)" stroke-width="2" d="M58.6 30Q62 34 61.4 39"/><ellipse cx="61.4" cy="40" rx="1.6" ry="2.4" fill="var(--a-k2)"/>' +
    '<path fill="var(--a-e2)" d="M22 30Q26 15 42 14Q58 14 60 30Q61 42 55 46V56Q55 59 52 59H48.6Q46 59 46 56V49Q38 51 32 49V56Q32 59 29 59H25.6Q23 59 23 56V44Q20 38 22 30Z"/>' +
    '<path fill="var(--a-e)" d="M22.3 29Q26 15.1 40.9 14.1Q55.8 14.1 57.6 29Q58.6 40.2 53 43.9V53.2Q53 56 50.2 56H47Q44.6 56 44.6 53.2V46.7Q37.2 48.6 31.6 46.7V53.2Q31.6 56 28.8 56H25.6Q23.2 56 23.2 53.2V42Q20.4 36.5 22.3 29Z"/>' +
    '<ellipse cx="38" cy="21" rx="9" ry="3.2" fill="var(--a-e1)" opacity="0.9" transform="rotate(-12 38 21)"/>' +
    '<ellipse cx="25.6" cy="57" rx="1.6" ry="1.3" fill="var(--a-w2)"/><ellipse cx="29.6" cy="57" rx="1.6" ry="1.3" fill="var(--a-w2)"/>' +
    '<ellipse cx="48.6" cy="57" rx="1.6" ry="1.3" fill="var(--a-w2)"/><ellipse cx="52.6" cy="57" rx="1.6" ry="1.3" fill="var(--a-w2)"/>' +
    '<path fill="var(--a-e2)" d="M8 22Q8 10 20 9Q32 9 33 22Q33 31 26 35Q22 37 20 42Q18.6 48 19.4 52Q20 55.6 17 56Q13.4 56.4 12.4 52.4Q10.6 46 12.4 38Q8 32 8 22Z"/>' +
    '<path fill="var(--a-e)" d="M8.3 21.2Q8.3 10.1 19.4 9.1Q30.6 9.1 31.5 21.2Q31.5 29.6 25 33.3Q21.3 35.2 19.4 39.8Q18.1 45.4 18.9 49.1Q19.4 52.5 16.7 52.9Q13.3 53.2 12.4 49.5Q10.7 43.6 12.4 36.1Q8.3 30.5 8.3 21.2Z"/>' +
    '<path fill="none" stroke="var(--a-e2)" stroke-width="1.6" d="M14 44Q16.4 45 18.6 44.2"/>' +
    '<ellipse cx="15" cy="15" rx="5" ry="2.6" fill="var(--a-e1)" opacity="0.9" transform="rotate(-30 15 15)"/>' +
    '<path fill="var(--a-w3)" d="M21.4 36Q22.4 42 28 43.6Q30 43.6 29.6 42Q25.4 40 25.6 35.4Z"/>' +
    '<path fill="var(--a-w)" d="M21.6 36.4Q22.6 41.4 27.4 42.8Q28.6 42.6 28.4 41.8Q24.8 39.6 25 35.8Z"/>' +
    '<path fill="var(--a-e2)" d="M27 13Q40 10 43 22Q44.6 33 36 37Q29 39 27 33Q25.6 24 27 13Z"/>' +
    '<path fill="var(--a-e)" d="M27.4 13.6Q38.6 11 41.4 21.6Q42.6 31 35 35Q29.6 36.6 28.2 32Q26.6 24 27.4 13.6Z"/>' +
    '<path fill="var(--a-p)" opacity="0.85" d="M30 17Q37.4 16 38.6 23Q39.4 29.6 34 32Q31 33 30.4 30Q29.4 24 30 17Z"/>' +
    '<ellipse cx="17.4" cy="20.6" rx="2.2" ry="2.8" fill="var(--a-k)"/><circle cx="16.6" cy="19.5" r="0.9" fill="var(--a-w)"/>' +
    '<ellipse cx="13.6" cy="27.6" rx="2.8" ry="1.8" fill="var(--a-p)" opacity="0.55"/>',
  icecream:
    '<path fill="var(--a-t3)" d="M17 30L32 62L47 30Z"/><path fill="var(--a-t)" d="M18.6 30.6L32 59.6L44.6 30.6Z"/>' +
    '<path fill="none" stroke="var(--a-t2)" stroke-width="1.6" d="M22 33L38.6 49.6M30 33L41.4 44.4M21.6 40L35 53.4M42 33L26.6 48.4M34 33L23 44M43.6 39L31 51.6"/>' +
    '<path fill="var(--a-t1)" opacity="0.9" d="M19.6 31L24.6 41.6L22.6 31Z"/>' +
    '<path fill="var(--a-g1)" d="M12 30Q10 22 18 19Q24 16 32 18Q42 15.6 48 20Q55 24 52 31Q50 34 46 32Q43 35 38 33Q34 36 30 33Q25 35.6 22 33Q16 35 12 30Z"/>' +
    '<path fill="var(--a-g1)" d="M12.2 29.3Q10.4 21.8 17.9 18.9Q23.5 16.1 31 18Q40.4 15.7 46.1 19.9Q52.7 23.6 49.8 30.2Q48 33 44.2 31.2Q41.4 34 36.7 32.1Q32.9 34.9 29.2 32.1Q24.5 34.5 21.6 32.1Q16 34 12.2 29.3Z"/>' +
    '<path fill="var(--a-g)" d="M13 30Q15 33 19 32.4Q21 34.6 24.6 33.4Q27 35.6 30 33.6Q33 35.8 36.6 33.6Q40 35.6 43 32.6Q47 34.4 50 31.6Q48.6 33.8 46 33.4Q43 36 38 34.4Q34 37 30 34.4Q25 37 21.6 34.4Q16 36 13 30Z"/>' +
    '<path fill="var(--a-p2)" d="M16 23Q14 9 30 6Q44 4 48 15Q50 22 46 25Q42 28 38 26Q34 29 30 26.6Q25 29 22 26Q18 28 16 23Z"/>' +
    '<path fill="var(--a-p)" d="M16.3 22Q14.4 8.9 29.3 6.1Q42.3 4.3 46 14.5Q47.9 21 44.2 23.8Q40.5 26.6 36.7 24.7Q33 27.5 29.3 25.3Q24.7 27.5 21.9 24.7Q18.1 26.6 16.3 22Z"/>' +
    '<ellipse cx="23" cy="12" rx="4.6" ry="2.4" fill="var(--a-p1)" transform="rotate(-30 23 12)"/>' +
    '<circle cx="19.6" cy="18" r="1.1" fill="var(--a-w)" opacity="0.8"/><path fill="none" stroke="var(--a-r3)" stroke-width="1.6" d="M34 6Q36 2 40 1.6"/>' +
    '<circle cx="33.4" cy="6.6" r="4" fill="var(--a-r2)"/><circle cx="33.1" cy="6.3" r="3.4" fill="var(--a-r)"/>' +
    '<ellipse cx="31.7" cy="4.8" rx="1.3" ry="0.7" fill="var(--a-r1)" transform="rotate(-40 31.7 4.8)"/>' +
    '<path fill="none" stroke="var(--a-y2)" stroke-width="1.6" d="M37 13L39 12M28 16L29.6 17.4M40.6 19L42.4 20M24 21L25.6 20"/>' +
    '<path fill="none" stroke="var(--a-b)" stroke-width="1.6" d="M33 20L35 20.6M42 12.6L43.6 14M20 15.6L21.4 14.4"/>',
  beach:
    '<path fill="var(--a-b2)" d="M2 44Q2 38 9 38Q16 36 24 38Q32 36 40 38Q48 36 55 38Q62 38 62 44Q62 58 48 60H16Q2 58 2 44Z"/>' +
    '<path fill="var(--a-b)" d="M2 43Q2 38.4 8.6 38.4Q16 36.6 24 38.4Q32 36.6 40 38.4Q48 36.6 55 38.4Q60.6 38.6 60.6 43Q60.4 55 47 57H16Q2.4 55 2 43Z"/>' +
    '<path fill="none" stroke="var(--a-b1)" stroke-width="1.8" opacity="0.9" d="M7 42.6Q11 40.6 15 42.6M44 41.6Q48 39.6 52 41.6"/>' +
    '<path fill="var(--a-t2)" d="M8 53Q10 44 26 43Q44 42 54 48Q60 52 56 57Q50 61 32 61Q14 61 10 58Q7 56 8 53Z"/>' +
    '<path fill="var(--a-t)" d="M8.4 52Q10.4 44 26 43Q43 42.4 52.6 47.6Q57.6 51 54.4 55Q49 58.6 32 58.6Q15 58.6 11 56.4Q8 55 8.4 52Z"/>' +
    '<path fill="var(--a-t1)" opacity="0.9" d="M14 50Q18 46.6 28 46Q22 48 16 51.6Z"/>' +
    '<path fill="none" stroke="var(--a-t2)" stroke-width="1.8" d="M40 54h0.1M22 54.6h0.1M28 51h0.1"/>' +
    '<path fill="var(--a-e3)" d="M30.6 18H33.2L34.4 50H31.6Z"/><path fill="var(--a-e1)" d="M30.6 18H31.8L32.8 50H31.6Z"/>' +
    '<path fill="var(--a-r2)" d="M6 21Q8 4 32 3Q56 4 58 21Q54 18 50 20.6Q46 17.6 41 20Q36.6 17 32 19.6Q27.4 17 23 20Q18 17.6 14 20.6Q10 18 6 21Z"/>' +
    '<path fill="var(--a-r)" d="M6.6 20Q8.4 4.6 31 3.6Q53.6 4.4 56 18.4Q52.6 16.6 49.6 18.6Q45.6 16.2 41 18.4Q36.6 15.6 32 18Q27.4 15.6 23 18.4Q18.4 16.2 14.4 18.8Q10.4 16.6 6.6 20Z"/>' +
    '<path fill="var(--a-w3)" d="M17 6.6Q20.6 5 23.6 4.6Q22 11 23 20Q18.6 17.2 14 20.6Q14 12 17 6.6Z"/>' +
    '<path fill="var(--a-w)" d="M17.6 7Q20.4 5.6 23 5.2Q21.6 11 22.6 18.2Q18.6 16.4 14.6 18.6Q14.8 12 17.6 7Z"/>' +
    '<path fill="var(--a-w3)" d="M40.4 4.6Q43.4 5 47 6.6Q50 12 50 20.6Q45.4 17.2 41 20Q42 11 40.4 4.6Z"/>' +
    '<path fill="var(--a-w)" d="M41 5.2Q43.6 5.6 46.4 7Q49 12 49.4 18.6Q45.4 16.4 41.4 18.2Q42.4 11 41 5.2Z"/>' +
    '<ellipse cx="12.6" cy="13" rx="2" ry="4" fill="var(--a-r1)" opacity="0.9" transform="rotate(30 12.6 13)"/>' +
    '<circle cx="32" cy="3" r="1.8" fill="var(--a-y2)"/><circle cx="46" cy="50" r="4.4" fill="var(--a-y2)"/>' +
    '<circle cx="45.7" cy="49.7" r="3.9" fill="var(--a-y)"/>' +
    '<ellipse cx="44.2" cy="48" rx="1.4" ry="0.7" fill="var(--a-y1)" transform="rotate(-40 44.2 48)"/>' +
    '<path fill="var(--a-r)" d="M42.6 47.4Q46 48 46.4 54.4Q44 54 42.4 51.6Q41.6 49.4 42.6 47.4Z"/>',
  rabbit:
    '<ellipse cx="22.6" cy="17" rx="7.2" ry="15.6" fill="var(--a-w3)" transform="rotate(-12 22.6 17)"/>' +
    '<ellipse cx="22" cy="16.2" rx="5.6" ry="14" fill="var(--a-w)" transform="rotate(-12 22 16.2)"/>' +
    '<ellipse cx="23" cy="18" rx="3" ry="10.4" fill="var(--a-p)" transform="rotate(-12 23 18)"/>' +
    '<ellipse cx="41.4" cy="17" rx="7.2" ry="15.6" fill="var(--a-w3)" transform="rotate(12 41.4 17)"/>' +
    '<ellipse cx="40.8" cy="16.2" rx="5.6" ry="14" fill="var(--a-w)" transform="rotate(12 40.8 16.2)"/>' +
    '<ellipse cx="41.8" cy="18" rx="3" ry="10.4" fill="var(--a-p)" transform="rotate(12 41.8 18)"/>' +
    '<ellipse cx="42.6" cy="19" rx="1.6" ry="6" fill="var(--a-p2)" opacity="0.6" transform="rotate(12 42.6 19)"/>' +
    '<ellipse cx="32" cy="42" rx="21.6" ry="19.2" fill="var(--a-w3)"/><ellipse cx="32.2" cy="42.2" rx="20" ry="17.6" fill="var(--a-w2)"/>' +
    '<ellipse cx="31" cy="41" rx="18.6" ry="16.2" fill="var(--a-w)"/><ellipse cx="26.4" cy="48.4" rx="6" ry="4.6" fill="var(--a-w2)" opacity="0.7"/>' +
    '<ellipse cx="37.6" cy="48.4" rx="6" ry="4.6" fill="var(--a-w2)" opacity="0.7"/><ellipse cx="25.8" cy="47.6" rx="5.4" ry="4" fill="var(--a-w)"/>' +
    '<ellipse cx="38.2" cy="47.6" rx="5.4" ry="4" fill="var(--a-w)"/><ellipse cx="23.4" cy="38.4" rx="2.6" ry="3.2" fill="var(--a-k)"/>' +
    '<circle cx="22.5" cy="37.1" r="1" fill="var(--a-w)"/><ellipse cx="40.6" cy="38.4" rx="2.6" ry="3.2" fill="var(--a-k)"/>' +
    '<circle cx="39.7" cy="37.1" r="1" fill="var(--a-w)"/><path fill="var(--a-p2)" d="M28.6 43.4Q32 42 35.4 43.4Q35 46.4 32 47.6Q29 46.4 28.6 43.4Z"/>' +
    '<ellipse cx="31" cy="43.8" rx="1.4" ry="0.7" fill="var(--a-w)" opacity="0.8"/>' +
    '<path fill="none" stroke="var(--a-k2)" stroke-width="1.6" d="M32 47.6V49.4M32 49.4Q29.6 52 27.4 50M32 49.4Q34.4 52 36.6 50"/>' +
    '<path fill="var(--a-w3)" d="M29.4 50.6H34.6V55Q34.6 56.4 33.2 56.4H30.8Q29.4 56.4 29.4 55Z"/>' +
    '<path fill="var(--a-w)" d="M30 51H34V54.6Q34 55.6 33 55.6H31Q30 55.6 30 54.6Z"/>' +
    '<path fill="none" stroke="var(--a-w3)" stroke-width="1" d="M32 51V55.4"/>' +
    '<ellipse cx="17" cy="45.6" rx="3.4" ry="2.2" fill="var(--a-p)" opacity="0.6"/>' +
    '<ellipse cx="47" cy="45.6" rx="3.4" ry="2.2" fill="var(--a-p)" opacity="0.6"/>',
  sunflower:
    '<path fill="none" stroke="var(--a-g2)" stroke-width="5" d="M32 40Q33.6 50 32 62.4"/>' +
    '<path fill="none" stroke="var(--a-g)" stroke-width="2.8" d="M31.2 40Q32.6 50 31.2 61.6"/>' +
    '<path fill="var(--a-g2)" d="M32 52Q24 45 13 47Q17 58 32 55Z"/><path fill="var(--a-g)" d="M31.6 51.6Q24 46 14.4 47.6Q18.6 55.4 31.6 54Z"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="1.4" d="M30 52.6Q23 50 17.6 49.6"/><path fill="var(--a-g2)" d="M33 48Q40 40 52 41Q48 52 33 51Z"/>' +
    '<path fill="var(--a-g)" d="M33.4 47.6Q40.6 41 50.6 41.6Q47 49.8 33.4 50Z"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="1.4" d="M35 48.6Q42 45 47.6 44"/>' +
    '<path fill="var(--a-y2)" d="M29.9 16.1Q28.2 8.3 31.8 2.4Q35.4 8.3 33.7 16.1ZM34 16.2Q36.5 8.6 42.6 5.3Q42.7 12.2 37.4 18.1ZM37.6 18.3Q43.5 13 50.4 13.2Q47.1 19.2 39.5 21.7ZM39.6 22Q47.4 20.3 53.3 23.9Q47.4 27.5 39.6 25.8ZM39.5 26.1Q47.1 28.6 50.4 34.7Q43.5 34.8 37.6 29.5ZM37.4 29.7Q42.7 35.6 42.6 42.5Q36.5 39.2 34 31.6ZM33.7 31.7Q35.4 39.5 31.8 45.4Q28.2 39.5 29.9 31.7ZM29.6 31.6Q27.1 39.2 21.1 42.5Q20.9 35.6 26.2 29.7ZM26 29.5Q20.1 34.8 13.2 34.7Q16.5 28.6 24.1 26.1ZM24 25.8Q16.2 27.5 10.3 23.9Q16.2 20.3 24 22ZM24.1 21.7Q16.5 19.2 13.2 13.1Q20.1 13 26 18.3ZM26.2 18.1Q20.9 12.2 21 5.3Q27.1 8.6 29.6 16.2Z"/>' +
    '<path fill="var(--a-y)" d="M29.1 15.2Q27.4 7.4 31 1.5Q34.6 7.4 32.9 15.2ZM33.2 15.3Q35.7 7.7 41.8 4.4Q41.9 11.3 36.6 17.2ZM36.8 17.4Q42.7 12.1 49.6 12.3Q46.3 18.3 38.7 20.8ZM38.8 21.1Q46.6 19.4 52.5 23Q46.6 26.6 38.8 24.9ZM38.7 25.2Q46.3 27.7 49.6 33.8Q42.7 33.9 36.8 28.6ZM36.6 28.8Q41.9 34.7 41.8 41.6Q35.7 38.3 33.2 30.7ZM32.9 30.8Q34.6 38.6 31 44.5Q27.4 38.6 29.1 30.8ZM28.8 30.7Q26.3 38.3 20.3 41.6Q20.1 34.7 25.4 28.8ZM25.2 28.6Q19.3 33.9 12.4 33.8Q15.7 27.7 23.3 25.2ZM23.2 24.9Q15.4 26.6 9.5 23Q15.4 19.4 23.2 21.1ZM23.3 20.8Q15.7 18.3 12.4 12.2Q19.3 12.1 25.2 17.4ZM25.4 17.2Q20.1 11.3 20.2 4.4Q26.3 7.7 28.8 15.3Z"/>' +
    '<path fill="var(--a-y1)" opacity="0.9" d="M22.3 28Q19.9 30.8 16.3 31.5Q18.7 28.7 22.3 28ZM21 23Q17.5 24.2 14 23Q17.5 21.8 21 23ZM22.3 18Q18.7 17.3 16.3 14.5Q19.9 15.2 22.3 18Z"/>' +
    '<circle cx="31.6" cy="23.6" r="9.8" fill="var(--a-n3)"/><circle cx="31" cy="23" r="9" fill="var(--a-n2)"/>' +
    '<circle cx="30.2" cy="22.2" r="7.6" fill="var(--a-n)"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="1.8" d="M28 20h0.1M32 19h0.1M35.6 21h0.1M27 24.4h0.1M31 23.6h0.1M35 25.4h0.1M29.6 28h0.1M33.4 29h0.1"/>' +
    '<ellipse cx="27.4" cy="19" rx="3" ry="1.6" fill="var(--a-n1)" transform="rotate(-40 27.4 19)"/>',
  giraffe:
    '<path fill="var(--a-t2)" d="M22 62Q25 44 25 26L39 22Q40 44 46 62Z"/><path fill="var(--a-t)" d="M22.6 62Q25.4 44 25.4 26.4L37.6 23Q38.6 44 44 62Z"/>' +
    '<path fill="var(--a-n2)" d="M37.6 19Q40.4 18.4 41.2 21Q41.6 42 47.6 60Q46.6 62 45 61Q39.6 44 38.6 24Z"/>' +
    '<path fill="var(--a-n)" d="M38 19.4Q40 19.2 40.4 21.4Q40.8 42 46.4 59.6L45 60Q39.4 44 38.4 24Z"/>' +
    '<path fill="var(--a-n)" d="M27 30Q30 28 33 30Q34 34 30.6 35.6Q27 35 27 30ZM30 39Q34 37.6 36 40Q36.6 44.6 32.6 45.4Q29 44.6 30 39ZM25.6 42Q27.4 41.4 28 44Q27.8 48 25 48.6Q24.4 45 25.6 42ZM28.6 51Q32.4 49.6 35 52Q35.6 56.6 31.6 57.4Q27.6 56 28.6 51ZM36 47.6Q38.6 47.6 39.6 51Q39 53.6 37.4 53Q35.6 51 36 47.6ZM34.4 24.6Q36.4 25 36.6 27.6Q35.6 29 34 28Q33 26 34.4 24.6Z"/>' +
    '<path fill="var(--a-t2)" d="M22.6 9.6L23.6 3.6H26L26.4 9Z"/><path fill="var(--a-t2)" d="M30 9L31.6 3.4H34L33.6 9.6Z"/>' +
    '<circle cx="24.8" cy="3.6" r="2.6" fill="var(--a-n2)"/><circle cx="24.6" cy="3.4" r="2.2" fill="var(--a-n)"/>' +
    '<circle cx="32.8" cy="3.4" r="2.6" fill="var(--a-n2)"/><circle cx="32.6" cy="3.2" r="2.2" fill="var(--a-n)"/>' +
    '<path fill="var(--a-t2)" d="M36.6 12Q44 8 48 10.4Q45 16.4 37.6 16.6Z"/><path fill="var(--a-t)" d="M36.6 12Q43 8.8 46.6 10.6Q44 15 37.6 15.6Z"/>' +
    '<path fill="var(--a-p)" opacity="0.8" d="M38.6 13Q43 11 45 11.4Q43 14 39 14.6Z"/>' +
    '<path fill="var(--a-t2)" d="M8 21Q7 14 14 11Q22 8 32 9Q39 10.4 39 17Q39 24 31 26Q22 28.6 14 28Q8 27 8 21Z"/>' +
    '<path fill="var(--a-t)" d="M8.3 20.3Q7.4 13.8 13.9 11Q21.3 8.2 30.6 9.1Q37.1 10.4 37.1 16.6Q37.1 23.1 29.7 25Q21.3 27.4 13.9 26.8Q8.3 25.9 8.3 20.3Z"/>' +
    '<path fill="var(--a-t1)" d="M7.6 21Q7.4 15.4 12.6 13.4Q16 14 16.6 19Q17 25.4 12 27.2Q7.6 26 7.6 21Z"/>' +
    '<ellipse cx="20" cy="13.4" rx="4.6" ry="1.8" fill="var(--a-t1)" opacity="0.9" transform="rotate(-10 20 13.4)"/>' +
    '<circle cx="28.6" cy="13" r="1.6" fill="var(--a-n)" opacity="0.8"/><circle cx="33.6" cy="17" r="1.4" fill="var(--a-n)" opacity="0.8"/>' +
    '<ellipse cx="10.6" cy="19" rx="1.1" ry="1.6" fill="var(--a-n3)" transform="rotate(-20 10.6 19)"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="1.4" d="M10 24.4Q13 26 16 24.6"/>' +
    '<ellipse cx="24.4" cy="16.4" rx="2.2" ry="2.6" fill="var(--a-k)"/><circle cx="23.6" cy="15.4" r="0.9" fill="var(--a-w)"/>' +
    '<ellipse cx="21" cy="22" rx="2.6" ry="1.6" fill="var(--a-p)" opacity="0.55"/>',
  road:
    '<path fill="var(--a-g2)" d="M2 38Q2 20 32 18Q62 20 62 38V52Q62 60 54 60H10Q2 60 2 52Z"/>' +
    '<path fill="var(--a-g)" d="M2 37Q2.6 20.6 31 18.6Q60 20.6 60 36.6V50Q60 57.4 52.6 57.4H10Q2 57.4 2 50Z"/>' +
    '<path fill="var(--a-g1)" opacity="0.9" d="M5 32Q8 23 24 21Q12 25 8 33Z"/>' +
    '<path fill="var(--a-e3)" d="M10 60Q16 50 30 44Q42 39 36 31Q32 26 30 19H34Q37 25 43 30Q50 38 38 47Q30 53 31 60Z"/>' +
    '<path fill="var(--a-e2)" opacity="0.9" d="M10 60Q16 50 30 44Q42 39 36 31Q32 26 30 19H31.6Q34.6 26 40.4 31Q46.6 38.6 35.6 45.6Q24.6 52.6 20.6 60Z"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="1.6" d="M10.6 59.6Q16.4 50.2 30 44.2Q41.6 39 35.8 31.2Q32 26 30 19.2M31 59.6Q30 53 38 47Q50 38 43 30Q37 25 34 19.2"/>' +
    '<path fill="none" stroke="var(--a-y)" stroke-width="2.2" d="M22 59L24.6 55.6M29.6 50.6L33 48.2M38.6 43.6L40.4 40.6M40 34.4L38.6 31.6M35.6 27.6L34.4 25.4M32.6 22.4L32.2 21"/>' +
    '<path fill="var(--a-n2)" d="M49 38H51.6V46H49Z"/><circle cx="50.4" cy="32" r="7" fill="var(--a-g3)"/>' +
    '<circle cx="49.9" cy="31.5" r="6.2" fill="var(--a-g2)"/>' +
    '<ellipse cx="47.5" cy="28.9" rx="2.2" ry="1.2" fill="var(--a-g)" transform="rotate(-40 47.5 28.9)"/>' +
    '<circle cx="12" cy="39" r="4.6" fill="var(--a-g3)"/><circle cx="11.7" cy="38.7" r="4" fill="var(--a-g2)"/>' +
    '<ellipse cx="10.1" cy="36.9" rx="1.5" ry="0.8" fill="var(--a-g)" transform="rotate(-40 10.1 36.9)"/>' +
    '<circle cx="17" cy="40" r="3.6" fill="var(--a-g3)"/><circle cx="16.7" cy="39.7" r="3.2" fill="var(--a-g2)"/>',
  tub:
    '<ellipse cx="32" cy="59.4" rx="26" ry="2.4" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-y3)" d="M13 48L11 56Q11 58 13 58H16Q17.6 58 17 56L17 48ZM47 48V56Q46.6 58 48 58H51Q53 58 53 56L51 48Z"/>' +
    '<path fill="var(--a-y2)" d="M13 48L11.4 55.6Q11.4 57 13 57H15Q16 57 15.8 55.6L16 48ZM47.4 48V55.6Q47.2 57 48.6 57H50.6Q51.8 57 51.6 55.6L50 48Z"/>' +
    '<path fill="var(--a-e3)" d="M8 26V13Q8 9 12 9H17Q19 9 19 11V14H16.6V12Q16.6 11.4 16 11.4H12.4Q10.6 11.4 10.6 13V26Z"/>' +
    '<path fill="var(--a-e1)" d="M8 26V13Q8 9.6 11.6 9.6H12.6Q9.6 10 9.6 13V26Z"/><circle cx="16" cy="24" r="5" fill="var(--a-w3)"/>' +
    '<circle cx="15.6" cy="23.6" r="4.3" fill="var(--a-w)"/>' +
    '<ellipse cx="13.9" cy="21.8" rx="1.6" ry="0.9" fill="var(--a-c1)" transform="rotate(-40 13.9 21.8)"/>' +
    '<circle cx="25" cy="21" r="6.4" fill="var(--a-w3)"/><circle cx="24.5" cy="20.5" r="5.5" fill="var(--a-w)"/>' +
    '<ellipse cx="22.3" cy="18.1" rx="2" ry="1.1" fill="var(--a-c1)" transform="rotate(-40 22.3 18.1)"/>' +
    '<circle cx="36" cy="22.4" r="5.6" fill="var(--a-w3)"/><circle cx="35.5" cy="21.9" r="4.8" fill="var(--a-w)"/>' +
    '<ellipse cx="33.6" cy="19.9" rx="1.8" ry="1" fill="var(--a-c1)" transform="rotate(-40 33.6 19.9)"/>' +
    '<circle cx="45.6" cy="24.4" r="4.6" fill="var(--a-w3)"/><circle cx="45.2" cy="24" r="4" fill="var(--a-w)"/>' +
    '<ellipse cx="43.7" cy="22.3" rx="1.5" ry="0.8" fill="var(--a-c1)" transform="rotate(-40 43.7 22.3)"/>' +
    '<circle cx="52.4" cy="15" r="2.6" fill="var(--a-w3)"/><circle cx="52.1" cy="14.7" r="2.1" fill="var(--a-w)"/>' +
    '<path fill="var(--a-w3)" d="M3.4 27H60.6Q61.6 47 47.4 52H16.6Q2.4 47 3.4 27Z"/>' +
    '<path fill="var(--a-w2)" d="M5.4 28H58.6Q59.4 45 46.6 49.6H17.4Q4.6 45 5.4 28Z"/>' +
    '<path fill="var(--a-w)" d="M5.4 28H55Q55.6 43 44.4 47.4H17.4Q5 43.4 5.4 28Z"/><path fill="var(--a-c)" d="M5.4 28H58.6V32.6Q32 34.6 5.6 32.6Z"/>' +
    '<path fill="var(--a-w3)" d="M2 25.6Q2 23.4 4.2 23.4H59.8Q62 23.4 62 25.6V27.6Q62 29.6 59.8 29.6H4.2Q2 29.6 2 27.6Z"/>' +
    '<path fill="var(--a-w)" d="M2.6 25.6Q2.6 24 4.2 24H58.6Q60 24 60 25.4V26.4Q60 27.6 58.6 27.6H4.2Q2.6 27.6 2.6 26.4Z"/>' +
    '<ellipse cx="14" cy="37" rx="3.4" ry="1.4" fill="var(--a-w2)" opacity="0.5" transform="rotate(30 14 37)"/>',
  lion:
    '<path fill="var(--a-o2)" d="M32 6Q39 0.3 42.8 8.5Q51.6 6.4 51.5 15.4Q60.4 17.3 56.4 25.4Q63.5 31 56.4 36.6Q60.4 44.7 51.5 46.6Q51.6 55.6 42.8 53.5Q39 61.7 32 56Q25 61.7 21.2 53.5Q12.4 55.6 12.5 46.6Q3.6 44.7 7.6 36.6Q0.5 31 7.6 25.4Q3.6 17.3 12.5 15.4Q12.4 6.4 21.2 8.5Q25 0.3 32 6Z"/>' +
    '<path fill="var(--a-o)" d="M31.7 9.1Q37.7 4.2 41 11.2Q48.6 9.4 48.5 17.2Q56.1 18.8 52.7 25.8Q58.8 30.6 52.7 35.4Q56.1 42.4 48.5 44Q48.6 51.7 41 49.9Q37.7 57 31.7 52.1Q25.7 57 22.4 49.9Q14.9 51.7 15 44Q7.3 42.4 10.7 35.4Q4.6 30.6 10.7 25.8Q7.3 18.8 15 17.2Q14.9 9.4 22.4 11.2Q25.7 4.2 31.7 9.1Z"/>' +
    '<ellipse cx="18" cy="15" rx="6" ry="3" fill="var(--a-o1)" opacity="0.9" transform="rotate(-40 18 15)"/>' +
    '<circle cx="17.4" cy="15.4" r="5.4" fill="var(--a-y2)"/><circle cx="16.9" cy="14.9" r="4.6" fill="var(--a-y)"/>' +
    '<circle cx="17.4" cy="15.6" r="2.6" fill="var(--a-y3)" opacity="0.7"/><circle cx="46.6" cy="15.4" r="5.4" fill="var(--a-y2)"/>' +
    '<circle cx="46.1" cy="14.9" r="4.6" fill="var(--a-y)"/><circle cx="46.6" cy="15.6" r="2.6" fill="var(--a-y3)" opacity="0.7"/>' +
    '<ellipse cx="32.4" cy="33.6" rx="17.4" ry="16.4" fill="var(--a-y2)"/><ellipse cx="31.4" cy="32.6" rx="16" ry="15" fill="var(--a-y)"/>' +
    '<ellipse cx="25" cy="23.6" rx="4.6" ry="2.2" fill="var(--a-y1)" transform="rotate(-30 25 23.6)"/>' +
    '<ellipse cx="27.4" cy="41" rx="6" ry="4.8" fill="var(--a-y1)"/><ellipse cx="36.6" cy="41" rx="6" ry="4.8" fill="var(--a-y1)"/>' +
    '<ellipse cx="24.6" cy="31" rx="2.4" ry="3" fill="var(--a-k)"/><circle cx="23.8" cy="29.8" r="1" fill="var(--a-w)"/>' +
    '<ellipse cx="39.4" cy="31" rx="2.4" ry="3" fill="var(--a-k)"/><circle cx="38.6" cy="29.8" r="1" fill="var(--a-w)"/>' +
    '<path fill="var(--a-n3)" d="M27.6 35.6Q32 33.6 36.4 35.6Q36 39 32 40.4Q28 39 27.6 35.6Z"/>' +
    '<ellipse cx="30.4" cy="35.8" rx="1.6" ry="0.8" fill="var(--a-w)" opacity="0.7" transform="rotate(-10 30.4 35.8)"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="1.8" d="M32 40.4V42.4M32 42.4Q29.4 45.6 26.6 43.4M32 42.4Q34.6 45.6 37.4 43.4"/>' +
    '<path fill="none" stroke="var(--a-y3)" stroke-width="1.7" d="M24.4 41h0.1M22.6 43.4h0.1M39.6 41h0.1M41.4 43.4h0.1"/>' +
    '<ellipse cx="19" cy="38" rx="3" ry="2" fill="var(--a-p)" opacity="0.55"/><ellipse cx="45" cy="38" rx="3" ry="2" fill="var(--a-p)" opacity="0.55"/>',
  backpack:
    '<path fill="none" stroke="var(--a-r3)" stroke-width="3.4" d="M24.6 10Q24.6 3 32 3Q39.4 3 39.4 10"/>' +
    '<path fill="var(--a-r3)" d="M7 34Q7 30 11 30H15V56H11Q7 56 7 52Z"/>' +
    '<path fill="var(--a-r2)" d="M7.1 33.9Q7.1 30.3 10.7 30.3H14.3V53.7H10.7Q7.1 53.7 7.1 50.1Z"/>' +
    '<path fill="var(--a-r3)" d="M49 30H53Q57 30 57 34V52Q57 56 53 56H49Z"/>' +
    '<path fill="var(--a-r2)" d="M49.1 30.3H52.7Q56.3 30.3 56.3 33.9V50.1Q56.3 53.7 52.7 53.7H49.1Z"/>' +
    '<path fill="var(--a-r2)" d="M12 20Q12 8 24 8H40Q52 8 52 20V54Q52 60 46 60H18Q12 60 12 54Z"/>' +
    '<path fill="var(--a-r)" d="M12.2 19.4Q12.2 8.1 23.5 8.1H38.6Q49.8 8.1 49.8 19.4V51.4Q49.8 57 44.2 57H17.9Q12.2 57 12.2 51.4Z"/>' +
    '<path fill="var(--a-r2)" d="M12.4 20Q12.4 8.4 24 8.4H40Q51.6 8.4 51.6 20V24Q32 31 12.4 24Z"/>' +
    '<path fill="var(--a-r)" d="M12.4 19.4Q12.4 8.4 24 8.4H39Q49.6 8.6 50 19.4V22Q32 28.6 12.4 22.4Z"/>' +
    '<ellipse cx="20" cy="13.4" rx="4" ry="2" fill="var(--a-r1)" transform="rotate(-25 20 13.4)"/><path fill="var(--a-r3)" d="M20.6 25.6H25V36H20.6Z"/>' +
    '<path fill="var(--a-r3)" d="M39 25.6H43.4V36H39Z"/><path fill="var(--a-r3)" d="M17 36Q17 33 20 33H44Q47 33 47 36V52Q47 55 44 55H20Q17 55 17 52Z"/>' +
    '<path fill="var(--a-r2)" d="M17.2 36Q17.2 33.2 20 33.2H42.6Q45.4 33.2 45.4 36V51Q45.4 53.8 42.6 53.8H20Q17.2 53.8 17.2 51Z"/>' +
    '<path fill="none" stroke="var(--a-y2)" stroke-width="1.8" d="M20 38.4H44"/><circle cx="40" cy="41.6" r="1.8" fill="var(--a-y2)"/>' +
    '<circle cx="39.8" cy="41.4" r="1.4" fill="var(--a-y)"/><path fill="var(--a-y2)" d="M19.6 35.6H25.4V39H19.6Z"/>' +
    '<path fill="var(--a-y)" d="M19.6 35.6H24.4V38H19.6Z"/><path fill="var(--a-y2)" d="M38.6 35.6H44.4V39H38.6Z"/>' +
    '<path fill="var(--a-y)" d="M38.6 35.6H43.4V38H38.6Z"/><path fill="none" stroke="var(--a-r1)" stroke-width="1.6" opacity="0.6" d="M15.4 26V50"/>',
  dish:
    '<circle cx="33" cy="33" r="23.6" fill="var(--a-b2)"/><circle cx="32.6" cy="32.6" r="22.6" fill="var(--a-b)"/>' +
    '<circle cx="32" cy="32" r="21.6" fill="var(--a-b1)"/><circle cx="32.8" cy="32.8" r="16.4" fill="var(--a-w3)"/>' +
    '<circle cx="32.4" cy="32.4" r="15.6" fill="var(--a-w2)"/><circle cx="31.6" cy="31.6" r="14.8" fill="var(--a-w)"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="1.6" opacity="0.9" d="M14.6 24Q19 15 28 12"/>' +
    '<ellipse cx="24.6" cy="23" rx="6" ry="2.4" fill="var(--a-w2)" opacity="0.7" transform="rotate(-40 24.6 23)"/>' +
    '<path fill="var(--a-e3)" d="M3.6 6V18Q3.6 23 6 24.6L5.4 57Q5.4 59.6 7.2 59.6Q9 59.6 9 57L8.4 24.6Q10.8 23 10.8 18V6H9.6V17H8V6H6.6V17H5V6Z"/>' +
    '<path fill="var(--a-e1)" d="M3.6 6V18Q3.6 22 5.4 24H6.6L6 57Q6 58.6 7 59Q5.4 58.6 5.4 57L6 24.6Q3.6 23 3.6 18Z"/>' +
    '<path fill="var(--a-e3)" d="M57 5Q62 10 61.4 28Q61.2 31 59 31L58.8 57Q58.8 59.6 57 59.6Q55.2 59.6 55.2 57V8Q55.2 4.4 57 5Z"/>' +
    '<path fill="var(--a-e1)" d="M56.6 6Q58.4 10 58.4 28V57Q58.4 59 57 59.4Q56 58.8 56 57V8Q56 6 56.6 6Z"/>',
  school:
    '<ellipse cx="32" cy="60" rx="29" ry="2.4" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-r2)" d="M5 30H59V59H5Z"/>' +
    '<path fill="var(--a-r)" d="M5 30H56.9V57.8H5Z"/><path fill="var(--a-e3)" d="M3 27.4H61V31.6H3Z"/><path fill="var(--a-e2)" d="M3 27.4H61V29.4H3Z"/>' +
    '<path fill="var(--a-r2)" d="M21 22H43V59H21Z"/><path fill="var(--a-r)" d="M21 22H42.2V57.5H21Z"/>' +
    '<path fill="var(--a-e3)" d="M17.6 24.4L32 9L46.4 24.4Z"/><path fill="var(--a-w)" d="M22 22.6L32 12L42 22.6Z"/>' +
    '<path fill="var(--a-w2)" d="M32 12L42 22.6H36Z"/>' +
    '<path fill="var(--a-w3)" d="M8.6 35H15V42H8.6ZM15.4 35H21.8V42H15.4ZM42.6 35H49V42H42.6ZM49.4 35H55.8V42H49.4ZM8.6 46H15V53H8.6ZM49.4 46H55.8V53H49.4ZM23.6 26H28.6V33H23.6ZM35.4 26H40.4V33H35.4Z"/>' +
    '<path fill="var(--a-c1)" d="M9.6 36H14V41H9.6ZM16.4 36H20.8V41H16.4ZM43.6 36H48V41H43.6ZM50.4 36H54.8V41H50.4ZM9.6 47H14V52H9.6ZM50.4 47H54.8V52H50.4ZM24.4 26.8H27.8V32.2H24.4ZM36.2 26.8H39.6V32.2H36.2Z"/>' +
    '<circle cx="32.3" cy="18.4" r="4.2" fill="var(--a-w3)"/><circle cx="32" cy="18.1" r="3.6" fill="var(--a-w)"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="1.2" d="M32 15.8V18.2L33.8 19.2"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="1.4" d="M32 9.4V1.4"/><path fill="var(--a-y2)" d="M32.4 1.4H40L38 4.2L40 7H32.4Z"/>' +
    '<path fill="var(--a-y)" d="M32.4 1.4H39L37.4 4H32.4Z"/><path fill="var(--a-n2)" d="M26 59V44Q26 39 32 39Q38 39 38 44V59Z"/>' +
    '<path fill="var(--a-n)" d="M26 59V44Q26 39.6 31 39.4Q36 39.6 36 44V59Z"/><path fill="none" stroke="var(--a-n3)" stroke-width="1.2" d="M32 40V59"/>' +
    '<circle cx="30.6" cy="51" r="0.9" fill="var(--a-y)"/><circle cx="33.4" cy="51" r="0.9" fill="var(--a-y)"/>' +
    '<path fill="var(--a-e1)" d="M23 58H41V61H23Z"/><path fill="var(--a-e)" d="M23 60H41V61.6H23Z"/>' +
    '<path fill="var(--a-r1)" opacity="0.6" d="M5.4 30.6H7.4V58.4H5.4Z"/>',
  snowman:
    '<ellipse cx="32" cy="61" rx="18" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="none" stroke="var(--a-n2)" stroke-width="2" d="M18 40L6 32M9.6 34.4L8 30M46 40L58 31M54.6 33.4L56.6 29"/>' +
    '<circle cx="32" cy="45" r="16" fill="var(--a-w3)"/><circle cx="32.6" cy="45.6" r="14.8" fill="var(--a-w2)"/>' +
    '<circle cx="31" cy="44" r="14" fill="var(--a-w)"/><circle cx="32" cy="22.4" r="11.4" fill="var(--a-w3)"/>' +
    '<circle cx="32.4" cy="22.8" r="10.4" fill="var(--a-w2)"/><circle cx="31.4" cy="21.8" r="9.8" fill="var(--a-w)"/>' +
    '<path fill="var(--a-r2)" d="M20.4 30Q32 36.6 43.6 30L44 34.6Q32 41 20 34.6Z"/>' +
    '<path fill="var(--a-r)" d="M20.4 30Q32 36 43.4 30L43.4 33Q32 38.6 20.6 33Z"/><path fill="var(--a-r2)" d="M36 35L41.6 34.4L44 47Q41 48.4 38.6 47Z"/>' +
    '<path fill="var(--a-r)" d="M36.4 35L40.6 34.6L42.6 46.4Q40.6 47.2 38.8 46.4Z"/>' +
    '<path fill="none" stroke="var(--a-r1)" stroke-width="1.4" opacity="0.8" d="M23 32.4Q32 36.4 41 32.4"/>' +
    '<path fill="var(--a-k)" d="M19.4 14.4Q32 10.6 44.6 14.4V16.6Q32 13 19.4 16.6Z"/>' +
    '<path fill="var(--a-k)" d="M23.6 13V3.4Q32 1.6 40.4 3.4V13Q32 11.4 23.6 13Z"/>' +
    '<path fill="var(--a-k2)" d="M23.6 3.4Q32 1.6 40.4 3.4V5.6Q32 4 23.6 5.6Z"/><path fill="var(--a-r)" d="M23.6 10Q32 8.4 40.4 10V12.6Q32 11 23.6 12.6Z"/>' +
    '<path fill="var(--a-k2)" opacity="0.8" d="M25.6 5.4H28V11.4H25.6Z"/><circle cx="27.6" cy="20" r="1.7" fill="var(--a-k)"/>' +
    '<circle cx="36.4" cy="20" r="1.7" fill="var(--a-k)"/><circle cx="27" cy="19.4" r="0.6" fill="var(--a-w)"/>' +
    '<circle cx="35.8" cy="19.4" r="0.6" fill="var(--a-w)"/><path fill="var(--a-o2)" d="M31.4 22.6L41.4 25.6L31.6 26.4Z"/>' +
    '<path fill="var(--a-o)" d="M31.4 22.6L40.6 25.4L31.6 25.2Z"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="1.9" d="M26.6 27h0.1M29.4 28.4h0.1M32.4 28.8h0.1M35.4 28.2h0.1"/>' +
    '<circle cx="32" cy="41.4" r="1.8" fill="var(--a-k)"/><circle cx="32" cy="48" r="1.8" fill="var(--a-k)"/>' +
    '<circle cx="32" cy="54.6" r="1.8" fill="var(--a-k)"/>' +
    '<ellipse cx="23.4" cy="38.6" rx="3" ry="1.6" fill="var(--a-c1)" opacity="0.8" transform="rotate(-40 23.4 38.6)"/>',
  window:
    '<path fill="var(--a-w3)" d="M8 4H56V52H8Z"/><path fill="var(--a-w)" d="M8 4H54.6V50.6H8Z"/>' +
    '<path fill="var(--a-c)" d="M12 8H30V26H12ZM34 8H52V26H34ZM12 30H30V48H12ZM34 30H52V48H34Z"/>' +
    '<path fill="var(--a-c1)" d="M12 8H30V22Q20 20 12 26ZM34 8H52V15Q42 20 34 18ZM12 30H30V33Q22 38 12 36ZM34 30H52V40Q44 36 34 42Z"/>' +
    '<path fill="var(--a-w)" opacity="0.6" d="M15 23L27 11H30L15 26ZM37 23L49 11H52L37 26Z"/>' +
    '<path fill="var(--a-w)" opacity="0.5" d="M15 45L27 33H30L15 48Z"/>' +
    '<path fill="var(--a-c2)" opacity="0.6" d="M12 8H30V9.6H13.6V26H12ZM34 8H52V9.6H35.6V26H34ZM12 30H30V31.6H13.6V48H12ZM34 30H52V31.6H35.6V48H34Z"/>' +
    '<path fill="var(--a-p2)" d="M6 2Q14 2 18 6Q15 22 17 30Q12 34 6 32Z"/><path fill="var(--a-p)" d="M6 2Q13 2 16.6 6Q14 22 15.6 29.6Q11 32 6 30.6Z"/>' +
    '<path fill="none" stroke="var(--a-p2)" stroke-width="1.4" d="M9.6 6Q10 18 9.6 29M13 6Q12 18 13 29.4"/>' +
    '<path fill="var(--a-p2)" d="M58 2Q50 2 46 6Q49 22 47 30Q52 34 58 32Z"/>' +
    '<path fill="var(--a-p)" d="M58 2Q51.6 2 48 6Q50.4 20 48.6 28.4Q52.6 31 57 30Z"/>' +
    '<path fill="none" stroke="var(--a-p2)" stroke-width="1.4" d="M54.4 6Q54 18 54.4 29M51 6Q52 18 51 29.4"/><path fill="var(--a-y2)" d="M5 27H18V30H5Z"/>' +
    '<path fill="var(--a-y2)" d="M46 27H59V30H46Z"/><path fill="var(--a-n3)" d="M3 1H61V4H3Z"/>' +
    '<path fill="var(--a-n2)" d="M4 52H60V58Q60 60 58 60H6Q4 60 4 58Z"/><path fill="var(--a-n)" d="M4 52H60V55.4H4Z"/>' +
    '<path fill="var(--a-n1)" d="M4 52H60V53.2H4Z"/>',
  shell:
    '<ellipse cx="32" cy="59.4" rx="20" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-o2)" d="M6.6 38.6Q3.5 31.8 10.5 29.4Q10.2 21.9 17.7 22.3Q20.2 15.3 27 18.5Q32 13 37 18.5Q43.8 15.3 46.3 22.3Q53.8 21.9 53.5 29.4Q60.5 31.8 57.4 38.6L37 56H27Z"/>' +
    '<path fill="var(--a-o1)" d="M7.5 37.5Q4.6 31.1 11.2 28.8Q10.9 21.8 18 22.2Q20.3 15.6 26.7 18.6Q31.4 13.4 36.1 18.6Q42.5 15.6 44.8 22.2Q51.9 21.8 51.6 28.8Q58.2 31.1 55.3 37.5L36.1 53.8H26.7Z"/>' +
    '<path fill="none" stroke="var(--a-o2)" stroke-width="1.8" opacity="0.8" d="M27 40.6L11.3 29.9M28.7 39L18.2 23.1M30.8 38.1L27.2 19.5M33.2 38.1L36.8 19.5M35.3 39L45.8 23.1M37 40.6L52.7 29.9"/>' +
    '<path fill="var(--a-o)" d="M20 54L13 51Q13 47 17 47L27 50Z"/><path fill="var(--a-o)" d="M44 54L51 51Q51 47 47 47L37 50Z"/>' +
    '<path fill="var(--a-o2)" d="M25 49H39L37 57H27Z"/><path fill="var(--a-o)" d="M25.6 49H37.6L36 55.6H27.4Z"/>' +
    '<ellipse cx="21" cy="22" rx="4.6" ry="2.2" fill="var(--a-w)" opacity="0.8" transform="rotate(-50 21 22)"/>' +
    '<circle cx="15.4" cy="32" r="1.2" fill="var(--a-w)" opacity="0.8"/>',
  cap:
    '<ellipse cx="33" cy="58" rx="26" ry="2.4" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-b3)" d="M14 40Q5 42 2 49Q3 53 10 52Q22 50 36 45Z"/>' +
    '<path fill="var(--a-b2)" d="M14 40Q6 41.6 3 47.6Q4 50.6 10 50Q22 48.4 35 44Z"/>' +
    '<path fill="var(--a-b2)" d="M12 44Q10 26 20 17Q30 9 42 12Q56 16 58 32Q60 44 56 48Q36 52 12 44Z"/>' +
    '<path fill="var(--a-b)" d="M12.2 42.1Q10.4 25.2 19.8 16.7Q29.2 9.2 40.4 12Q53.6 15.8 55.5 30.8Q57.4 42.1 53.6 45.8Q34.8 49.6 12.2 42.1Z"/>' +
    '<path fill="none" stroke="var(--a-b2)" stroke-width="1.6" d="M35 11.6Q30 30 32.4 50M35 11.6Q46 26 49 49"/>' +
    '<path fill="var(--a-b1)" opacity="0.6" d="M15 40Q14 26 22 19Q28 14.6 33 14Q27 24 27.6 44Q20 43 15 40Z"/>' +
    '<path fill="var(--a-b3)" d="M12 44Q36 52 56 48L57 51Q36 55 12 47Z"/><ellipse cx="35" cy="11.4" rx="3.6" ry="2" fill="var(--a-b3)"/>' +
    '<ellipse cx="34.4" cy="10.8" rx="2.6" ry="1.3" fill="var(--a-b)"/>' +
    '<ellipse cx="46" cy="20" rx="4" ry="2" fill="var(--a-b1)" opacity="0.9" transform="rotate(30 46 20)"/>' +
    '<circle cx="51" cy="40" r="1.4" fill="var(--a-b3)"/><circle cx="41" cy="40" r="1.4" fill="var(--a-b3)"/>',
  shoes:
    '<ellipse cx="33" cy="57.6" rx="29" ry="2.4" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-v2)" d="M5 46V30Q5 23 12 22.4L22 21.6Q26.4 21.6 28.4 25.6L31.6 29.6Q40 31.6 48 33.6Q60.6 37 60.6 46Z"/>' +
    '<path fill="var(--a-v)" d="M5.2 44.8V29.6Q5.2 23 11.8 22.4L21.3 21.6Q25.5 21.6 27.4 25.4L30.4 29.2Q38.4 31.1 46 33Q58 36.3 58 44.8Z"/>' +
    '<path fill="var(--a-v3)" d="M7.6 24.6Q14 21.4 22.6 22.2Q24.6 25.4 20.6 27Q13.6 28.4 7.6 26.6Z"/>' +
    '<path fill="var(--a-w3)" d="M47.6 33.4Q60.6 37 60.6 46H45.4Q43.6 40 47.6 33.4Z"/>' +
    '<path fill="var(--a-w)" d="M48 34.4Q58.6 37.6 59.4 44.6H46.6Q45 39.6 48 34.4Z"/><path fill="var(--a-v3)" d="M4 26Q4 22 7 21.4H9.6V31H4Z"/>' +
    '<path fill="var(--a-v2)" d="M4.6 26Q4.6 22.6 7.2 22.2H9V30.4H4.6Z"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="2.8" d="M11 40.6Q24 43 38 36.4"/>' +
    '<path fill="none" stroke="var(--a-w3)" stroke-width="2.6" d="M27.6 27.4L33 24.4M31 30.6L36.6 27.6M35.4 32.4L40.4 29.6"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="1.8" d="M27.6 27L32.6 24.2M31 30.2L36 27.4M35.4 32L40 29.4"/>' +
    '<path fill="var(--a-w3)" d="M3 45H59Q62.6 45 62 49.4Q61.4 54 56 54H8Q3 54 3 50Z"/>' +
    '<path fill="var(--a-w)" d="M3 45H58.6Q61.4 45 61 48.6Q60.4 51.6 56 51.6H7.6Q3 51.6 3 48.6Z"/>' +
    '<path fill="none" stroke="var(--a-e1)" stroke-width="1.4" d="M6 51.6H58"/>' +
    '<ellipse cx="14" cy="28.6" rx="4" ry="1.6" fill="var(--a-v1)" opacity="0.9" transform="rotate(-10 14 28.6)"/>',
  eraser:
    '<ellipse cx="33" cy="54" rx="26" ry="3" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-p1)" d="M9.4 38.7Q9 32.4 14.5 30.1L51.6 15.1L48.3 22.9Z"/>' +
    '<path fill="var(--a-p)" d="M9.4 38.7L48.3 22.9L53.5 35.9L16.5 50.9Q12.7 52.4 11.2 48.7L9 43.1Q7.5 39.4 9.4 38.7Z"/>' +
    '<path fill="var(--a-p2)" d="M48.3 22.9L51.6 15.1L56.9 28.1L53.5 35.9Z"/>' +
    '<path fill="var(--a-p3)" opacity="0.5" d="M11.2 48.7Q12.7 52.4 16.5 50.9L27.6 46.4L27 44.9L15.9 49.4Q13.6 50.3 12.4 48.2Z"/>' +
    '<path fill="var(--a-b1)" d="M24.2 32.7L27.5 24.9L51.6 15.1L48.3 22.9Z"/><path fill="var(--a-b)" d="M24.2 32.7L48.3 22.9L53.5 35.9L29.4 45.7Z"/>' +
    '<path fill="var(--a-b2)" d="M48.3 22.9L51.6 15.1L56.9 28.1L53.5 35.9Z"/><path fill="var(--a-w)" d="M26.1 37.3L50.2 27.6L51.7 31.3L27.6 41Z"/>' +
    '<path fill="var(--a-w2)" d="M50.2 27.6L53.5 19.8L55 23.5L51.7 31.3Z"/>' +
    '<path fill="var(--a-b3)" opacity="0.6" d="M24.2 32.7L25.5 32.2L30.7 45.1L29.4 45.7Z"/>' +
    '<path fill="var(--a-p1)" opacity="0.9" d="M12 39.8L21.2 36L21.8 37.5L12.6 41.3Z"/>' +
    '<ellipse cx="10" cy="52" rx="2" ry="1.2" fill="var(--a-p2)" transform="rotate(-20 10 52)"/>' +
    '<ellipse cx="16.6" cy="55.4" rx="1.4" ry="1" fill="var(--a-p2)"/><ellipse cx="5.6" cy="49" rx="1.2" ry="0.9" fill="var(--a-p)"/>',
  scissors:
    '<path fill="var(--a-r2)" d="M3.7 37.2Q6.2 43.3 13.6 40.3Q21 37.3 18.6 31.2Q16.1 25.1 8.7 28.1Q1.3 31.1 3.7 37.2ZM7.2 35.7Q6 32.6 9.9 31Q13.8 29.5 15 32.6Q16.3 35.8 12.4 37.3Q8.5 38.9 7.2 35.7Z"/>' +
    '<path fill="var(--a-r)" d="M4 37.6Q6.3 43.3 13.1 40.5Q20.1 37.7 17.8 32Q15.5 26.3 8.5 29.1Q1.7 31.9 4 37.6ZM7.2 36.3Q6 33.3 9.7 31.9Q13.3 30.4 14.5 33.4Q15.6 36.2 12 37.7Q8.4 39.2 7.2 36.3Z"/>' +
    '<path fill="var(--a-r2)" d="M28 36L17.6 36.9L16.8 32.1L26.9 30.6Z"/><path fill="var(--a-e3)" d="M28.3 37.8L57.6 22.3Q58.9 20.3 56.5 19.7L24.4 28.2Z"/>' +
    '<path fill="var(--a-e)" d="M28 38.6L57.3 23.1Q58.7 21 56.3 20.5L24.1 28.9Z"/>' +
    '<path fill="var(--a-e1)" opacity="0.9" d="M29 35.8L55.2 23.1L55 22.5L28.2 33.7Z"/>' +
    '<path fill="var(--a-r2)" d="M20.5 57.2Q14.9 53.7 19.1 46.9Q23.4 40.1 29 43.6Q34.6 47.1 30.3 53.9Q26.1 60.7 20.5 57.2ZM22.5 53.9Q25.4 55.7 27.6 52.2Q29.8 48.6 27 46.8Q24.1 45 21.9 48.6Q19.6 52.1 22.5 53.9Z"/>' +
    '<path fill="var(--a-r)" d="M20.1 56.8Q15 53.6 18.9 47.3Q22.9 41 28 44.2Q33.3 47.5 29.3 53.8Q25.4 60.1 20.1 56.8ZM22 53.9Q24.7 55.5 26.8 52.2Q28.8 48.9 26.1 47.2Q23.5 45.6 21.4 48.9Q19.4 52.2 22 53.9Z"/>' +
    '<path fill="var(--a-r2)" d="M25.9 33.4L23.1 43.5L27.8 45.2L31 35.4Z"/><path fill="var(--a-e3)" d="M24.1 32.9L44.5 6.7Q46.7 5.8 46.9 8.2L32.9 38.4Z"/>' +
    '<path fill="var(--a-e)" d="M23.3 33L43.7 6.8Q46 5.9 46.1 8.3L32.2 38.5Z"/>' +
    '<path fill="var(--a-e1)" opacity="0.9" d="M26.3 32.5L43.3 8.9L43.8 9.3L28.1 33.6Z"/><circle cx="29.4" cy="33.4" r="3.4" fill="var(--a-e3)"/>' +
    '<circle cx="29" cy="33" r="2.8" fill="var(--a-e1)"/><circle cx="28.4" cy="32.4" r="1" fill="var(--a-w)"/>',
  soap:
    '<ellipse cx="32" cy="54" rx="27" ry="2.6" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-c2)" d="M6 34Q6 28 13 28H51Q58 28 58 34V44Q58 51 51 51H13Q6 51 6 44Z"/>' +
    '<path fill="var(--a-c)" d="M6 33.4Q6 28 12.6 28H50Q56.4 28 56.4 33.4V42.4Q56.4 48.4 50.4 48.4H12.6Q6 48.4 6 42.4Z"/>' +
    '<path fill="var(--a-c1)" d="M8 32.4Q8 25.6 15 25.6H49Q56 25.6 56 32.4Q56 37 50 37H14Q8 37 8 32.4Z"/>' +
    '<path fill="var(--a-c)" opacity="0.5" d="M14 29.6Q14 28 16 28H46Q50 28 50 31.6Q50 33.6 47 33.6H17Q14 33.6 14 31.6Z"/>' +
    '<ellipse cx="13" cy="41" rx="2.4" ry="4" fill="var(--a-c1)" opacity="0.6"/><circle cx="20" cy="18" r="7" fill="var(--a-w3)"/>' +
    '<circle cx="19.5" cy="17.5" r="6.2" fill="var(--a-w)"/>' +
    '<ellipse cx="17.1" cy="14.9" rx="2.2" ry="1.2" fill="var(--a-c1)" transform="rotate(-40 17.1 14.9)"/>' +
    '<circle cx="33.6" cy="14.6" r="8.6" fill="var(--a-w3)"/><circle cx="33" cy="14" r="7.6" fill="var(--a-w)"/>' +
    '<ellipse cx="30" cy="10.7" rx="2.8" ry="1.5" fill="var(--a-c1)" transform="rotate(-40 30 10.7)"/>' +
    '<circle cx="46" cy="19.4" r="5.6" fill="var(--a-w3)"/><circle cx="45.6" cy="19" r="4.9" fill="var(--a-w)"/>' +
    '<ellipse cx="43.6" cy="16.9" rx="1.8" ry="1" fill="var(--a-c1)" transform="rotate(-40 43.6 16.9)"/><circle cx="50" cy="8" r="3.4" fill="var(--a-w3)"/>' +
    '<circle cx="49.7" cy="7.7" r="2.9" fill="var(--a-w)"/><circle cx="13" cy="6.6" r="2.6" fill="var(--a-w3)"/>' +
    '<circle cx="12.8" cy="6.4" r="2.2" fill="var(--a-w)"/><circle cx="54.6" cy="26.4" r="2.2" fill="var(--a-w3)"/>' +
    '<circle cx="54.3" cy="26.1" r="1.8" fill="var(--a-w)"/>',
  sofa:
    '<ellipse cx="32" cy="57.4" rx="29" ry="2.4" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-n3)" d="M9 50H13.4L12.6 56.6H9.6Z"/>' +
    '<path fill="var(--a-n3)" d="M50.6 50H55L54.4 56.6H51.4Z"/><path fill="var(--a-o2)" d="M9 34V20Q9 13 16 13H48Q55 13 55 20V34Z"/>' +
    '<path fill="var(--a-o)" d="M9.2 33V19.7Q9.2 13.1 15.8 13.1H46.2Q52.9 13.1 52.9 19.7V33Z"/>' +
    '<path fill="none" stroke="var(--a-o2)" stroke-width="1.6" d="M32 15V33"/><ellipse cx="18" cy="17.4" rx="5" ry="1.8" fill="var(--a-o1)" opacity="0.9"/>' +
    '<path fill="var(--a-o2)" d="M11 32Q11 29 14 29H50Q53 29 53 32V41H11Z"/>' +
    '<path fill="var(--a-o1)" d="M12 31.6Q12 29.4 14.4 29.4H31V36H12ZM33 29.4H49.6Q52 29.4 52 31.6V36H33Z"/>' +
    '<path fill="var(--a-o3)" d="M8 40H56V50Q56 52 54 52H10Q8 52 8 50Z"/><path fill="var(--a-o2)" d="M8 40H56V47H8Z"/>' +
    '<path fill="var(--a-o2)" d="M2 32Q2 26 7.6 26Q13.4 26 13.4 32V50Q13.4 52 11.4 52H4Q2 52 2 50Z"/>' +
    '<path fill="var(--a-o)" d="M2.1 31.8Q2.1 26.2 7.3 26.2Q12.6 26.2 12.6 31.8V48.3Q12.6 50.2 10.8 50.2H3.9Q2.1 50.2 2.1 48.3Z"/>' +
    '<path fill="var(--a-o2)" d="M50.6 32Q50.6 26 56.4 26Q62 26 62 32V50Q62 52 60 52H52.6Q50.6 52 50.6 50Z"/>' +
    '<path fill="var(--a-o)" d="M50.7 31.8Q50.7 26.2 56 26.2Q61.2 26.2 61.2 31.8V48.3Q61.2 50.2 59.4 50.2H52.5Q50.7 50.2 50.7 48.3Z"/>' +
    '<ellipse cx="6" cy="29.4" rx="2.4" ry="1.4" fill="var(--a-o1)" transform="rotate(-20 6 29.4)"/>' +
    '<ellipse cx="54.6" cy="29.4" rx="2.4" ry="1.4" fill="var(--a-o1)" transform="rotate(-20 54.6 29.4)"/>' +
    '<path fill="var(--a-y2)" d="M38 22Q38 18 42 18.6L49 19.6Q52 20 51 24L50 29.6Q49.4 32 46.6 31.4L40 30Q37.4 29.4 37.6 26.6Z"/>' +
    '<path fill="var(--a-y)" d="M38.1 21.8Q38.1 18.1 41.8 18.7L48.2 19.6Q51 20 50.1 23.7L49.1 28.8Q48.6 31 46 30.5L39.9 29.2Q37.5 28.6 37.7 26Z"/>',
  paper:
    '<ellipse cx="33" cy="60" rx="22" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-w3)" d="M9.4 6.4L44.2 3.4L54.6 12.8L57.6 56.6L13.6 59.6Z"/>' +
    '<path fill="var(--a-w)" d="M11.4 8.4L43.4 5.6L52.2 13.6L55.4 54.6L15.2 57.4Z"/>' +
    '<path fill="var(--a-w2)" opacity="0.7" d="M52.2 13.6L55.4 54.6L48 55.2Z"/><path fill="var(--a-w3)" d="M44 4L45 14.4L54 13Z"/>' +
    '<path fill="var(--a-w2)" d="M44.4 6L45.4 13.4L52 12.6Z"/>' +
    '<path fill="none" stroke="var(--a-b)" stroke-width="1.4" d="M14.2 18.6L46.2 16.4M15 26L51 23.4M15.6 33.4L51.6 30.8M16.2 40.8L52.2 38.2M16.8 48.2L52.8 45.6"/>' +
    '<path fill="none" stroke="var(--a-r)" stroke-width="1.4" d="M20.6 8L24.4 56.6"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="1.6" opacity="0.9" d="M26 15.4Q29 13 31 15.4Q33 17.4 35 15M26.6 22.6Q30 20.6 33 22.6Q36 24.4 40 22M27.2 30Q30 28 32 30Q34 31.6 37 29.4"/>',
  chick:
    '<ellipse cx="32" cy="60.6" rx="20" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="none" stroke="var(--a-y2)" stroke-width="2.4" d="M30 13Q28 7 31 4M33 13Q34.6 8 38 6.6"/>' +
    '<circle cx="32" cy="30" r="18" fill="var(--a-y2)"/><circle cx="31.1" cy="29.1" r="16.6" fill="var(--a-y)"/>' +
    '<ellipse cx="24.4" cy="21.9" rx="5.8" ry="3.1" fill="var(--a-y1)" opacity="0.9" transform="rotate(-40 24.4 21.9)"/>' +
    '<path fill="var(--a-y2)" d="M13.6 34Q9 31 8 36Q9 41 15 41Z"/><path fill="var(--a-y2)" d="M50.4 34Q55 31 56 36Q55 41 49 41Z"/>' +
    '<ellipse cx="25.6" cy="26" rx="2.4" ry="3" fill="var(--a-k)"/><circle cx="24.8" cy="24.8" r="1" fill="var(--a-w)"/>' +
    '<ellipse cx="38.4" cy="26" rx="2.4" ry="3" fill="var(--a-k)"/><circle cx="37.6" cy="24.8" r="1" fill="var(--a-w)"/>' +
    '<path fill="var(--a-o2)" d="M28.4 31Q32 29.4 35.6 31L32 36Z"/><path fill="var(--a-o)" d="M28.4 31Q32 29.4 35.6 31L32 33Z"/>' +
    '<ellipse cx="20.6" cy="32.4" rx="3" ry="1.9" fill="var(--a-p)" opacity="0.6"/>' +
    '<ellipse cx="43.4" cy="32.4" rx="3" ry="1.9" fill="var(--a-p)" opacity="0.6"/>' +
    '<path fill="var(--a-w3)" d="M8 37L14 33L19 39L25 33L31 39L37 33L43 39L49 33L56 37Q58 61 32 61Q6 61 8 37Z"/>' +
    '<path fill="var(--a-w2)" d="M9.2 38.2L14 35L19 41L25 35L31 41L37 35L43 41L49 35L54.8 38.2Q56.6 59.4 32 59.6Q7.4 59.4 9.2 38.2Z"/>' +
    '<path fill="var(--a-w)" d="M9.2 38.2L14 35L19 41L25 35L31 41L37 35L43 41L49 35L52.6 37.2Q53 54 30.6 56.4Q9.6 56 9.2 38.2Z"/>' +
    '<ellipse cx="15" cy="46" rx="2" ry="4" fill="var(--a-w2)" opacity="0.6" transform="rotate(-20 15 46)"/>',
  spoon:
    '<ellipse cx="34" cy="59" rx="20" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-e3)" d="M38.6 29.6L18 48Q14 52 13 56Q11.6 60.4 7 59.6Q3 58.6 4.6 54Q6.4 49.6 11.4 46.6L33.4 24.4Z"/>' +
    '<path fill="var(--a-e)" d="M36.4 28L16.6 46.6Q12.6 50.4 11.6 54.6Q10.6 57.6 7.6 57.2Q5.4 56.6 6.4 53.8Q8 50 12.4 47.2L33 25.6Z"/>' +
    '<path fill="none" stroke="var(--a-e1)" stroke-width="1.4" opacity="0.9" d="M31.6 27L12.4 45.6Q9.6 47.6 8 51"/>' +
    '<ellipse cx="45.6" cy="18.4" rx="10.6" ry="16.6" fill="var(--a-e3)" transform="rotate(45 45.6 18.4)"/>' +
    '<ellipse cx="44.8" cy="17.6" rx="9.6" ry="15.4" fill="var(--a-e1)" transform="rotate(45 44.8 17.6)"/>' +
    '<ellipse cx="43.6" cy="16.4" rx="7" ry="11.6" fill="var(--a-e)" transform="rotate(45 43.6 16.4)"/>' +
    '<ellipse cx="45.2" cy="18" rx="5.6" ry="9.6" fill="var(--a-e1)" transform="rotate(45 45.2 18)"/>' +
    '<ellipse cx="47.6" cy="20.4" rx="2" ry="4.6" fill="var(--a-w)" opacity="0.9" transform="rotate(45 47.6 20.4)"/>',
  pants:
    '<path fill="var(--a-b2)" d="M14 6H50L55 57Q55 60 52 60H39Q36.6 60 36.4 57.6L33 24Q32 22 31 24L27.6 57.6Q27.4 60 25 60H12Q9 60 9 57Z"/>' +
    '<path fill="var(--a-b)" d="M14.1 6H48.6L53.4 55Q53.4 57.8 50.6 57.8H38.1Q35.8 57.8 35.6 55.5L32.3 23.3Q31.4 21.4 30.4 23.3L27.1 55.5Q26.9 57.8 24.6 57.8H12.2Q9.3 57.8 9.3 55Z"/>' +
    '<path fill="var(--a-b2)" d="M14 6H50L50.6 13H13.4Z"/><path fill="var(--a-b)" d="M14 6H50L50.2 10.6H13.8Z"/>' +
    '<path fill="var(--a-b3)" d="M19 5H21.4V14H19ZM42.6 5H45V14H42.6Z"/><circle cx="32" cy="9" r="1.8" fill="var(--a-y2)"/>' +
    '<circle cx="31.8" cy="8.8" r="1.4" fill="var(--a-y)"/><path fill="none" stroke="var(--a-b3)" stroke-width="1.4" d="M32 13V22.4Q32 24 34.4 23"/>' +
    '<path fill="none" stroke="var(--a-b2)" stroke-width="1.6" d="M14 15Q20 20 24 13.6M50 15Q44 20 40 13.6"/>' +
    '<path fill="none" stroke="var(--a-o1)" stroke-width="1" opacity="0.9" d="M13.6 17Q20 22.6 25.4 13.6M50.4 17Q44 22.6 38.6 13.6M11.4 54H26.4M37.6 54H53.4"/>' +
    '<path fill="var(--a-b2)" d="M9.4 55H27.8L27.6 57.6Q27.4 60 25 60H12Q9 60 9 57Z"/>' +
    '<path fill="var(--a-b2)" d="M36.4 55H54.6L55 57Q55 60 52 60H39Q36.6 60 36.4 57.6Z"/>' +
    '<ellipse cx="17" cy="32" rx="1.8" ry="11" fill="var(--a-b1)" opacity="0.8" transform="rotate(3 17 32)"/>' +
    '<path fill="none" stroke="var(--a-b2)" stroke-width="1.4" opacity="0.8" d="M43.4 32L46 52"/>',
  butterfly:
    '<path fill="var(--a-o3)" d="M30 26Q22 6 9 6Q2 6 3 15Q4 26 15 31Q22 33 30 30Z"/>' +
    '<path fill="var(--a-o)" d="M29.3 25.5Q22.2 7.9 10.8 7.9Q4.6 7.9 5.5 15.8Q6.4 25.5 16.1 29.9Q22.2 31.7 29.3 29Z"/>' +
    '<path fill="var(--a-o3)" d="M34 26Q42 6 55 6Q62 6 61 15Q60 26 49 31Q42 33 34 30Z"/>' +
    '<path fill="var(--a-o)" d="M34.7 25.5Q41.8 7.9 53.2 7.9Q59.4 7.9 58.5 15.8Q57.6 25.5 47.9 29.9Q41.8 31.7 34.7 29Z"/>' +
    '<path fill="var(--a-o3)" d="M30 32Q22 31 15 36Q8 42 11 50Q15 57 23 51Q29 45 30 36Z"/>' +
    '<path fill="var(--a-o2)" d="M29.4 32.8Q22.6 32 16.5 36.3Q10.5 41.4 13.1 48.3Q16.5 54.3 23.4 49.2Q28.6 44 29.4 36.3Z"/>' +
    '<path fill="var(--a-o3)" d="M34 32Q42 31 49 36Q56 42 53 50Q49 57 41 51Q35 45 34 36Z"/>' +
    '<path fill="var(--a-o2)" d="M34.6 32.8Q41.4 32 47.5 36.3Q53.5 41.4 50.9 48.3Q47.5 54.3 40.6 49.2Q35.4 44 34.6 36.3Z"/>' +
    '<ellipse cx="13" cy="13" rx="4.6" ry="2.6" fill="var(--a-y)" transform="rotate(25 13 13)"/>' +
    '<ellipse cx="51" cy="13" rx="4.6" ry="2.6" fill="var(--a-y)" transform="rotate(-25 51 13)"/><circle cx="20.4" cy="22" r="2.2" fill="var(--a-y)"/>' +
    '<circle cx="43.6" cy="22" r="2.2" fill="var(--a-y)"/><circle cx="19.6" cy="42.6" r="2.4" fill="var(--a-y)"/>' +
    '<circle cx="44.4" cy="42.6" r="2.4" fill="var(--a-y)"/><circle cx="6.6" cy="12" r="1.1" fill="var(--a-w)"/>' +
    '<circle cx="8.4" cy="20" r="1.1" fill="var(--a-w)"/><circle cx="57.4" cy="12" r="1.1" fill="var(--a-w)"/>' +
    '<circle cx="55.6" cy="20" r="1.1" fill="var(--a-w)"/>' +
    '<ellipse cx="10.6" cy="10.4" rx="2" ry="1" fill="var(--a-o1)" opacity="0.9" transform="rotate(-20 10.6 10.4)"/>' +
    '<path fill="none" stroke="var(--a-k2)" stroke-width="1.6" d="M31 16Q28 8 23 5M33 16Q36 8 41 5"/><circle cx="23" cy="5" r="1.6" fill="var(--a-k2)"/>' +
    '<circle cx="41" cy="5" r="1.6" fill="var(--a-k2)"/><ellipse cx="32" cy="34" rx="3.2" ry="16" fill="var(--a-k2)"/>' +
    '<circle cx="32" cy="17.6" r="4" fill="var(--a-k2)"/><ellipse cx="31" cy="28" rx="1" ry="6" fill="var(--a-e3)" opacity="0.9"/>',
  church:
    '<ellipse cx="32" cy="60.4" rx="29" ry="2.2" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-m3)" d="M5 34L18 24H46L59 34V60H5Z"/>' +
    '<path fill="var(--a-m)" d="M6.4 34.6L18.6 25.4H45.4L57.6 34.6V58.6H6.4Z"/>' +
    '<path fill="var(--a-r2)" d="M3 35L18 22.6H46L61 35L58.6 37L45.6 26.4H18.4L5.4 37Z"/>' +
    '<path fill="var(--a-b2)" d="M10 46Q10 42 12.6 42Q15.2 42 15.2 46V53H10Z"/>' +
    '<path fill="var(--a-b1)" d="M10.8 46Q10.8 42.8 12.6 42.8Q14.4 42.8 14.4 46V48H10.8Z"/>' +
    '<path fill="var(--a-b2)" d="M48.8 46Q48.8 42 51.4 42Q54 42 54 46V53H48.8Z"/>' +
    '<path fill="var(--a-b1)" d="M49.6 46Q49.6 42.8 51.4 42.8Q53.2 42.8 53.2 46V48H49.6Z"/><path fill="var(--a-m3)" d="M22 22H42V60H22Z"/>' +
    '<path fill="var(--a-m)" d="M22 22H41.2V58.5H22Z"/><path fill="var(--a-m2)" d="M38.4 23H41.6V59H38.4Z"/>' +
    '<path fill="var(--a-r2)" d="M19.6 23.4L32 6L44.4 23.4Z"/><path fill="var(--a-r)" d="M20.6 22.6L32 6.6L38 22.6Z"/>' +
    '<path fill="var(--a-r1)" opacity="0.6" d="M22.6 21L31 9L26 21Z"/><path fill="var(--a-y2)" d="M31 0.4H33.6V7H31ZM28.4 2.4H36.2V4.6H28.4Z"/>' +
    '<path fill="var(--a-y)" d="M31 0.4H32.6V6.4H31ZM28.4 2.4H35.2V3.8H28.4Z"/><circle cx="32.4" cy="31.4" r="4.4" fill="var(--a-m3)"/>' +
    '<circle cx="32" cy="31" r="3.6" fill="var(--a-b)"/><circle cx="31.2" cy="30.2" r="1.4" fill="var(--a-b1)"/>' +
    '<path fill="var(--a-n2)" d="M26 60V47Q26 41 32 41Q38 41 38 47V60Z"/><path fill="var(--a-n)" d="M26 60V47Q26 41.6 31.4 41.6Q36.4 41.8 36.4 47V60Z"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="1.2" d="M32 42V60"/><circle cx="30.6" cy="52" r="0.8" fill="var(--a-y)"/>' +
    '<circle cx="33.4" cy="52" r="0.8" fill="var(--a-y)"/><path fill="var(--a-e1)" d="M24 59H40V61.6H24Z"/>',
  motorcycle:
    '<ellipse cx="32" cy="59.6" rx="28" ry="2" fill="var(--a-k)" opacity="0.1"/><circle cx="14" cy="46" r="11.6" fill="var(--a-k2)"/>' +
    '<circle cx="14" cy="46" r="8.6" fill="var(--a-k)"/><circle cx="14" cy="46" r="4.6" fill="var(--a-e2)"/>' +
    '<circle cx="13.4" cy="45.4" r="3.6" fill="var(--a-e1)"/><circle cx="14" cy="46" r="1.4" fill="var(--a-e3)"/>' +
    '<circle cx="50" cy="46" r="11.6" fill="var(--a-k2)"/><circle cx="50" cy="46" r="8.6" fill="var(--a-k)"/>' +
    '<circle cx="50" cy="46" r="4.6" fill="var(--a-e2)"/><circle cx="49.4" cy="45.4" r="3.6" fill="var(--a-e1)"/>' +
    '<circle cx="50" cy="46" r="1.4" fill="var(--a-e3)"/><path fill="none" stroke="var(--a-e2)" stroke-width="3" d="M50 46L44 22"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="3" d="M14 46L28 42"/><path fill="var(--a-e3)" d="M24 36H38L36 47H26Z"/>' +
    '<path fill="var(--a-e2)" d="M25 36H37L35.6 44H26Z"/><path fill="none" stroke="var(--a-e3)" stroke-width="1.2" d="M26 39H36M26 42H35.4"/>' +
    '<path fill="var(--a-e1)" d="M8 51Q8 49 10 49H30Q32 49 32 51V52Q32 54 30 54H10Q8 54 8 52Z"/>' +
    '<path fill="var(--a-e)" d="M8 52H32V53Q32 54 30 54H10Q8 54 8 53Z"/><path fill="var(--a-r2)" d="M20 34Q22 26 30 25H44Q48 25 49 28L50 33Q42 38 36 37Z"/>' +
    '<path fill="var(--a-r)" d="M20.2 33.5Q22.1 25.9 29.6 25H42.8Q46.6 25 47.5 27.8L48.4 32.5Q40.9 37.2 35.3 36.3Z"/>' +
    '<path fill="var(--a-k2)" d="M6 30Q8 26.6 16 27L24 28Q24 33 22 34Q14 35 7 34Q5 33 6 30Z"/>' +
    '<ellipse cx="12" cy="29" rx="4" ry="1" fill="var(--a-e3)" opacity="0.8"/>' +
    '<path fill="var(--a-r2)" d="M2 33Q4 31 10 33L24 34L22 38Q12 39 4 37Q1.6 36 2 33Z"/>' +
    '<path fill="var(--a-r)" d="M2.4 33Q4.6 31.4 10 32.8L23 33.6L22 36Q12 37 4.6 35.6Q2 35 2.4 33Z"/>' +
    '<ellipse cx="33" cy="28.2" rx="5" ry="1.6" fill="var(--a-r1)" transform="rotate(-6 33 28.2)"/>' +
    '<path fill="none" stroke="var(--a-k2)" stroke-width="2.4" d="M43 22L40 15H35"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="1.6" d="M41 17L38 9.6"/><ellipse cx="37.6" cy="9" rx="2.4" ry="1.6" fill="var(--a-e2)"/>' +
    '<circle cx="50" cy="25.4" r="4.6" fill="var(--a-y2)"/><circle cx="49.6" cy="25" r="3.9" fill="var(--a-y)"/>' +
    '<ellipse cx="48.1" cy="23.3" rx="1.5" ry="0.8" fill="var(--a-w)" transform="rotate(-40 48.1 23.3)"/>',
  leaf:
    '<path fill="none" stroke="var(--a-g3)" stroke-width="3" d="M17 49Q11 55 6 60"/>' +
    '<path fill="var(--a-g2)" d="M15 50Q6 30 18 16Q30 4 58 5Q60 32 46 44Q32 56 15 50Z"/>' +
    '<path fill="var(--a-g)" d="M15.6 48.4Q8 30 19 17.6Q30 6.6 55.6 7.2Q56.6 31 44.6 42Q32 52.6 15.6 48.4Z"/>' +
    '<path fill="none" stroke="var(--a-g3)" stroke-width="2.2" opacity="0.9" d="M15 50Q30 30 54 8"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="1.6" d="M22 41Q20 33 21 25M28 34Q27 25 30 17M35 27Q35 19 39 12M24 40Q32 41 40 37M31 32Q39 33 47 28M38 24Q45 24 51 18"/>' +
    '<path fill="var(--a-g1)" opacity="0.9" d="M18 34Q16 24 23 18Q30 12 40 10Q28 16 23 23Q19 28 18 34Z"/>',
  door:
    '<ellipse cx="32" cy="61" rx="24" ry="1.8" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-w3)" d="M10 60V6Q10 3 13 3H51Q54 3 54 6V60Z"/>' +
    '<path fill="var(--a-w)" d="M10 60V6Q10 3.6 12.6 3.6H51Q52.8 3.6 52.8 6V60Z"/><path fill="var(--a-n2)" d="M15 60V9H49V60Z"/>' +
    '<path fill="var(--a-n)" d="M15 58.5V9H48V58.5Z"/>' +
    '<path fill="var(--a-n2)" d="M19.6 13.4H30.4V30H19.6ZM33.6 13.4H44.4V30H33.6ZM19.6 35H30.4V55H19.6ZM33.6 35H44.4V55H33.6Z"/>' +
    '<path fill="var(--a-n1)" opacity="0.9" d="M19.6 13.4H30.4V15H21.2V30H19.6ZM33.6 13.4H44.4V15H35.2V30H33.6ZM19.6 35H30.4V36.6H21.2V55H19.6ZM33.6 35H44.4V36.6H35.2V55H33.6Z"/>' +
    '<circle cx="44.6" cy="33" r="2.8" fill="var(--a-y2)"/><circle cx="44.3" cy="32.7" r="2.3" fill="var(--a-y)"/>' +
    '<ellipse cx="43.4" cy="31.7" rx="0.9" ry="0.5" fill="var(--a-w)" opacity="0.8" transform="rotate(-40 43.4 31.7)"/>' +
    '<path fill="none" stroke="var(--a-n1)" stroke-width="1.4" opacity="0.6" d="M17 11V58"/><path fill="var(--a-e2)" d="M7 58H57V62H7Z"/>' +
    '<path fill="var(--a-e1)" d="M7 58H57V59.6H7Z"/>',
  sheep:
    '<ellipse cx="34" cy="59.6" rx="22" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-k2)" d="M22 44H26.4V57Q26.4 59 24.2 59Q22 59 22 57ZM42 44H46.4V57Q46.4 59 44.2 59Q42 59 42 57Z"/>' +
    '<path fill="var(--a-k)" d="M28 44H31.6V55.6Q31.6 57.4 29.8 57.4Q28 57.4 28 55.6ZM48 44H51.6V55.6Q51.6 57.4 49.8 57.4Q48 57.4 48 55.6Z"/>' +
    '<path fill="var(--a-w3)" d="M36 15.6Q43.7 11.5 47.4 18.2Q56.7 18 55.1 25.2Q63.1 29 56.8 34.3Q60.9 40.9 51.9 42.7Q50.8 50 41.9 47.7Q36 53.4 30.1 47.7Q21.2 50 20.1 42.7Q11.1 40.9 15.2 34.3Q8.9 29 16.9 25.2Q15.3 18 24.6 18.2Q28.3 11.5 36 15.6Z"/>' +
    '<path fill="var(--a-w2)" d="M35.4 15.7Q42.8 11.8 46.4 18.2Q55.3 18 53.8 24.9Q61.5 28.6 55.4 33.6Q59.3 40 50.7 41.7Q49.6 48.7 41.1 46.5Q35.4 52 29.8 46.5Q21.2 48.7 20.2 41.7Q11.5 40 15.5 33.6Q9.4 28.6 17.1 24.9Q15.6 18 24.5 18.2Q28 11.8 35.4 15.7Z"/>' +
    '<path fill="var(--a-w)" d="M34.6 15.6Q41.5 12 44.9 18Q53.2 17.8 51.8 24.3Q59 27.7 53.3 32.5Q57 38.4 48.9 40Q47.9 46.6 39.9 44.5Q34.6 49.7 29.3 44.5Q21.3 46.6 20.3 40Q12.2 38.4 15.9 32.5Q10.2 27.7 17.4 24.3Q16 17.8 24.3 18Q27.7 12 34.6 15.6Z"/>' +
    '<circle cx="28" cy="22" r="3.4" fill="var(--a-w2)" opacity="0.7"/><circle cx="41" cy="21" r="3.6" fill="var(--a-w2)" opacity="0.7"/>' +
    '<circle cx="33" cy="34" r="3.4" fill="var(--a-w2)" opacity="0.6"/><circle cx="47" cy="33" r="3" fill="var(--a-w2)" opacity="0.6"/>' +
    '<path fill="var(--a-k2)" d="M4 22Q4 13 12 12Q20 12 20.6 21Q21 30 14 33Q9 35 6 31Q4 28 4 22Z"/>' +
    '<path fill="var(--a-e3)" opacity="0.6" d="M4.6 22Q4.6 14 11.6 13Q18 13.4 18.6 20Q19 26 14 28Q8 30 6 27.6Q4.6 26 4.6 22Z"/>' +
    '<ellipse cx="19.4" cy="17" rx="5" ry="2.4" fill="var(--a-k2)" transform="rotate(25 19.4 17)"/>' +
    '<ellipse cx="19.4" cy="17.2" rx="3" ry="1.2" fill="var(--a-p2)" opacity="0.8" transform="rotate(25 19.4 17.2)"/>' +
    '<circle cx="11" cy="10.6" r="3.6" fill="var(--a-w3)"/><circle cx="14.6" cy="10.4" r="3.4" fill="var(--a-w3)"/>' +
    '<circle cx="10.6" cy="10" r="3" fill="var(--a-w)"/><circle cx="14.2" cy="9.8" r="2.8" fill="var(--a-w)"/>' +
    '<circle cx="10.4" cy="19.4" r="2" fill="var(--a-w)"/><circle cx="10.4" cy="19.6" r="1.3" fill="var(--a-k)"/>' +
    '<circle cx="9.9" cy="19" r="0.5" fill="var(--a-w)"/><ellipse cx="6.6" cy="27.6" rx="1.2" ry="0.8" fill="var(--a-k)" opacity="0.8"/>',
  umbrella:
    '<path fill="var(--a-b1)" d="M8 40Q10 44 10 46Q10 48 8 48Q6 48 6 46Q6 44 8 40ZM56 38Q58 42 58 44Q58 46 56 46Q54 46 54 44Q54 42 56 38ZM48 50Q50 54 50 56Q50 58 48 58Q46 58 46 56Q46 54 48 50ZM14 52Q16 56 16 58Q16 60 14 60Q12 60 12 58Q12 56 14 52Z"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="3.6" d="M32 26V52Q32 58 26.6 58Q22 58 22 53.6"/>' +
    '<path fill="none" stroke="var(--a-n1)" stroke-width="1.2" opacity="0.8" d="M31.4 30V51"/>' +
    '<path fill="var(--a-b2)" d="M4 30Q4 6 32 5Q60 6 60 30Q53 25 46 30Q39 25 32 30Q25 25 18 30Q11 25 4 30Z"/>' +
    '<path fill="var(--a-b)" d="M4.5 28.6Q4.5 6 30.8 5.1Q57.1 6 57.1 28.6Q50.5 23.9 44 28.6Q37.4 23.9 30.8 28.6Q24.2 23.9 17.6 28.6Q11.1 23.9 4.5 28.6Z"/>' +
    '<path fill="var(--a-b2)" opacity="0.9" d="M19 26.6Q20 12 32 5.6Q24 14 25.4 27.4Z"/>' +
    '<path fill="var(--a-b2)" opacity="0.9" d="M45 26.6Q44 12 32 5.6Q40 14 38.6 27.4Z"/>' +
    '<ellipse cx="16" cy="15" rx="6" ry="2.6" fill="var(--a-b1)" transform="rotate(-35 16 15)"/><circle cx="32" cy="4.6" r="2" fill="var(--a-n3)"/>',
  storm:
    '<path fill="none" stroke="var(--a-b)" stroke-width="2.4" d="M14 44L11 51M24 46L21 53M46 44L43 51M52 48L49 55"/>' +
    '<path fill="var(--a-y2)" d="M30 30H42L36 41H44L26 62L31 46H23Z"/><path fill="var(--a-y)" d="M30.4 30H40.6L35 41.4H42.4L27.6 59L31.4 45H24Z"/>' +
    '<path fill="var(--a-y1)" opacity="0.9" d="M30.4 30H35L29 41.6H25.4Z"/>' +
    '<path fill="var(--a-e3)" d="M10 41Q2 41 2 33Q2 25 10 24Q11 14 21 13Q27 5 37 8Q45 5 50 13Q61 14 62 25Q63 37 54 41Z"/>' +
    '<path fill="var(--a-e2)" d="M10 38.6Q3.4 38.4 3.4 32.4Q3.6 25.4 10.6 24.6Q11.6 15.4 21 14.4Q27 7 36.4 9.6Q44 7 48.6 14.4Q58.6 15.6 59.4 25Q60 35 52 38.6Z"/>' +
    '<path fill="var(--a-e1)" opacity="0.6" d="M11 26Q12 17 21 16Q26 10 33 10.6Q26 14 23 19Q15 19 14 27Z"/>',
  boat:
    '<path fill="var(--a-b2)" d="M2 52Q8 48 14 52Q20 56 26 52Q32 48 38 52Q44 56 50 52Q56 48 62 52V58Q62 61 59 61H5Q2 61 2 58Z"/>' +
    '<path fill="var(--a-b)" d="M2 53.6Q8 49.6 14 53.6Q20 57.6 26 53.6Q32 49.6 38 53.6Q44 57.6 50 53.6Q56 49.6 62 53.6V57Q62 58.6 60 58.6H4Q2 58.6 2 57Z"/>' +
    '<path fill="var(--a-r2)" d="M4 40H60L52 53Q51 55 48 55H15Q12 55 11 53Z"/>' +
    '<path fill="var(--a-r)" d="M4.1 40H57.3L49.7 52.4Q48.8 54.3 45.9 54.3H14.6Q11.7 54.3 10.8 52.4Z"/>' +
    '<path fill="var(--a-w)" d="M5.6 42.6H58.6L57.4 45H7.4Z"/><path fill="var(--a-n2)" d="M31 4H34V41H31Z"/><path fill="var(--a-w3)" d="M30 7L30 37H8Z"/>' +
    '<path fill="var(--a-w)" d="M28.6 10.6V35.6H10.6Z"/><path fill="var(--a-w3)" d="M35 9Q50 16 56 37H35Z"/>' +
    '<path fill="var(--a-w)" d="M36.4 12Q48.6 18.6 53.6 35.6H36.4Z"/>' +
    '<path fill="none" stroke="var(--a-w2)" stroke-width="1.4" opacity="0.9" d="M36.4 23Q44 24 51 29M28.6 24Q20 25 18 26"/>' +
    '<path fill="var(--a-y2)" d="M34 4H42L39.6 7L42 10H34Z"/><path fill="var(--a-y)" d="M34 4H41L39 6.6H34Z"/>',
  clock:
    '<ellipse cx="32" cy="61" rx="20" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="none" stroke="var(--a-r3)" stroke-width="3.4" d="M18 50L13 58M46 50L51 58"/><path fill="var(--a-r3)" d="M30 7H34V12H30Z"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="2" d="M32 6V3"/><path fill="var(--a-e3)" d="M6 17Q4 8 13 5Q20 3 22 10Z"/>' +
    '<path fill="var(--a-e1)" d="M7 15.6Q6 9 13 6.6Q18.6 5 20 10Z"/><path fill="var(--a-e3)" d="M58 17Q60 8 51 5Q44 3 42 10Z"/>' +
    '<path fill="var(--a-e1)" d="M57 15.6Q58 9 51 6.6Q45.4 5 44 10Z"/><circle cx="32.6" cy="34.6" r="22.4" fill="var(--a-r2)"/>' +
    '<circle cx="31.6" cy="33.6" r="21.4" fill="var(--a-r)"/><ellipse cx="19" cy="21" rx="6" ry="3" fill="var(--a-r1)" transform="rotate(-40 19 21)"/>' +
    '<circle cx="32.6" cy="34.6" r="16.6" fill="var(--a-w3)"/><circle cx="32" cy="34" r="16" fill="var(--a-w)"/>' +
    '<path fill="none" stroke="var(--a-k2)" stroke-width="2" d="M32 20.6V23M32 45V47.4M45.4 34H43M21 34H18.6"/>' +
    '<path fill="none" stroke="var(--a-k2)" stroke-width="2" d="M39 22.6h0.1M43.6 27h0.1M43.6 41h0.1M39 45.4h0.1M25 45.4h0.1M20.4 41h0.1M20.4 27h0.1M25 22.6h0.1"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="2.6" d="M32 34V24.6M32 34L39 38"/><circle cx="32" cy="34" r="2" fill="var(--a-r)"/>',
  books:
    '<ellipse cx="32" cy="60" rx="28" ry="2" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-g2)" d="M4 46H60V56Q60 58 58 58H6Q4 58 4 56Z"/>' +
    '<path fill="var(--a-g)" d="M4 46H56V55.4Q56 56.4 55 56.4H5Q4 56.4 4 55.4Z"/><path fill="var(--a-w3)" d="M56 47.4H60V56.6H56Z"/>' +
    '<path fill="none" stroke="var(--a-w2)" stroke-width="1" d="M56.6 50H59.4M56.6 53H59.4"/><path fill="var(--a-y)" d="M10 46H13V58H10Z"/>' +
    '<path fill="var(--a-g1)" opacity="0.8" d="M4 46H60V47.6H4Z"/><path fill="var(--a-b2)" d="M7 34H57V46H7Z"/>' +
    '<path fill="var(--a-b)" d="M7 34H53V44.6H7Z"/><path fill="var(--a-w3)" d="M53 35.4H57V44.6H53Z"/>' +
    '<path fill="none" stroke="var(--a-w2)" stroke-width="1" d="M53.6 38H56.4M53.6 41H56.4"/><path fill="var(--a-y)" d="M14 34H17V46H14Z"/>' +
    '<path fill="var(--a-b1)" opacity="0.8" d="M7 34H57V35.6H7Z"/><path fill="var(--a-r2)" d="M10 20H54V34H10Z"/>' +
    '<path fill="var(--a-r)" d="M10 20H50V32.4H10Z"/><path fill="var(--a-w3)" d="M50 21.6H54V32.6H50Z"/>' +
    '<path fill="none" stroke="var(--a-w2)" stroke-width="1" d="M50.6 24.6H53.4M50.6 27.6H53.4M50.6 30.6H53.4"/>' +
    '<path fill="var(--a-y)" d="M17 20H20V34H17Z"/><path fill="var(--a-r1)" opacity="0.8" d="M10 20H54V21.6H10Z"/>' +
    '<path fill="var(--a-v)" d="M38 30H42V39L40 37L38 39Z"/><circle cx="30" cy="12.6" r="7" fill="var(--a-r2)"/>' +
    '<circle cx="29.5" cy="12.1" r="6.2" fill="var(--a-r)"/>' +
    '<ellipse cx="27.1" cy="9.5" rx="2.2" ry="1.2" fill="var(--a-r1)" transform="rotate(-40 27.1 9.5)"/>' +
    '<path fill="none" stroke="var(--a-n2)" stroke-width="1.8" d="M30 6V2.4"/><path fill="var(--a-g)" d="M31 4Q35 0.6 39 3Q35 6.4 31 4Z"/>',
  lamp:
    '<ellipse cx="32" cy="61" rx="16" ry="1.8" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-e3)" d="M18 58Q18 53 24 52H40Q46 53 46 58V59Q46 60 45 60H19Q18 60 18 59Z"/>' +
    '<path fill="var(--a-e1)" d="M19 57.4Q19 53.6 24 53H39Q44 53.6 44.4 57.4Z"/><path fill="var(--a-e3)" d="M29.6 34H34.6V53H29.6Z"/>' +
    '<path fill="var(--a-e1)" d="M29.6 34H31.4V53H29.6Z"/><path fill="var(--a-y1)" opacity="0.6" d="M14 34H50L44 44Q32 46 20 44Z"/>' +
    '<path fill="var(--a-y2)" d="M20 4H44L54 34H10Z"/><path fill="var(--a-y)" d="M20.6 4.6H42.4L51.4 32.6H11.4Z"/>' +
    '<path fill="var(--a-y1)" opacity="0.9" d="M20.6 4.6H27L19 32.6H11.4Z"/><path fill="var(--a-y3)" d="M10 32H54V35.6H10Z"/>' +
    '<path fill="none" stroke="var(--a-y2)" stroke-width="1.4" opacity="0.8" d="M23.6 9.6H40.6"/>' +
    '<path fill="var(--a-y1)" opacity="0.9" d="M21 6H24.6V7.6H21Z"/>',
  gamepad:
    '<ellipse cx="32" cy="56" rx="26" ry="2.4" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-v2)" d="M14 18H50Q60 18 62 32Q64 46 58 50Q52 54 46 46L42 40H22L18 46Q12 54 6 50Q0 46 2 32Q4 18 14 18Z"/>' +
    '<path fill="var(--a-v)" d="M13.8 18H48Q57.5 18 59.4 31.3Q61.3 44.6 55.6 48.4Q49.9 52.2 44.2 44.6L40.4 38.9H21.4L17.6 44.6Q11.9 52.2 6.2 48.4Q0.5 44.6 2.4 31.3Q4.3 18 13.8 18Z"/>' +
    '<ellipse cx="13" cy="24" rx="6" ry="2.4" fill="var(--a-v1)" transform="rotate(-15 13 24)"/>' +
    '<path fill="var(--a-v3)" d="M14 26H18V30H22V34H18V38H14V34H10V30H14Z"/>' +
    '<path fill="var(--a-k2)" d="M14.6 26.6H17.4V30.6H21.4V33.4H17.4V37.4H14.6V33.4H10.6V30.6H14.6Z"/>' +
    '<circle cx="48" cy="26.6" r="2.8" fill="var(--a-y2)"/><circle cx="47.7" cy="26.3" r="2.4" fill="var(--a-y)"/>' +
    '<circle cx="53.6" cy="32" r="2.8" fill="var(--a-r2)"/><circle cx="53.3" cy="31.7" r="2.4" fill="var(--a-r)"/>' +
    '<circle cx="48" cy="37.4" r="2.8" fill="var(--a-g2)"/><circle cx="47.7" cy="37.1" r="2.4" fill="var(--a-g)"/>' +
    '<circle cx="42.4" cy="32" r="2.8" fill="var(--a-b2)"/><circle cx="42.1" cy="31.7" r="2.4" fill="var(--a-b)"/>' +
    '<path fill="var(--a-v3)" d="M26 27H30V29H26ZM34 27H38V29H34Z"/><circle cx="25.4" cy="38.6" r="4.2" fill="var(--a-v3)"/>' +
    '<circle cx="25" cy="38.2" r="3" fill="var(--a-k2)"/><circle cx="38.6" cy="38.6" r="4.2" fill="var(--a-v3)"/>' +
    '<circle cx="38.2" cy="38.2" r="3" fill="var(--a-k2)"/>',
});
/* ---------- object art: the Spanish days and months (D3, the v196 word audit; DESIGN_SYSTEM.md section 6.5) ----------
   docs/drafts/AUDIT-WORDS-READ.md row D3 (owner: option 1): from grade 1 every day showed one calendar emoji and every month
   another, so a reader told them apart only by the English caption (Pre-K and K were fixed by never offering two of them in one
   listening question, esWrong in 34-gen-es.js). Each word now has its own picture, read by position, not by letters:
   week-mon .. week-sun  a calendar page with a strip of 7 boxes, Monday first (lunes, as Spanish calendars start the week), the
                         day's box lit orange and taller than the rest; Saturday and Sunday are blue, the weekdays grey (a second cue to the position)
   month-jan .. month-dec  12 dots in a ring around a small calendar page, January at one o'clock and December at the top (the
                         month's number on a clock face), the month's dot lit orange and bigger. No season cue: the unit also asks
                         invierno, primavera, verano and otoño, and the seasons differ between the two halves of the world
   day-today, day-tomorrow, day-yesterday  three big boxes, the middle one today with a star; hoy lights today, mañana lights
                         the next box with an arrow from the star, ayer the box before
   The 22 drawings differ only by which cell is lit, so one helper makes them when this file loads (ART is defined in
   15-pics.js, which has run; nothing here is read while loading). Same rules as sets A to C: 64x64 grid, light from the top
   left, only var(--a-x) roles from src/css/21-art.css, numbers to one decimal, under 2,500 bytes and 40 elements each.
   d-es.js names them in the art field; tools/test.js "DAYS-D3" checks them. Review sheet: docs/drafts/DAYS-MONTHS.png. */
(() => {
  const n = v => Math.round(v * 10) / 10;
  const rect = (x, y, w, h, r, f, o) => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="var(--a-${f})"${o ? ` opacity="${o}"` : ''}/>`;
  const dot = (x, y, r, f, o) => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="var(--a-${f})"${o ? ` opacity="${o}"` : ''}/>`;
  // a box with volume: shade, the base a little smaller toward the light, a highlight along its top left
  const box = (x, y, w, h, r, c, lit) => rect(x, y, w, h, r, c + (lit ? '2' : '')) + rect(x, y, w - .9, h - 1.2, r, lit ? c : c + '1')
    + (lit ? rect(x + 1.2, y + 1.2, Math.min(2.2, w / 4), h - 4.4, 1, c + '1', .9) : '');
  // the calendar page: ground shadow, white sheet with its edge, red top band, two binder rings
  const page = (x, y, w, h, band, ring) => rect(x, y, w, h, 3, 'w3') + rect(x, y, w - .8, h - 1.4, 3, 'w')
    + rect(x, y, w, band, 3, 'r2') + rect(x, y, w - .8, band - 1.4, 3, 'r') + rect(x + 2.4, y + 1.4, w * .5, 1.6, .8, 'r1', .8)
    + ring.map(rx => rect(rx, y - 4.4, 3.4, 9, 1.7, 'k2') + rect(rx + .6, y - 3.8, 1.2, 4, .6, 'e', .8)).join('');
  const shadow = (rx, cy) => `<ellipse cx="32" cy="${cy}" rx="${rx}" ry="2" fill="var(--a-k)" opacity="0.1"/>`;
  const art = {};
  // days: 7 boxes of 6.6 with gaps of 1.6 across the page; the lit one is wider and taller so it reads at chip size
  ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].forEach((d, i) => {
    let s = shadow(29, 61.4) + page(2, 7, 60, 53, 10, [15, 45.6]);
    for (let j = 0; j < 7; j++) if (j !== i) s += box(4.1 + j * 8.2, 21, 6.6, 34, 1.6, j > 4 ? 'b' : 'e');
    s += box(4.1 + i * 8.2 - 1.4, 17.6, 9.4, 41.2, 2.2, 'o', 1);
    art['week-' + d] = s;
  });
  // months: 12 dots on a ring of radius 24, month m at m o'clock; a small calendar page in the middle
  'jan feb mar apr may jun jul aug sep oct nov dec'.split(' ').forEach((m, i) => {
    let s = shadow(22, 61) + page(22, 24, 20, 18, 6, [26.4, 34.2]);
    const at = k => { const a = (k + 1) * Math.PI / 6; return [32 + 24.6 * Math.sin(a), 33 - 24.6 * Math.cos(a)]; };
    for (let k = 0; k < 12; k++) if (k !== i) { const [x, y] = at(k); s += dot(x + .5, y + .5, 4.6, 'e2') + dot(x, y, 4, 'e'); }
    const [x, y] = at(i);
    s += dot(x + .6, y + .6, 7.6, 'o2') + dot(x, y, 6.9, 'o') + dot(x - 2.2, y - 2.2, 2, 'o1', .9);
    art['month-' + m] = s;
  });
  // today, tomorrow, yesterday: three big boxes, today in the middle with a star; the arrow goes from today to the lit box
  const star = (cx, cy, r) => {
    const d = o => { let p = ''; for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, q = k % 2 ? r * .45 : r; p += (k ? 'L' : 'M') + n(cx + o + q * Math.sin(a)) + ' ' + n(cy + o - q * Math.cos(a)); } return p + 'Z'; };
    return `<path fill="var(--a-y3)" d="${d(.8)}"/><path fill="var(--a-y)" d="${d(0)}"/>`;
  };
  const arrow = dir => { // a thick ink arrow across the middle of the boxes, right (1) or left (-1) from today's star
    const X = v => n(32 + dir * v);
    return `<path fill="var(--a-k2)" d="M${X(3)} 42.4L${X(15)} 42.4L${X(15)} 37.6L${X(25)} 45L${X(15)} 52.4L${X(15)} 47.6L${X(3)} 47.6Z"/>`;
  };
  [['today', 0], ['tomorrow', 1], ['yesterday', -1]].forEach(([w, d]) => {
    let s = shadow(29, 61.4) + page(2, 7, 60, 53, 10, [15, 45.6]);
    for (let j = -1; j <= 1; j++) {
      const x = 23.6 + j * 19.6;
      s += j === d ? box(x - 1, 18.6, 18.8, 39.6, 2.6, 'o', 1) : box(x, 20.6, 16.8, 34.6, 2.4, j ? 'e' : 'y');
    }
    s += star(32, d ? 28.6 : 37.8, d ? 5.6 : 7.6) + (d ? arrow(d) : '');
    art['day-' + w] = s;
  });
  Object.assign(ART, art);
})();
/* ---------- object art: eight reading picture words (DRAW8, the v196 word audit E1; DESIGN_SYSTEM.md section 6.5) ----------
   docs/drafts/AUDIT-WORDS-READ.md row E1: these showed the wrong picture (an emoji fallback), so the owner asked for drawings, each
   unlike its neighbour: feet a pair of bare feet; torch a wooden stick with a wrapped head and a flame; purse a clasp purse with a strap
   (bag keeps its handbag); dew drops on blades of grass; hawk perched, brown with a red-brown tail (not the eagle); draw a crayon
   drawing a red line on paper; seed five striped seeds, no sprout; mail an envelope with a stamp. picFor(word, emoji) shows them
   wherever the content asks (the picture words, Discover's feet, the logic grids' hobby draw, the stories' torch; RELC-WORDS made
   torch and draw picture words no more). Rules: 64x64, var(--a-x) roles from src/css/21-art.css, path/circle/ellipse only, up to
   2,500 bytes and 40 elements each; plain data (A11). tools/test.js "object art DRAW8 E1"; review sheet docs/drafts/DRAW8.png. */
Object.assign(ART, {
  feet:
    '<ellipse cx="32" cy="60.6" rx="26" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-s2)" d="M28 30Q20 22 9 27Q5.5 37 9.5 48Q11 59 18 59.5Q25.5 59.5 24.5 51Q23.5 45 27.5 40Q30.5 35 28 30Z"/>' +
    '<path fill="var(--a-s)" d="M26.2 30Q19 22.8 9.1 27.3Q6 36.3 9.5 46.2Q10.9 56.1 17.2 56.6Q24 56.6 23.1 48.9Q22.2 43.5 25.8 39Q28.5 34.5 26.2 30Z"/>' +
    '<path fill="var(--a-s1)" opacity="0.9" d="M26 32Q20 27 13 29Q18 31 21 37Q24 36 26 32Z"/>' +
    '<path fill="var(--a-s2)" opacity="0.6" d="M20.5 50Q16 48 12.5 51Q14 56 18 56.5Q21.5 56 20.5 50Z"/>' +
    '<circle cx="25" cy="21.2" r="5.2" fill="var(--a-s2)"/><circle cx="24" cy="20.2" r="4.5" fill="var(--a-s)"/>' +
    '<circle cx="17.2" cy="17.8" r="3.7" fill="var(--a-s2)"/><circle cx="16.5" cy="17.1" r="3.2" fill="var(--a-s)"/>' +
    '<circle cx="11.8" cy="19.2" r="3.2" fill="var(--a-s2)"/><circle cx="11.1" cy="18.5" r="2.8" fill="var(--a-s)"/>' +
    '<circle cx="7.7" cy="22.9" r="2.7" fill="var(--a-s2)"/><circle cx="7.2" cy="22.4" r="2.3" fill="var(--a-s)"/>' +
    '<circle cx="5.3" cy="27.7" r="2.3" fill="var(--a-s2)"/><circle cx="4.8" cy="27.2" r="2" fill="var(--a-s)"/>' +
    '<ellipse cx="23" cy="19" rx="2.2" ry="1.4" fill="var(--a-s1)" opacity="0.9"/>' +
    '<path fill="var(--a-s2)" d="M36 30Q44 22 55 27Q58.5 37 54.5 48Q53 59 46 59.5Q38.5 59.5 39.5 51Q40.5 45 36.5 40Q33.5 35 36 30Z"/>' +
    '<path fill="var(--a-s)" d="M36.2 30Q43.4 22.8 53.3 27.3Q56.5 36.3 52.9 46.2Q51.5 56.1 45.2 56.6Q38.5 56.6 39.4 48.9Q40.3 43.5 36.7 39Q34 34.5 36.2 30Z"/>' +
    '<path fill="var(--a-s1)" opacity="0.9" d="M38 32Q44 27 51 29Q46 31 43 37Q40 36 38 32Z"/>' +
    '<path fill="var(--a-s2)" opacity="0.6" d="M43.5 50Q48 48 51.5 51Q50 56 46 56.5Q42.5 56 43.5 50Z"/>' +
    '<circle cx="40.2" cy="21.2" r="5.2" fill="var(--a-s2)"/><circle cx="39.2" cy="20.2" r="4.5" fill="var(--a-s)"/>' +
    '<circle cx="47.6" cy="17.8" r="3.7" fill="var(--a-s2)"/><circle cx="46.9" cy="17.1" r="3.2" fill="var(--a-s)"/>' +
    '<circle cx="53" cy="19.2" r="3.2" fill="var(--a-s2)"/><circle cx="52.3" cy="18.5" r="2.8" fill="var(--a-s)"/>' +
    '<circle cx="56.9" cy="22.9" r="2.7" fill="var(--a-s2)"/><circle cx="56.4" cy="22.4" r="2.3" fill="var(--a-s)"/>' +
    '<circle cx="59.3" cy="27.7" r="2.3" fill="var(--a-s2)"/><circle cx="58.8" cy="27.2" r="2" fill="var(--a-s)"/>' +
    '<ellipse cx="38.2" cy="19" rx="2.2" ry="1.4" fill="var(--a-s1)" opacity="0.9"/>',
  torch:
    '<ellipse cx="28" cy="61" rx="14" ry="1.8" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-n2)" d="M31.4 35.3L38.1 37.7L28.3 61.8L23.4 60Z"/>' +
    '<path fill="var(--a-n)" d="M31.4 35.3L35.9 36.9L26.2 61.1L23.4 60Z"/>' +
    '<path fill="var(--a-n1)" opacity="0.8" d="M31.6 37.5L32.9 38L25.6 57.6L25.2 57.5Z"/>' +
    '<path fill="var(--a-t2)" d="M29.7 22.9Q39.5 23.3 47.3 29.4L41.1 40.5Q33.3 40.4 27.2 35.5Z"/>' +
    '<path fill="var(--a-t)" d="M29.7 22.9Q39.5 23.3 47.3 29.4L40.3 38.7Q33.5 38.8 28.1 34.3Z"/>' +
    '<path fill="var(--a-t1)" opacity="0.8" d="M30.6 25Q34.3 24.8 37 25.6L32.5 36.1Q30.2 35.5 29 34Z"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="2.2" d="M28.8 27.5Q35.9 33.3 45 33.4M28.1 31.9Q34.4 37.4 42.7 37.3"/>' +
    '<ellipse cx="38.6" cy="25.8" rx="9.4" ry="2.6" fill="var(--a-n3)" transform="rotate(20 38.6 25.8)"/>' +
    '<path fill="var(--a-o2)" d="M26.9 25.6Q23.9 15.5 35.3 9.9Q32.9 6.6 39.9 3.2Q42.5 9.5 47.3 8.6Q53.9 16.7 50.9 25.6Q38.9 29 26.9 25.6Z"/>' +
    '<path fill="var(--a-o)" d="M28.1 24.6Q25.1 15.2 35.7 9.9Q33.5 6.8 39.9 3.6Q42.1 9.5 46.5 8.7Q52.7 16.2 49.7 24.6Q38.9 28 28.1 24.6Z"/>' +
    '<path fill="var(--a-y)" d="M31.7 24.2Q28.7 17.6 36.7 14Q35.3 11.8 39.9 9.6Q41.1 13.7 43.9 13.1Q49.1 18.4 46.1 24.2Q38.9 27.6 31.7 24.2Z"/>' +
    '<path fill="var(--a-y1)" d="M35.3 23.4Q32.3 19.8 37.8 17.8Q37.1 16.6 39.9 15.4Q40 17.7 41.4 17.3Q45.5 20.2 42.5 23.4Q38.9 26.8 35.3 23.4Z"/>' +
    '<circle cx="49.9" cy="4" r="1.8" fill="var(--a-o)"/><circle cx="28.9" cy="9" r="1.5" fill="var(--a-y)"/>',
  purse:
    '<ellipse cx="32" cy="60.6" rx="22" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="none" stroke="var(--a-v3)" stroke-width="3" d="M17.6 27Q16 8 32 7Q48 8 46.4 27"/>' +
    '<path fill="none" stroke="var(--a-v1)" stroke-width="1.4" opacity="0.6" d="M19 24Q18.4 10.4 30 9.4"/>' +
    '<path fill="var(--a-v2)" d="M14 31Q8 46 13 54Q17 59.6 32 59.6Q47 59.6 51 54Q56 46 50 31Z"/>' +
    '<path fill="var(--a-v)" d="M14.8 31.8Q9.4 45.3 13.9 52.5Q17.5 57.5 31 57.5Q44.5 57.5 48.1 52.5Q52.6 45.3 47.2 31.8Z"/>' +
    '<path fill="var(--a-v1)" opacity="0.9" d="M17 34Q13 44 16.6 51Q15 44 20.6 35Z"/>' +
    '<path fill="none" stroke="var(--a-v2)" stroke-width="1.6" opacity="0.6" d="M21 40Q32 44 43 40M19.6 47Q32 51.6 44.6 47"/>' +
    '<path fill="var(--a-y2)" d="M12 32Q12 24.6 21 24.6L43 24.6Q52 24.6 52 32Q52 34.6 49.4 34.6L14.6 34.6Q12 34.6 12 32Z"/>' +
    '<path fill="var(--a-y)" d="M12.8 31.4Q12.8 25.6 21 25.6L43 25.6Q50.6 25.6 50.6 31Q50.6 32.8 48.6 32.8L15 32.8Q12.8 32.8 12.8 31.4Z"/>' +
    '<path fill="var(--a-y1)" opacity="0.9" d="M15 29Q16.6 26.6 21 26.6L30 26.6L29.4 28.4L20 28.4Q17 28.6 15 29Z"/>' +
    '<circle cx="29" cy="21.8" r="4" fill="var(--a-y2)"/><circle cx="28.4" cy="21.2" r="3.5" fill="var(--a-y)"/>' +
    '<ellipse cx="27.6" cy="20.2" rx="1.7" ry="1.1" fill="var(--a-w)"/><circle cx="35.8" cy="21.8" r="4" fill="var(--a-y2)"/>' +
    '<circle cx="35.2" cy="21.2" r="3.5" fill="var(--a-y)"/><ellipse cx="34.4" cy="20.2" rx="1.7" ry="1.1" fill="var(--a-w)"/>',
  dew:
    '<ellipse cx="32" cy="61" rx="22" ry="1.8" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-g2)" d="M6 61Q7 38 1.6 15Q17 32 19 61Z"/>' +
    '<path fill="var(--a-g)" d="M5.9 58.9Q6.8 38.2 1.9 17.5Q15.8 32.8 17.6 58.9Z"/><path fill="var(--a-g2)" d="M37 61Q42 36 62.4 19Q54 40 52 61Z"/>' +
    '<path fill="var(--a-g)" d="M37.5 58.9Q42 36.4 60.4 21.1Q52.8 40 51 58.9Z"/><path fill="var(--a-g2)" d="M20 61Q16 30 30 2.6Q35.4 34 36 61Z"/>' +
    '<path fill="var(--a-g)" d="M20.2 58.1Q16.6 30.2 29.2 5.5Q34.1 33.8 34.6 58.1Z"/>' +
    '<path fill="var(--a-g1)" opacity="0.6" d="M22.6 54Q20.6 32 28.4 10Q25.6 32 26.4 54Z"/><circle cx="30.2" cy="17.3" r="6.4" fill="var(--a-c3)"/>' +
    '<circle cx="29" cy="16" r="5.5" fill="var(--a-c)"/><ellipse cx="30.7" cy="18.7" rx="2.7" ry="1.4" fill="var(--a-c1)" opacity="0.9"/>' +
    '<circle cx="27.2" cy="14.1" r="1.7" fill="var(--a-w)" opacity="0.95"/><circle cx="12.1" cy="37.4" r="5.6" fill="var(--a-c3)"/>' +
    '<circle cx="11.1" cy="36.3" r="4.8" fill="var(--a-c)"/><ellipse cx="12.5" cy="38.6" rx="2.4" ry="1.2" fill="var(--a-c1)" opacity="0.9"/>' +
    '<circle cx="9.5" cy="34.6" r="1.5" fill="var(--a-w)" opacity="0.95"/><circle cx="48.2" cy="38.6" r="7" fill="var(--a-c3)"/>' +
    '<circle cx="47" cy="37.2" r="6" fill="var(--a-c)"/><ellipse cx="48.8" cy="40.1" rx="2.9" ry="1.5" fill="var(--a-c1)" opacity="0.9"/>' +
    '<circle cx="45" cy="35.1" r="1.8" fill="var(--a-w)" opacity="0.95"/><circle cx="29.2" cy="46.2" r="4.6" fill="var(--a-c3)"/>' +
    '<circle cx="28.3" cy="45.3" r="4" fill="var(--a-c)"/><ellipse cx="29.5" cy="47.3" rx="1.9" ry="1" fill="var(--a-c1)" opacity="0.9"/>' +
    '<circle cx="27" cy="43.9" r="1.2" fill="var(--a-w)" opacity="0.95"/>',
  hawk:
    '<ellipse cx="34" cy="61" rx="24" ry="1.8" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-o3)" d="M38 40L54 54Q57 57 54.4 59L50 60L34 47Z"/>' +
    '<path fill="var(--a-o2)" d="M38 40L52.6 53.4Q55 56 53 57.6L49.6 58.4L35 46Z"/>' +
    '<path fill="none" stroke="var(--a-o3)" stroke-width="1.4" opacity="0.7" d="M41 47L50 56M44 45L52.6 53"/>' +
    '<path fill="var(--a-n2)" d="M14 22Q12 10 23 7Q32 5.6 36 13Q46 22 45 36Q44 48 34 50Q24 51 20 42Q16 34 14 22Z"/>' +
    '<path fill="var(--a-n)" d="M14.5 21.7Q12.6 10.6 22.8 7.9Q31 6.6 34.7 13.4Q43.9 21.7 43 34.6Q42.1 45.6 32.9 47.4Q23.7 48.4 20 40.1Q16.3 32.7 14.5 21.7Z"/>' +
    '<path fill="var(--a-m)" d="M17.6 26Q20 38 25.6 45Q31 49 34 44Q30 36 28 26Q24 22 17.6 26Z"/>' +
    '<path fill="none" stroke="var(--a-n2)" stroke-width="1.6" opacity="0.9" d="M21.6 31.2L24.4 31.6M23.6 37L26.8 37.6M28 41.2L31 41.6M26.6 32.6L29.4 33"/>' +
    '<path fill="var(--a-n3)" d="M30 18Q42 17 47 30Q50 42 44 50L41 47L39 51L36 46Q32 36 30 18Z"/>' +
    '<path fill="var(--a-n2)" d="M29.9 18.2Q40.7 17.3 45.2 29Q47.9 39.8 42.5 47L39.8 44.3L38 47.9L35.3 43.4Q31.7 34.4 29.9 18.2Z"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="1.4" opacity="0.7" d="M35 26Q41 30 42 40M33 30Q37 36 38 44"/>' +
    '<path fill="var(--a-n1)" opacity="0.8" d="M16 16Q18 9 25 8.4Q20 11 18.6 16Z"/>' +
    '<path fill="var(--a-m)" d="M13.6 20Q16 25.4 22 26Q26 25 26 22Q20 22.6 16.6 17Z"/>' +
    '<path fill="var(--a-k2)" d="M15 14.6Q9 13.4 6.4 18.4Q5.6 21.6 7.6 23.6Q8 20.6 10.6 20L15.6 21Z"/>' +
    '<path fill="var(--a-e2)" d="M15 15.2Q9.6 14.4 7.2 18.4Q6.8 20.2 7.4 21Q8.6 19 11.2 18.8L15.4 19.6Z"/>' +
    '<path fill="var(--a-y2)" d="M13.6 14.4Q15.8 13.6 17 15.4L16.4 20.4Q14.6 20 13.4 18Z"/><circle cx="21" cy="15" r="2.6" fill="var(--a-k)"/>' +
    '<circle cx="20.2" cy="14.1" r="0.9" fill="var(--a-w)"/><path fill="none" stroke="var(--a-n3)" stroke-width="2" d="M17 11.6Q21 10 25.4 12.4"/>' +
    '<path fill="var(--a-n2)" d="M6 51Q30 48 60 52L60 56Q30 52.6 6 56Z"/><path fill="var(--a-n)" d="M6 51Q30 48 60 52L60 54Q30 50.6 6 54Z"/>' +
    '<path fill="none" stroke="var(--a-n3)" stroke-width="1.4" opacity="0.7" d="M14 53.4L18 52.8M44 52.2L50 52.6"/>' +
    '<path fill="var(--a-y2)" d="M24.6 45L28.4 45L28.6 50.6L24.2 50.6Z"/><path fill="var(--a-y)" d="M24.6 45L27.2 45L27.4 49.6L24.2 49.6Z"/>' +
    '<path fill="none" stroke="var(--a-y3)" stroke-width="1.8" d="M23 51.6Q22 49.6 23.6 49.4M26.4 51.8Q26 49.6 27.4 49.6M29.8 51.6Q30 49.8 28.4 49.4"/>',
  draw:
    '<ellipse cx="32" cy="61" rx="26" ry="1.8" fill="var(--a-k)" opacity="0.1"/><path fill="var(--a-w3)" d="M5 14L50 8L58 54L12 60Z"/>' +
    '<path fill="var(--a-w)" d="M5.8 14.4L48.1 8.8L55.6 52L12.4 57.6Z"/><path fill="var(--a-w2)" opacity="0.7" d="M51.4 13L56.6 52L50.8 52.8Z"/>' +
    '<path fill="none" stroke="var(--a-r)" stroke-width="3.4" d="M11 46Q14 30 21 36Q27 42 25 50Q24 56 30 52Q36 46 33 40Q31 35 37 35"/>' +
    '<path fill="var(--a-r2)" d="M37 35L38.7 26.8L51.7 15.8L58.7 24.1L45.7 35Z"/>' +
    '<path fill="var(--a-r)" d="M37 35L38.7 26.8L51.3 16.2L56.9 23L44.4 33.5Z"/>' +
    '<path fill="var(--a-r1)" opacity="0.8" d="M38.1 30.1L39.2 27.4L51.8 16.8L53.2 18.5L40.6 29.1Z"/>' +
    '<path fill="var(--a-r3)" d="M37.9 27.4L39.5 26.1L46.4 34.4L44.9 35.7Z"/><path fill="var(--a-w2)" d="M41.8 24.2L49 18.2L55.9 26.4L48.7 32.5Z"/>' +
    '<path fill="var(--a-w)" d="M41.8 24.2L49 18.2L54.5 24.7L47.3 30.8Z"/>' +
    '<path fill="none" stroke="var(--a-r2)" stroke-width="1.6" d="M45.2 24.2L49 28.8M48.4 21.5L52.3 26.1"/>',
  seed:
    '<ellipse cx="32" cy="58.6" rx="24" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-k)" d="M10.5 10.5Q19.1 12.5 22.9 19.2Q25.9 27 21.5 29.5Q17.1 32.1 11.8 25.6Q8 18.9 10.5 10.5Z"/>' +
    '<path fill="var(--a-k2)" d="M10.4 10.8Q17.9 12.6 21.3 18.5Q23.9 25.4 20 27.6Q16.2 29.8 11.5 24.1Q8.2 18.2 10.4 10.8Z"/>' +
    '<path fill="none" stroke="var(--a-e1)" stroke-width="1.6" opacity="0.85" d="M10.9 17.6Q12.9 24.3 17.9 29.1M11.3 11.8L21 28.6M16.5 14.4Q21 19.7 22.7 26.3"/>' +
    '<path fill="var(--a-e)" opacity="0.8" d="M11 15.9Q10.4 12.8 11.6 12.4L12.7 21.9Z"/>' +
    '<path fill="var(--a-k)" d="M51.1 8.6Q52.1 17.3 47.1 23.2Q40.9 28.7 36.9 25.4Q33 22.1 37.3 15Q42.3 9.1 51.1 8.6Z"/>' +
    '<path fill="var(--a-k2)" d="M49.4 8.8Q50.3 16.5 45.9 21.7Q40.5 26.5 37 23.6Q33.5 20.7 37.3 14.4Q41.7 9.2 49.4 8.8Z"/>' +
    '<path fill="none" stroke="var(--a-e1)" stroke-width="1.6" opacity="0.85" d="M44.5 11.4Q38.9 15.6 36.1 21.9M50.1 9.8L37.6 24.6M49.4 15.5Q46 21.6 40.4 25.5"/>' +
    '<path fill="var(--a-e)" opacity="0.8" d="M46.2 10.9Q48.8 9.3 49.7 10.3L41.1 14.5Z"/>' +
    '<path fill="var(--a-k)" d="M60.8 45.9Q53.8 51.2 46.2 49.8Q38.3 47.1 39.2 42.1Q40.1 37 48.4 37.2Q56 38.6 60.8 45.9Z"/>' +
    '<path fill="var(--a-k2)" d="M58.7 44.9Q52.5 49.5 45.9 48.3Q38.9 45.9 39.7 41.5Q40.5 37 47.8 37.2Q54.5 38.4 58.7 44.9Z"/>' +
    '<path fill="none" stroke="var(--a-e1)" stroke-width="1.6" opacity="0.85" d="M55.1 41.7Q48.7 38.9 41.8 39.6M59.3 45.6L40.3 42.3M54 48Q47.1 48 40.9 45.1"/>' +
    '<path fill="var(--a-e)" opacity="0.8" d="M56.3 42.8Q59.1 44.3 58.7 45.5L50.7 40.2Z"/>' +
    '<path fill="var(--a-k)" d="M3 47Q8.5 40.1 16.2 39.4Q24.5 39.9 25 45Q25.4 50.1 17.3 52.1Q9.6 52.8 3 47Z"/>' +
    '<path fill="var(--a-k2)" d="M3.5 46.1Q8.4 40 15.1 39.4Q22.4 39.8 22.9 44.3Q23.2 48.8 16.1 50.6Q9.3 51.2 3.5 46.1Z"/>' +
    '<path fill="none" stroke="var(--a-e1)" stroke-width="1.6" opacity="0.85" d="M9.7 49.6Q16.6 50.6 23 48.1M4.6 46.8L23.9 45.1M9.1 43.2Q15.8 41.3 22.5 42.6"/>' +
    '<path fill="var(--a-e)" opacity="0.8" d="M8.2 48.8Q5.1 48.1 5.2 46.8L14.3 49.8Z"/>' +
    '<path fill="var(--a-k)" d="M33.3 20.2Q39.5 28.6 37.9 37.5Q34.7 46.9 28.7 45.8Q22.8 44.7 23 34.9Q24.5 25.9 33.3 20.2Z"/>' +
    '<path fill="var(--a-k2)" d="M32.2 20.9Q37.7 28.3 36.3 36.2Q33.5 44.4 28.2 43.5Q23 42.5 23.2 33.9Q24.5 26 32.2 20.9Z"/>' +
    '<path fill="none" stroke="var(--a-e1)" stroke-width="1.6" opacity="0.85" d="M28.2 27Q24.9 34.6 25.8 42.6M32.9 22L29 44.5M35.7 28.3Q35.8 36.5 32.3 43.8"/>' +
    '<path fill="var(--a-e)" opacity="0.8" d="M29.6 25.5Q31.4 22.2 32.8 22.8L26.5 32.2Z"/>',
  mail:
    '<ellipse cx="32" cy="55.4" rx="27" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-w3)" d="M4 17Q4 12 9 12L55 12Q60 12 60 17L60 48Q60 53 55 53L9 53Q4 53 4 48Z"/>' +
    '<path fill="var(--a-w)" d="M4.8 16.6Q4.8 13 8.6 13L54.6 13Q58.4 13 58.4 16.6L58.4 47.4Q58.4 51 54.6 51L8.6 51Q4.8 51 4.8 47.4Z"/>' +
    '<path fill="var(--a-w2)" opacity="0.9" d="M5 50L26 33L32 37L38 33L59 50Z"/>' +
    '<path fill="var(--a-w3)" opacity="0.8" d="M5 15L32 37.4L59 15L59 17L32 39.6L5 17Z"/>' +
    '<path fill="var(--a-w2)" opacity="0.6" d="M5.6 15.6L32 36.4L58.4 15.6L58 14.4Q57 13 54.6 13L8.6 13Q6.4 13 5.6 15.6Z"/>' +
    '<path fill="var(--a-b2)" d="M44 17L54 17L54 28L44 28Z"/><path fill="var(--a-b)" d="M44 17L53 17L53 27L44 27Z"/>' +
    '<path fill="var(--a-b1)" opacity="0.8" d="M46 19L51 19L51 25L46 25Z"/><circle cx="32.4" cy="37.4" r="5" fill="var(--a-r2)"/>' +
    '<circle cx="32" cy="37" r="4.2" fill="var(--a-r)"/><path fill="var(--a-r1)" opacity="0.9" d="M29.4 35Q31 33.4 33 33.6Q30.6 34.6 30 36.6Z"/>',
});
/* ---------- object art: the emoji a young child still met most (EMOJI-12, BEST-APP roadmap 12; DESIGN_SYSTEM.md section 6.5) ----------
   docs/drafts/AUDIO12.md part B ranks the emoji still shown where the app otherwise draws. The two most seen: the sticker won at the
   end of every round (and the sticker book), and the Pre-K reading world's syllable pictures (ABC Beach, Clap the Syllables), which
   are nearly the same set. These thirteen are drawn so both show a drawing:
   octopus, penguin, dinosaur, strawberry, castle, volcano, ladybug, pumpkin, doughnut, guitar, trumpet and whale (syllable and
   picture words, Discover's Nature Trail, and 12 of the 48 stickers), and crayon (Kindergarten math's story problems, where every
   question showed the crayon emoji, and the coins stop's toy shop).
   The art name is the word, so picFor(word, emoji) shows the drawing wherever the content asks for it; the stickers find theirs
   through STK_ART (src/js/05-pets.js). Same rules and limits as sets A to D: 64x64 grid, light from the top left, only var(--a-x)
   roles from src/css/21-art.css, <path>/<circle>/<ellipse>/<rect> only, up to 2,500 bytes and 40 elements each. Plain data, read only
   inside functions (A11). tools/test.js "object art EMOJI-12" checks them. Review sheet: docs/drafts/EMOJI12.png. */
Object.assign(ART, {
  octopus:
    '<ellipse cx="32" cy="60.4" rx="24" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-v2)" d="M18 34Q9 40 6 48Q4 55 10 55Q8 50 13 46Q18 42 22 39Z"/>' +
    '<path fill="var(--a-v2)" d="M46 34Q55 40 58 48Q60 55 54 55Q56 50 51 46Q46 42 42 39Z"/>' +
    '<path fill="var(--a-v2)" d="M23 38Q19 46 18 52Q17.5 59 23 58Q20.5 54 23.5 49Q26 44 28.5 40Z"/>' +
    '<path fill="var(--a-v2)" d="M41 38Q45 46 46 52Q46.5 59 41 58Q43.5 54 40.5 49Q38 44 35.5 40Z"/>' +
    '<path fill="var(--a-v)" d="M28.5 39Q27 48 29.5 55Q31 60 34.5 59Q31.5 55 33 48Q34 43 35 39Z"/>' +
    '<path fill="var(--a-v)" d="M17.5 34.6Q10 40.4 7.6 47.6Q6.6 52.6 9.6 53.2Q9 49 13.4 45Q17.6 41.4 21.6 39Z"/>' +
    '<path fill="var(--a-v)" d="M23.4 38.4Q20.2 46 19.6 51.6Q19.4 56.6 22.4 56.6Q20.6 52.6 23.4 48.4Q25.6 44 27.8 40.2Z"/>' +
    '<path fill="var(--a-v)" d="M40.6 38.4Q43.8 46 44.4 51.6Q44.6 56.6 41.6 56.6Q43.4 52.6 40.6 48.4Q38.4 44 36.2 40.2Z"/>' +
    '<path fill="var(--a-v)" d="M46.5 34.6Q54 40.4 56.4 47.6Q57.4 52.6 54.4 53.2Q55 49 50.6 45Q46.4 41.4 42.4 39Z"/>' +
    '<ellipse cx="32" cy="24.6" rx="18" ry="17" fill="var(--a-v2)"/>' +
    '<path fill="var(--a-v)" d="M14.6 25Q14.6 8.4 31.4 8.4Q48 8.4 48.6 24.4Q48.6 38 32 39.6Q14.6 38.6 14.6 25Z"/>' +
    '<ellipse cx="23.6" cy="15.4" rx="5" ry="2.6" fill="var(--a-v1)" transform="rotate(-30 23.6 15.4)"/>' +
    '<ellipse cx="20.6" cy="14.6" rx="1.8" ry="1" fill="var(--a-w)" opacity="0.7" transform="rotate(-30 20.6 14.6)"/>' +
    '<ellipse cx="25.4" cy="26" rx="4" ry="4.6" fill="var(--a-w)"/><ellipse cx="38.6" cy="26" rx="4" ry="4.6" fill="var(--a-w)"/>' +
    '<circle cx="26.2" cy="27" r="2.4" fill="var(--a-k)"/><circle cx="39.4" cy="27" r="2.4" fill="var(--a-k)"/>' +
    '<circle cx="25.4" cy="26" r="0.9" fill="var(--a-w)"/><circle cx="38.6" cy="26" r="0.9" fill="var(--a-w)"/>' +
    '<path fill="none" stroke="var(--a-v3)" stroke-width="1.6" d="M28.6 33.4Q32 36 35.4 33.4"/>' +
    '<ellipse cx="20.6" cy="32" rx="2.4" ry="1.4" fill="var(--a-p)" opacity="0.6"/><ellipse cx="43.4" cy="32" rx="2.4" ry="1.4" fill="var(--a-p)" opacity="0.6"/>' +
    '<circle cx="11.4" cy="47.4" r="1.2" fill="var(--a-v1)"/><circle cx="21.6" cy="50" r="1.2" fill="var(--a-v1)"/>' +
    '<circle cx="31.4" cy="50.6" r="1.2" fill="var(--a-v1)"/><circle cx="42.4" cy="50" r="1.2" fill="var(--a-v1)"/><circle cx="52.6" cy="47.4" r="1.2" fill="var(--a-v1)"/>',
  penguin:
    '<ellipse cx="32" cy="60.6" rx="18" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<ellipse cx="25" cy="58.6" rx="6" ry="2.6" fill="var(--a-o2)"/><ellipse cx="39" cy="58.6" rx="6" ry="2.6" fill="var(--a-o2)"/>' +
    '<ellipse cx="24.6" cy="58" rx="5" ry="2" fill="var(--a-o)"/><ellipse cx="38.6" cy="58" rx="5" ry="2" fill="var(--a-o)"/>' +
    '<path fill="var(--a-k)" d="M32 4Q15 4 13.6 24Q12 40 15 50Q19 58.6 32 58.6Q45 58.6 49 50Q52 40 50.4 24Q49 4 32 4Z"/>' +
    '<path fill="var(--a-k2)" d="M31 5Q17 5.6 15.4 23Q15.6 12 31 6.6Z"/>' +
    '<path fill="var(--a-k)" d="M14.6 30Q6 38 5.6 47Q10 46 16.4 40Z"/><path fill="var(--a-k)" d="M49.4 30Q58 38 58.4 47Q54 46 47.6 40Z"/>' +
    '<path fill="var(--a-w2)" d="M32 20Q20.6 20 20 36Q19.6 50 23.6 54Q27 57 32 57Q37 57 40.4 54Q44.4 50 44 36Q43.4 20 32 20Z"/>' +
    '<path fill="var(--a-w)" d="M31 20.4Q21.6 21 21 36Q20.8 48 24 52.6Q27 55.4 31 55.6Z"/>' +
    '<ellipse cx="25" cy="17.6" rx="5.2" ry="5.6" fill="var(--a-w)"/><ellipse cx="39" cy="17.6" rx="5.2" ry="5.6" fill="var(--a-w)"/>' +
    '<circle cx="26" cy="18" r="2.6" fill="var(--a-k)"/><circle cx="38" cy="18" r="2.6" fill="var(--a-k)"/>' +
    '<circle cx="25.2" cy="17" r="1" fill="var(--a-w)"/><circle cx="37.2" cy="17" r="1" fill="var(--a-w)"/>' +
    '<path fill="var(--a-o2)" d="M27 24Q32 22.4 37 24L32 30Z"/><path fill="var(--a-o)" d="M27 24Q32 22.4 37 24Q32 25.6 27 24Z"/>' +
    '<ellipse cx="21.4" cy="26.4" rx="2.4" ry="1.4" fill="var(--a-p)" opacity="0.6"/><ellipse cx="42.6" cy="26.4" rx="2.4" ry="1.4" fill="var(--a-p)" opacity="0.6"/>',
  dinosaur:
    '<ellipse cx="33" cy="60.6" rx="25" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-g2)" d="M27 44Q20 50 12 52Q4 53.6 3 50Q10 50 15 44Q20 38 24 36Z"/>' +
    '<rect x="23" y="46" width="7" height="13" rx="3" fill="var(--a-g2)"/><rect x="36" y="46" width="7" height="13" rx="3" fill="var(--a-g2)"/>' +
    '<path fill="var(--a-g)" d="M26.4 44Q20 49 12.6 50.8Q6 51.8 4.6 50Q11 49 15.4 43.4Q19.6 38 23.4 36.4Z"/>' +
    '<path fill="var(--a-g)" d="M22 36Q22 26 31 24Q38 22.6 40 18L50 26Q49 32 46 36Q47 50 36 52Q22 52 22 36Z"/>' +
    '<rect x="25" y="47" width="6" height="12" rx="2.6" fill="var(--a-g)"/><rect x="38" y="47" width="6" height="12" rx="2.6" fill="var(--a-g)"/>' +
    '<path fill="var(--a-y1)" d="M38 34Q44 36 42 44Q39 50 33 50Q36 44 34 38Z"/>' +
    '<path fill="var(--a-g2)" d="M37 6Q46 3 56 7Q61 9.6 60.6 15Q60 21 54 22Q48 23.4 42 23Q37 22 35.4 16Q34.6 9 37 6Z"/>' +
    '<path fill="var(--a-g)" d="M37.4 6.6Q46 3.6 55.4 7.4Q59.6 9.8 59.2 14.6Q58.6 19.6 53.4 20.6Q47.8 21.8 42.2 21.4Q38 20.6 36.6 15.4Q35.8 9.4 37.4 6.6Z"/>' +
    '<path fill="none" stroke="var(--a-g3)" stroke-width="1.4" d="M47 17.6Q53 19 58.6 16"/>' +
    '<path fill="var(--a-w)" d="M50 18.4L51.4 20.8L52.8 18.6ZM54.4 18.2L55.6 20.2L56.8 17.8Z"/>' +
    '<ellipse cx="43.4" cy="11" rx="2.8" ry="3.2" fill="var(--a-w)"/><circle cx="44" cy="11.4" r="1.8" fill="var(--a-k)"/><circle cx="43.4" cy="10.6" r="0.7" fill="var(--a-w)"/>' +
    '<circle cx="56.4" cy="10.4" r="0.9" fill="var(--a-g3)"/>' +
    '<path fill="var(--a-g2)" d="M41 28Q46 30 48 34L45 34.6Q43 31.6 40 31Z"/>' +
    '<path fill="var(--a-o)" d="M30 24.6L33 19L35.4 23.6ZM22.6 30L24 24L27.6 27.4ZM17.6 39.4L17 33.6L21.4 35.4Z"/>' +
    '<ellipse cx="29" cy="31" rx="4.4" ry="2.2" fill="var(--a-g1)" opacity="0.8" transform="rotate(-30 29 31)"/>' +
    '<ellipse cx="40.4" cy="8.6" rx="2.2" ry="1.2" fill="var(--a-w)" opacity="0.5" transform="rotate(-20 40.4 8.6)"/>',
  strawberry:
    '<ellipse cx="32" cy="60.4" rx="16" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-r2)" d="M32 58Q21 56 15 44Q10 32 15 24Q21 17 32 19Q43 17 49 24Q54 32 49 44Q43 56 32 58Z"/>' +
    '<path fill="var(--a-r)" d="M31 56Q21 54 16 43.4Q11.6 32.4 16 25Q21.4 18.6 31.6 20.4Q41.6 18.6 47 24.4Q51.4 31 47.4 42Q42 53.6 31 56Z"/>' +
    '<ellipse cx="22" cy="30" rx="4.6" ry="2.4" fill="var(--a-r1)" opacity="0.8" transform="rotate(-50 22 30)"/>' +
    '<ellipse cx="20.6" cy="28" rx="1.6" ry="0.9" fill="var(--a-w)" opacity="0.7" transform="rotate(-50 20.6 28)"/>' +
    '<path fill="var(--a-y)" d="M24 36L25 38.6L23.2 39ZM32 30L33 32.6L31.2 33ZM40 36L41 38.6L39.2 39ZM28 45L29 47.6L27.2 48ZM36 45L37 47.6L35.2 48ZM32 52L33 54.4L31.2 54.6ZM40.4 27L41.4 29.6L39.6 30ZM44 44L44.6 46.6L42.8 46.4ZM20 44L21.4 46.4L19.6 46.8Z"/>' +
    '<path fill="var(--a-g2)" d="M32 23Q24 26 17 22Q22 19 27 19Q22 15 24 12Q29 15 32 18Q35 15 40 12Q42 15 37 19Q42 19 47 22Q40 26 32 23Z"/>' +
    '<path fill="var(--a-g)" d="M32 21.6Q25 24.4 19 21.6Q23 19.6 28 18.6Q24 15.4 25.2 13.2Q29.4 15.6 32 17.6Q34.6 15.6 38.8 13.2Q40 15.4 36 18.6Q41 19.6 45 21.6Q39 24.4 32 21.6Z"/>' +
    '<path fill="var(--a-g2)" d="M31 18L30.4 6Q32.4 5.2 33.6 6L33 18Z"/><path fill="var(--a-g1)" d="M31 18L30.6 6.4Q31.6 6 32 6.2L32.2 18Z"/>',
  castle:
    '<ellipse cx="32" cy="60.6" rx="28" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-r2)" d="M22 14L28 4L34 14Z"/><path fill="var(--a-r)" d="M22 14L28 4L28 14Z"/>' +
    '<rect x="27.4" y="0.6" width="1.2" height="4" fill="var(--a-k2)"/><path fill="var(--a-r)" d="M28.6 0.8L33.6 2.4L28.6 4Z"/>' +
    '<rect x="22" y="14" width="12" height="20" fill="var(--a-e2)"/><rect x="22" y="14" width="7" height="20" fill="var(--a-e1)"/>' +
    '<path fill="var(--a-b2)" d="M4 26L10 15L16 26Z"/><path fill="var(--a-b)" d="M4 26L10 15L10 26Z"/>' +
    '<path fill="var(--a-b2)" d="M48 26L54 15L60 26Z"/><path fill="var(--a-b)" d="M48 26L54 15L54 26Z"/>' +
    '<rect x="5" y="26" width="10" height="33" fill="var(--a-e2)"/><rect x="5" y="26" width="6" height="33" fill="var(--a-e1)"/>' +
    '<rect x="49" y="26" width="10" height="33" fill="var(--a-e2)"/><rect x="49" y="26" width="6" height="33" fill="var(--a-e1)"/>' +
    '<path fill="var(--a-e2)" d="M15 30H18V27H22V30H26V27H30V30H34V27H38V30H42V27H46V30H49V59H15Z"/>' +
    '<path fill="var(--a-e1)" d="M15 30H18V27H22V30H26V27H30V30H32V59H15Z"/>' +
    '<path fill="var(--a-n2)" d="M25 59V48Q25 41 32 41Q39 41 39 48V59Z"/><path fill="var(--a-n)" d="M27 59V48.4Q27 43.6 32 43.4Q37 43.6 37 48.4V59Z"/>' +
    '<path fill="none" stroke="var(--a-n2)" stroke-width="1.2" d="M32 43.6V59"/>' +
    '<path fill="var(--a-b3)" d="M8 38Q8 34.6 10 34.6Q12 34.6 12 38V42H8ZM52 38Q52 34.6 54 34.6Q56 34.6 56 38V42H52ZM26 22Q26 19 28 19Q30 19 30 22V26H26ZM19 36Q19 33 21 33Q23 33 23 36V39H19ZM41 36Q41 33 43 33Q45 33 45 36V39H41Z"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="1" opacity="0.6" d="M15 47H24M40 47H49M5 48H15M49 50H59M15 54H25"/>' +
    '<rect x="6" y="27" width="2" height="31" fill="var(--a-w)" opacity="0.5"/>',
  volcano:
    '<ellipse cx="32" cy="60.6" rx="29" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-n2)" d="M2 59L22 22Q32 18 42 22L62 59Z"/>' +
    '<path fill="var(--a-n)" d="M2 59L22 22Q27 20.4 31 20.6L24 59Z"/>' +
    '<path fill="var(--a-n1)" d="M21.6 23.6L12 41.6Q15 40 18.6 36Z" opacity="0.7"/>' +
    '<path fill="var(--a-r)" d="M22 22Q32 18 42 22Q40 25 38 24Q37 30 34 34Q33 28 31 26Q29 30 27.6 30Q27 25 25 24.6Q23.6 25 22 22Z"/>' +
    '<path fill="var(--a-o)" d="M24 22.6Q32 19.6 40 22.6Q38 23.6 36.4 23Q35.6 27 34 29Q33 25 31 24Q29.6 26 28.4 26Q28 23.6 26 23.4Z"/>' +
    '<path fill="var(--a-r)" d="M38 24Q41 34 44 40Q45 44 42 44Q40 38 37 30Z"/>' +
    '<path fill="var(--a-o)" d="M38.4 26Q40.4 33 42.6 38.4Q43 41 41.6 41Q39.8 36 38 30Z"/>' +
    '<circle cx="24" cy="12" r="6" fill="var(--a-e)"/><circle cx="33" cy="9" r="7" fill="var(--a-e)"/><circle cx="42" cy="12.6" r="5.4" fill="var(--a-e)"/>' +
    '<circle cx="31" cy="15.4" r="5" fill="var(--a-e)"/>' +
    '<circle cx="23" cy="11" r="4.6" fill="var(--a-e1)"/><circle cx="31.6" cy="7.6" r="5.4" fill="var(--a-e1)"/>' +
    '<circle cx="30.4" cy="5.6" r="1.8" fill="var(--a-w)" opacity="0.7"/>' +
    '<path fill="var(--a-y)" d="M29 20.4L31 16L33 20Z"/>' +
    '<path fill="var(--a-g2)" d="M2 59Q8 53 14 55Q20 52 26 56Q32 53 38 56Q46 52 52 55Q58 53 62 59Z"/>' +
    '<path fill="var(--a-g)" d="M2 59Q8 54.6 14 56.6Q20 54 26 57.4Q32 55 38 57.4Q46 54 52 56.6Q58 55 62 59Z"/>',
  ladybug:
    '<ellipse cx="32" cy="60.4" rx="22" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="2.2" d="M14 34L6 30M13 44L5 46M16 52L10 58M50 34L58 30M51 44L59 46M48 52L54 58"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="1.8" d="M26 12Q22 5 17 5M38 12Q42 5 47 5"/>' +
    '<circle cx="17" cy="5" r="2.2" fill="var(--a-k)"/><circle cx="47" cy="5" r="2.2" fill="var(--a-k)"/>' +
    '<ellipse cx="32" cy="18" rx="12" ry="9" fill="var(--a-k)"/>' +
    '<ellipse cx="27" cy="16.6" rx="2.6" ry="3" fill="var(--a-w)"/><ellipse cx="37" cy="16.6" rx="2.6" ry="3" fill="var(--a-w)"/>' +
    '<circle cx="27.6" cy="17.2" r="1.5" fill="var(--a-k)"/><circle cx="37.6" cy="17.2" r="1.5" fill="var(--a-k)"/>' +
    '<path fill="none" stroke="var(--a-w)" stroke-width="1.2" d="M29.6 21.6Q32 23.4 34.4 21.6"/>' +
    '<ellipse cx="32" cy="39" rx="21" ry="20" fill="var(--a-r2)"/>' +
    '<path fill="var(--a-r)" d="M31 21Q13 21 12 38Q12.4 54 31 58Z"/><path fill="var(--a-r)" d="M33 21Q51 21 51.6 37Q51 54 33 58Z"/>' +
    '<path fill="none" stroke="var(--a-k)" stroke-width="2" d="M32 20V59"/>' +
    '<circle cx="21" cy="32" r="4" fill="var(--a-k)"/><circle cx="43" cy="32" r="4" fill="var(--a-k)"/>' +
    '<circle cx="20" cy="46" r="3.6" fill="var(--a-k)"/><circle cx="44" cy="46" r="3.6" fill="var(--a-k)"/>' +
    '<circle cx="28" cy="52" r="2.6" fill="var(--a-k)"/><circle cx="36" cy="52" r="2.6" fill="var(--a-k)"/>' +
    '<ellipse cx="19" cy="25.6" rx="4.4" ry="2" fill="var(--a-w)" opacity="0.55" transform="rotate(-35 19 25.6)"/>',
  pumpkin:
    '<ellipse cx="32" cy="60.4" rx="26" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<ellipse cx="18" cy="39" rx="13" ry="18" fill="var(--a-o2)"/><ellipse cx="46" cy="39" rx="13" ry="18" fill="var(--a-o2)"/>' +
    '<ellipse cx="17.4" cy="38.4" rx="11.6" ry="16.8" fill="var(--a-o)"/><ellipse cx="45.4" cy="38.4" rx="11.6" ry="16.8" fill="var(--a-o)"/>' +
    '<ellipse cx="32" cy="39" rx="12" ry="19" fill="var(--a-o2)"/><ellipse cx="31.2" cy="38.4" rx="10.4" ry="17.8" fill="var(--a-o)"/>' +
    '<ellipse cx="27" cy="30" rx="2.6" ry="7" fill="var(--a-o1)" opacity="0.8"/>' +
    '<ellipse cx="12" cy="32" rx="2.2" ry="6" fill="var(--a-o1)" opacity="0.8" transform="rotate(12 12 32)"/>' +
    '<ellipse cx="11" cy="28.6" rx="1" ry="2.4" fill="var(--a-w)" opacity="0.6" transform="rotate(12 11 28.6)"/>' +
    '<path fill="var(--a-n2)" d="M29 22Q28.6 14 31 8Q34 6.6 36 8.6Q33.4 14 34.6 22Z"/>' +
    '<path fill="var(--a-n1)" d="M29.6 21Q29.4 14 31.4 9Q33 8.4 33.8 9Q31.6 14 32 21Z"/>' +
    '<path fill="var(--a-g)" d="M35 13Q42 8 49 11Q46 17 38 16Z"/><path fill="none" stroke="var(--a-g2)" stroke-width="1.2" d="M37 14.6Q43 12.4 47 11.6"/>' +
    '<path fill="none" stroke="var(--a-g2)" stroke-width="1.4" d="M28 16Q22 14 22 9Q22 6 25 6.6"/>',
  doughnut:
    '<ellipse cx="32" cy="58" rx="26" ry="3" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-t2)" d="M4 36Q4 20 32 20Q60 20 60 36Q60 54 32 54Q4 54 4 36ZM24 36Q24 40 32 40Q40 40 40 36Q40 32 32 32Q24 32 24 36Z"/>' +
    '<path fill="var(--a-t)" d="M5 34Q5 19 32 19Q59 19 59 34Q59 50 32 50Q5 50 5 34ZM24 34.4Q24 38.4 32 38.4Q40 38.4 40 34.4Q40 30.4 32 30.4Q24 30.4 24 34.4Z"/>' +
    '<path fill="var(--a-p2)" d="M8 32Q7 20 32 20Q57 20 56 32Q56.6 36 53 37Q50 40 46 37.6Q43 41 39 38Q40 36 40 34.4Q40 30.4 32 30.4Q24 30.4 24 34.4Q24 36 25 38Q21 41 18 37.6Q14 40 11 37Q7.4 36 8 32Z"/>' +
    '<path fill="var(--a-p)" d="M9 31Q8.6 21.4 32 21.4Q55.4 21.4 55 31Q55 34.4 52 35.4Q49.4 37.6 46 35.6Q43 38.6 39.4 36.4Q40 35.4 40 34.4Q40 29.6 32 29.4Q24 29.6 24 34.4Q24 35.4 24.6 36.4Q21 38.6 18 35.6Q14.6 37.6 12 35.4Q9 34.4 9 31Z"/>' +
    '<path fill="var(--a-t3)" d="M25 34.6Q25 32 32 31.6Q39 32 39 34.6Q36 33 32 33Q28 33 25 34.6Z"/>' +
    '<ellipse cx="17" cy="25" rx="5" ry="1.8" fill="var(--a-w)" opacity="0.55" transform="rotate(-12 17 25)"/>' +
    '<path fill="var(--a-y)" d="M14 28.4H18V30H14Z" transform="rotate(-30 16 29.2)"/><path fill="var(--a-b)" d="M22 24H26V25.6H22Z" transform="rotate(20 24 24.8)"/>' +
    '<path fill="var(--a-g)" d="M37 24H41V25.6H37Z" transform="rotate(-20 39 24.8)"/><path fill="var(--a-w)" d="M46 27H50V28.6H46Z" transform="rotate(40 48 27.8)"/>' +
    '<path fill="var(--a-y)" d="M44 32.6H48V34.2H44Z" transform="rotate(10 46 33.4)"/><path fill="var(--a-b)" d="M30 25.4H34V27H30Z" transform="rotate(-50 32 26.2)"/>' +
    '<path fill="var(--a-v)" d="M16 33H20V34.6H16Z" transform="rotate(25 18 33.8)"/><path fill="var(--a-g)" d="M50 31H54V32.6H50Z" transform="rotate(-35 52 31.8)"/>',
  guitar:
    '<ellipse cx="26" cy="61" rx="18" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-n3)" d="M47.6 4.6L56.6 3L60.4 7L58.6 16L52.6 13Z"/>' +
    '<path fill="var(--a-n2)" d="M48.6 5.4L56 4.2L59 7.4L57.6 14.4L52.8 12Z"/>' +
    '<circle cx="51" cy="6" r="1.4" fill="var(--a-e1)"/><circle cx="58.4" cy="10.6" r="1.4" fill="var(--a-e1)"/><circle cx="55" cy="4" r="1.2" fill="var(--a-e1)"/>' +
    '<path fill="var(--a-n3)" d="M49.6 11.6L52.4 14.4L33.4 33.4L30.6 30.6Z"/><path fill="var(--a-n2)" d="M49.6 11.6L51 13L32 32L30.6 30.6Z"/>' +
    '<path fill="var(--a-o2)" d="M36.4 30Q40 36 36 41Q33 43.6 33 48Q32 58 22 59Q11 60 7 54Q2 46 8 40Q12 36 16 36Q20 35.6 22.6 31Q28 25.6 36.4 30Z"/>' +
    '<path fill="var(--a-o)" d="M35.2 30.8Q38.2 36 34.6 40.6Q32 43.2 31.8 47.6Q31 56.4 22 57.4Q12.4 58.2 8.6 53.2Q4.2 46 9 41Q12.6 37.6 16.4 37.6Q20.6 37 23.4 32.4Q28.4 27.4 35.2 30.8Z"/>' +
    '<ellipse cx="14" cy="45" rx="4" ry="2" fill="var(--a-o1)" opacity="0.8" transform="rotate(-40 14 45)"/>' +
    '<circle cx="24.6" cy="40.6" r="4.6" fill="var(--a-n3)"/><circle cx="24.6" cy="40.6" r="3.4" fill="var(--a-k)"/>' +
    '<path fill="var(--a-n3)" d="M14.6 49.6L18.4 53.4L21.6 50.2L17.8 46.4Z"/>' +
    '<path fill="none" stroke="var(--a-w3)" stroke-width="0.6" d="M17 49.4L51 15.4M18.4 50.8L52.4 16.8"/>' +
    '<path fill="none" stroke="var(--a-y2)" stroke-width="0.8" d="M45.6 15.6L48.4 18.4M42.6 18.6L45.4 21.4M39.6 21.6L42.4 24.4"/>',
  trumpet:
    '<ellipse cx="32" cy="58" rx="27" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-y2)" d="M4 34H40L58 20V54L40 40H4Z"/>' +
    '<path fill="var(--a-y)" d="M4 34H40L57 21.4V36L40 37H4Z"/>' +
    '<ellipse cx="58" cy="37" rx="3.6" ry="17" fill="var(--a-y2)"/><ellipse cx="57.6" cy="37" rx="2.6" ry="15.6" fill="var(--a-y3)"/>' +
    '<ellipse cx="58.4" cy="37" rx="1.4" ry="12" fill="var(--a-o2)" opacity="0.6"/>' +
    '<rect x="2" y="33" width="5" height="8" rx="1.6" fill="var(--a-y2)"/><rect x="2" y="33" width="5" height="4" rx="1.6" fill="var(--a-y1)"/>' +
    '<path fill="none" stroke="var(--a-y2)" stroke-width="3" d="M14 40Q14 50 24 50Q34 50 34 40"/>' +
    '<path fill="none" stroke="var(--a-y)" stroke-width="1.6" d="M14.6 40.6Q14.6 48.6 24 48.6Q33.4 48.6 33.4 40.6"/>' +
    '<rect x="17" y="23" width="3.4" height="11" fill="var(--a-y2)"/><rect x="22.4" y="23" width="3.4" height="11" fill="var(--a-y2)"/><rect x="27.8" y="23" width="3.4" height="11" fill="var(--a-y2)"/>' +
    '<rect x="17" y="23" width="1.6" height="11" fill="var(--a-y1)"/><rect x="22.4" y="23" width="1.6" height="11" fill="var(--a-y1)"/><rect x="27.8" y="23" width="1.6" height="11" fill="var(--a-y1)"/>' +
    '<ellipse cx="18.7" cy="22" rx="3" ry="1.6" fill="var(--a-e1)"/><ellipse cx="24.1" cy="22" rx="3" ry="1.6" fill="var(--a-e1)"/><ellipse cx="29.5" cy="22" rx="3" ry="1.6" fill="var(--a-e1)"/>' +
    '<rect x="9" y="34.6" width="28" height="1.4" rx="0.7" fill="var(--a-w)" opacity="0.6"/>',
  whale:
    '<ellipse cx="32" cy="60.4" rx="26" ry="2" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-b2)" d="M48 38Q55 30 58 22Q62 24 61 30Q63 32 62 36Q58 36 54 38Q54 44 50 48Z"/>' +
    '<path fill="var(--a-b2)" d="M4 40Q3 22 24 21Q42 20 50 36Q54 46 46 52Q36 58 22 57Q5 55 4 40Z"/>' +
    '<path fill="var(--a-b)" d="M5 39Q4.6 23 24 22.4Q40.6 21.6 48.4 36Q52 44.4 45 49.6Q36 55 22 55Q6.4 53.4 5 39Z"/>' +
    '<path fill="var(--a-b)" d="M49 37Q55.4 30 58 23.6Q60.6 25.4 59.8 30Q61.6 32 61 35Q57.6 35 53 37.4Z"/>' +
    '<path fill="var(--a-w2)" d="M6 44Q16 47 30 46Q42 45 49.6 40Q50 47 44 51Q35 55.6 22 55Q9 54 6 44Z"/>' +
    '<path fill="none" stroke="var(--a-b3)" stroke-width="1" opacity="0.5" d="M14 48.4H42M18 51.6H38"/>' +
    '<path fill="var(--a-b2)" d="M26 46Q30 52 25 56Q21 52 23 46Z"/>' +
    '<ellipse cx="14" cy="36" rx="2.6" ry="3" fill="var(--a-k)"/><circle cx="13.2" cy="35" r="1" fill="var(--a-w)"/>' +
    '<path fill="none" stroke="var(--a-b3)" stroke-width="1.4" d="M5.4 41.6Q10 44 15 42"/>' +
    '<ellipse cx="18.4" cy="41" rx="2.4" ry="1.4" fill="var(--a-p)" opacity="0.6"/>' +
    '<ellipse cx="16" cy="27" rx="6" ry="2.4" fill="var(--a-b1)" opacity="0.8" transform="rotate(-15 16 27)"/>' +
    '<path fill="none" stroke="var(--a-c)" stroke-width="2" d="M24 20Q24 14 21 9M24 20Q24 13 27 9M24 20V10"/>' +
    '<circle cx="20.6" cy="8.4" r="2" fill="var(--a-c1)"/><circle cx="27.4" cy="8.4" r="2" fill="var(--a-c1)"/><circle cx="24" cy="8" r="2.2" fill="var(--a-c1)"/>',
  crayon:
    '<ellipse cx="30" cy="58" rx="20" ry="2.2" fill="var(--a-k)" opacity="0.1"/>' +
    '<rect x="13" y="24" width="43" height="16" rx="2.4" fill="var(--a-r2)" transform="rotate(-45 32 32)"/>' +
    '<rect x="13" y="24" width="43" height="10" rx="2.4" fill="var(--a-r)" transform="rotate(-45 32 32)"/>' +
    '<path fill="var(--a-r3)" d="M14 26L2 32L14 38Z" transform="rotate(-45 32 32)"/><path fill="var(--a-r2)" d="M14 26L2 32H14Z" transform="rotate(-45 32 32)"/>' +
    '<path fill="var(--a-r3)" d="M5.4 30.4L2 32L5.4 33.6Z" transform="rotate(-45 32 32)"/>' +
    '<rect x="21" y="24" width="27" height="16" fill="var(--a-r1)" transform="rotate(-45 32 32)"/>' +
    '<rect x="21" y="24" width="27" height="6" fill="var(--a-w)" opacity="0.35" transform="rotate(-45 32 32)"/>' +
    '<rect x="23" y="24" width="2.4" height="16" fill="var(--a-r3)" transform="rotate(-45 32 32)"/><rect x="43.6" y="24" width="2.4" height="16" fill="var(--a-r3)" transform="rotate(-45 32 32)"/>' +
    '<rect x="49" y="26" width="5" height="2.4" rx="1.2" fill="var(--a-w)" opacity="0.5" transform="rotate(-45 32 32)"/>' +
    '<rect x="15" y="26" width="5" height="2" rx="1" fill="var(--a-w)" opacity="0.5" transform="rotate(-45 32 32)"/>'
});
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
/* Comprehension passages (P2-25: 2nd grade). Format and how to add a grade: header of src/js/37-comp.js.
   Fiction (type 'f') is the comp skill, level 3; nonfiction (type 'n') is the info skill, level 1. Original text, no brands, no real people.
   Append new grades below; never reorder or insert (saved review items remember a passage by its position). */

// ---- grade 2: 60-90 words, 5 questions: detail, sequence, vocabulary, main idea, inference ----
COMPSPEC[2]={words:[60,90],sent:11,maxSent:15,fk:3.5,need:['detail','sequence','vocab','main','infer']};
compAdd([
{id:'g2f01',g:2,type:'f',title:'The Lost Kite',text:[
  'Mia had a red kite with a long tail.',
  'One windy day, she ran to the park to fly it.',
  'The wind pulled hard, and the string slipped from her hand.',
  'The kite floated up over the trees.',
  'Mia felt sad and tried to follow it.',
  'Then she saw her friend Sam at the gate, holding the kite.',
  '"It landed on my fence," he said.',
  'Mia gave him a big hug, and they flew the kite together.'],
 qs:[
  {t:'detail',q:'What color was Mia\'s kite?',a:'red',d:['blue','green','yellow'],ev:[0]},
  {t:'sequence',q:'What happened right after the string slipped from Mia\'s hand?',a:'The kite floated over the trees',
   d:['Sam gave her a big hug at the gate','Mia flew the kite with Sam','Mia ran home to rest'],ev:[2,3]},
  {t:'vocab',q:'In this story, "floated" means...',a:'drifted through the air',d:['fell down fast','broke into bits','got very wet'],ev:[3]},
  {t:'main',q:'What is "The Lost Kite" mostly about?',a:'Mia loses her kite and gets it back',
   d:['Mia builds a brand new kite','Sam wins a kite contest at the park','A storm breaks the kite in two'],ev:[2,3,5,7]},
  {t:'infer',q:'How did Mia feel when she saw Sam with the kite?',a:'happy and thankful',d:['cross and upset','bored and a little sleepy','scared and shy'],ev:[5,7]}]},

{id:'g2f02',g:2,type:'f',title:'Ben and the Big Rain',text:[
  'Ben wanted to play ball outside.',
  'But dark clouds filled the sky, and rain began to fall.',
  'Ben sat by the window and frowned.',
  '"Why not splash instead?" asked Dad.',
  'Ben put on his boots and a yellow coat.',
  'He jumped in every puddle he could find.',
  'Water sprayed up high, and Ben laughed out loud.',
  'When he came in, he said, "Rain is not so bad!"'],
 qs:[
  {t:'detail',q:'What did Ben put on before he went out?',a:'boots and a yellow coat',d:['a blue hat, gloves and a scarf','a swim suit and fins','shorts and sandals'],ev:[4]},
  {t:'sequence',q:'What did Ben do before he put on his boots?',a:'He sat by the window and frowned',
   d:['He jumped in the puddles','He laughed out loud','He said rain is not so bad'],ev:[2,4]},
  {t:'vocab',q:'In this story, "frowned" means...',a:'made a sad or cross face',d:['gave a big smile','fell fast asleep','ran far away'],ev:[2]},
  {t:'main',q:'What is "Ben and the Big Rain" mostly about?',a:'Ben finds a fun way to enjoy a rainy day',
   d:['Ben loses his boots in a puddle','Ben and Dad go to a big ball game at the park','Ben stays inside all day and naps'],ev:[0,3,5,6]},
  {t:'infer',q:'Why did Ben say, "Rain is not so bad!"?',a:'He had fun in the puddles',
   d:['He wanted to stay inside','He lost his ball outside','Dad told him to say it'],ev:[5,6,7]}]},

{id:'g2f03',g:2,type:'f',title:'The Shy Turtle',text:[
  'Tilly the turtle was very shy.',
  'At the pond, the other turtles played tag on the log.',
  'Tilly watched from the reeds and said nothing.',
  'One day, a baby frog fell off the log and cried for help.',
  'Tilly swam fast and let the frog climb on her shell.',
  'She carried him safely to the bank.',
  'The turtles cheered, and Tilly smiled.',
  '"Come play with us!" they said, and she did.'],
 qs:[
  {t:'detail',q:'Where did Tilly carry the frog?',a:'to the bank',d:['to the log','to the reeds','to the deep end'],ev:[5]},
  {t:'sequence',q:'What happened after the baby frog cried for help?',a:'Tilly swam fast and let him climb up',
   d:['The turtles said, "Come play with us!"','The frog fell off the log','Tilly watched from the reeds'],ev:[3,4]},
  {t:'vocab',q:'In this story, "shy" means...',a:'nervous about talking to others',d:['loud and bossy','very fast','hungry and tired'],ev:[0]},
  {t:'main',q:'What is "The Shy Turtle" mostly about?',a:'Tilly helps a frog and makes new friends',
   d:['A frog teaches Tilly how to swim','Tilly wins a big game of tag with the turtles','The turtles move to a new pond'],ev:[3,4,6,7]},
  {t:'infer',q:'Why did the turtles ask Tilly to play?',a:'She was kind and brave',d:['She was the fastest swimmer','She had the biggest shell','She was the oldest turtle'],ev:[4,5,6,7]}]},

{id:'g2f04',g:2,type:'f',title:'The Cookie Surprise',text:[
  'Grandma baked a big batch of cookies.',
  'She set them on the table to cool.',
  'Then the phone rang, and she went to the hall.',
  'Max tiptoed into the kitchen.',
  'He took one cookie, then another, then a third.',
  'When Grandma came back, crumbs were on his shirt.',
  'Max looked down and turned red.',
  '"I am sorry," he said, "I will ask next time."',
  'Grandma smiled and shared a cookie with him.'],
 qs:[
  {t:'detail',q:'Where did Grandma put the cookies to cool?',a:'on the table',d:['in the hall','in a jar','on the porch'],ev:[1]},
  {t:'sequence',q:'What did Max do right after Grandma left the kitchen?',a:'He tiptoed in and took cookies',
   d:['He said he was sorry to her','He baked another big batch','He answered the ringing phone in the hall'],ev:[2,3,4]},
  {t:'vocab',q:'In this story, "batch" means...',a:'a group made at one time',d:['a kind of oven','a loud noise','a small plate'],ev:[0]},
  {t:'main',q:'What is "The Cookie Surprise" mostly about?',a:'Max takes cookies and then says sorry',
   d:['Grandma loses her phone at home','Max bakes cookies with Grandma','Max sells cookies at a small shop'],ev:[3,4,5,7]},
  {t:'infer',q:'How did Max feel when he looked at his shirt?',a:'sorry and embarrassed',d:['proud of what he did','sleepy from the long day','full of joy and pride'],ev:[5,6,7]}]},

{id:'g2f05',g:2,type:'f',title:'Zip the Robot',text:[
  'Zip was a small robot who loved to sweep.',
  'One night, his battery ran low and his lights went dim.',
  'Zip rolled slowly to the wall plug.',
  'But the cord was too short to reach.',
  'He beeped for help, and Nina woke up.',
  'She plugged in a longer cord.',
  'Soon, Zip\'s lights glowed bright again.',
  '"Thank you," he beeped, and he swept until morning.'],
 qs:[
  {t:'detail',q:'Why could Zip not reach the plug?',a:'The cord was too short',d:['The door was locked','His wheel was broken','Nina was asleep'],ev:[3]},
  {t:'sequence',q:'What did Nina do after she woke up?',a:'She plugged in a longer cord',
   d:['She swept the floor for Zip','She turned off all his lights','She gave him a brand new battery pack'],ev:[4,5]},
  {t:'vocab',q:'In this story, "dim" means...',a:'not bright',d:['very loud','very hot','broken in two'],ev:[1]},
  {t:'main',q:'What is "Zip the Robot" mostly about?',a:'Zip needs power and gets help from Nina',
   d:['Zip breaks the kitchen floor','Nina builds a brand new robot','Zip goes to sleep inside a box'],ev:[1,3,4,5,6]},
  {t:'infer',q:'What can you tell about Nina?',a:'She is kind and wants to help',d:['She is afraid of all small robots','She does not like to sweep','She is a robot too'],ev:[4,5,6]}]},

{id:'g2n01',g:2,type:'n',title:'Honey Bees',text:[
  'Honey bees live together in a hive.',
  'Each bee has a job to do.',
  'Some bees fly out to find flowers.',
  'They sip sweet nectar and carry it back.',
  'Other bees stay inside and take care of the babies.',
  'The bees turn nectar into honey.',
  'They store the honey in small wax rooms.',
  'Honey is food that helps the hive through the cold winter.'],
 qs:[
  {t:'detail',q:'What do bees carry back to the hive?',a:'nectar',d:['wax','water','seeds'],ev:[3]},
  {t:'sequence',q:'What do bees do after they bring nectar to the hive?',a:'They turn it into honey',
   d:['They fly out to find flowers','They carry water inside','They build new wax rooms'],ev:[3,5]},
  {t:'vocab',q:'In this passage, "hive" means...',a:'a home where bees live',d:['a big patch of flowers nearby','a jar for honey','a kind of wing'],ev:[0]},
  {t:'main',q:'What is this passage mostly about?',a:'How honey bees live and work',
   d:['How to cook with honey','Why flowers have bright colors','How bees sting people'],ev:[0,1,2,4,5]},
  {t:'infer',q:'What would happen if no bees went to find flowers?',a:'The hive would run out of food',
   d:['The flowers would grow faster','The babies would fly away','The wax rooms would melt'],ev:[2,3,5,7]}]},

{id:'g2n02',g:2,type:'n',title:'The Changing Moon',text:[
  'The moon does not make its own light.',
  'It shines because the sun lights it up.',
  'The moon moves around Earth.',
  'As it moves, we see more or less of its bright side.',
  'First, we see a thin curve in the sky.',
  'Then the curve grows into a half circle.',
  'Later, we see a big round circle.',
  'After that, the shape gets smaller again.'],
 qs:[
  {t:'detail',q:'What lights up the moon?',a:'the sun',d:['Earth','the stars','a lamp'],ev:[1]},
  {t:'sequence',q:'What shape do we see right after the thin curve?',a:'a half circle',d:['a big round circle','no moon at all','a bright star'],ev:[4,5]},
  {t:'vocab',q:'In this passage, "bright" means...',a:'full of light',d:['very small','far away','cold and wet'],ev:[3]},
  {t:'main',q:'What is this passage mostly about?',a:'Why the moon seems to change shape',
   d:['How the sun makes heat','How people travel to visit the moon','Why Earth is round'],ev:[2,3,4,5,6,7]},
  {t:'infer',q:'What would we see if the sun stopped shining on the moon?',a:'The moon would look dark',
   d:['The moon would look bigger','The moon would spin faster','The moon would shine the same'],ev:[0,1]}]},

{id:'g2n03',g:2,type:'n',title:'Frogs Grow Up',text:[
  'A frog starts life as a tiny egg in the water.',
  'After a few days, a tadpole hatches out.',
  'The tadpole has a tail and no legs.',
  'It swims and eats tiny plants.',
  'Soon, back legs grow, and then front legs.',
  'The tail gets shorter and shorter.',
  'At last, a young frog hops onto land.',
  'Now it can live on land and in water.'],
 qs:[
  {t:'detail',q:'What does a tadpole eat?',a:'tiny plants',d:['small fish','big bugs','frog eggs'],ev:[3]},
  {t:'sequence',q:'What grows after the back legs?',a:'front legs',d:['a longer tail','a new egg','two wings'],ev:[4]},
  {t:'vocab',q:'In this passage, "hatches" means...',a:'comes out of an egg',d:['falls into water','grows a long strong tail','jumps very high'],ev:[1]},
  {t:'main',q:'What is this passage mostly about?',a:'How a frog changes as it grows',
   d:['What frogs like to eat','Where frogs sleep at night','How to catch a frog'],ev:[0,1,4,6]},
  {t:'infer',q:'Why does a tadpole need a tail?',a:'to help it swim',d:['to help it hop','to catch its food','to dig in the mud'],ev:[2,3]}]},

{id:'g2n04',g:2,type:'n',title:'Growing a Plant',text:[
  'Plants need a few things to grow.',
  'First, put a seed in soft soil.',
  'Next, water the soil so it stays damp.',
  'Then, set the pot where the sun can shine on it.',
  'After some days, a tiny green shoot pops out.',
  'The shoot keeps growing taller each week.',
  'If you forget the water, the plant will droop.',
  'Daily care helps it stay strong.'],
 qs:[
  {t:'detail',q:'Where should you set the pot?',a:'where the sun can shine on it',d:['in a dark closet','under the bed','in the freezer'],ev:[3]},
  {t:'sequence',q:'What do you do right after you put the seed in the soil?',a:'water the soil',
   d:['set the pot in the sun','wait for a green shoot','pick the plant'],ev:[1,2]},
  {t:'vocab',q:'In this passage, "droop" means...',a:'bend down and look weak',d:['grow very tall','turn bright red in the sun','float away'],ev:[6]},
  {t:'main',q:'What is this passage mostly about?',a:'How to help a seed grow into a plant',
   d:['How to cook with seeds','Why the sun is hot','How to build a pot'],ev:[0,1,2,3,5]},
  {t:'infer',q:'What will happen if you never water the plant?',a:'It will not grow well',
   d:['It will grow faster','It will turn into a tree','It will not need the sun'],ev:[2,6]}]},

{id:'g2n05',g:2,type:'n',title:'Penguins',text:[
  'Penguins are birds that cannot fly.',
  'Their wings work like flippers in the water.',
  'They swim fast to catch fish.',
  'Most penguins live in cold places.',
  'A thick layer of fat keeps them warm.',
  'When the wind blows, they stand close together.',
  'Then they take turns standing on the cold outer edge.',
  'This way, every penguin gets to be warm.',
  'Some penguins even carry an egg on their feet.'],
 qs:[
  {t:'detail',q:'What do penguins catch to eat?',a:'fish',d:['bugs','seeds','frogs'],ev:[2]},
  {t:'sequence',q:'What do penguins do after they stand close together?',a:'They take turns on the outer edge',
   d:['They swim far away from the wind','They catch more fish','They grow new feathers'],ev:[5,6]},
  {t:'vocab',q:'In this passage, "flippers" means...',a:'wings that work like paddles',d:['feathers that keep heat','feet that dig holes','tails that point up'],ev:[1]},
  {t:'main',q:'What is this passage mostly about?',a:'How penguins swim and stay warm',
   d:['How birds build nests','Why penguins fly south for winter','What penguins eat at the zoo'],ev:[1,2,4,5,6]},
  {t:'infer',q:'Why do penguins take turns on the outer edge?',a:'So no one stays cold all the time',
   d:['So they can swim faster','Because the middle is empty','To look for more fish'],ev:[5,6,7]}]}
]);

// ---- grade 3: 90-130 words, 5 questions: main idea, detail, cause and effect, vocabulary, character feeling (stories) or text feature (nonfiction) ----
COMPSPEC[3]={words:[90,130],sent:13,maxSent:18,fk:5,need:['main','detail','cause','vocab']};
compAdd([
{id:'g3f01',g:3,type:'f',title:'The Lost Book',text:[
  'Nina\'s library book was due on Friday, but it was not in her bag.',
  'She looked under her bed and behind the couch.',
  'She even checked the refrigerator, because she had been hungry the last time she read it.',
  'Nina felt worried, since she had promised the librarian she would be on time.',
  'Then she heard giggles from the next room.',
  'Her little brother Leo had stacked blocks into a tall tower, and the book was its roof.',
  '"I needed something flat," he said.',
  'Nina smiled and carefully lifted the book away.',
  'The tower wobbled, so she helped him build a new roof from a cookie tray.',
  'She returned the book on Thursday, one day early.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Nina searches for a lost book and finds it',
   d:['Nina and Leo build the tallest tower ever','Nina forgets to visit the library','Leo learns how to read a new book'],ev:[0,1,5,9]},
  {t:'detail',q:'Where did Nina find the book?',a:'As the roof of a tall tower',
   d:['Behind the couch','In the refrigerator','Under her bed'],ev:[5]},
  {t:'cause',q:'Why did Nina feel worried?',a:'She had promised to return the book on time',
   d:['She was too hungry to read','Her brother was angry with her','The librarian had lost her card'],ev:[0,3]},
  {t:'vocab',q:'In this story, "wobbled" means...',a:'shook from side to side',
   d:['fell flat on the floor','grew much taller','turned bright red'],ev:[8]},
  {t:'feel',q:'How did Nina feel when she could not find her book?',a:'worried that she might be late',
   d:['proud of her search','sleepy and bored','silly and cheerful'],ev:[3]}]},

{id:'g3f02',g:3,type:'f',title:'Rainy Day Recess',text:[
  'Rain fell all morning, so recess was moved inside.',
  'Kai groaned because he had wanted to play soccer.',
  'The other children sat at their desks with long faces.',
  '"We have no room to run," said Zoe.',
  'Kai looked at the chairs, the mats, and a long rope in the supply closet.',
  '"What if we make a game with these?" he asked.',
  'Soon the class had built an indoor obstacle course.',
  'Each child had to crawl under the rope, hop across the mats, and weave around the chairs.',
  'They timed each other with a clock, and everyone cheered.',
  'At the end of the day, Kai said it was the best rainy day ever.'],
 qs:[
  {t:'main',q:'What is "Rainy Day Recess" mostly about?',a:'A class turns a rainy recess into a fun game',
   d:['A class waits for the rain to stop','Kai wins a soccer game outside','Zoe teaches the class a new song'],ev:[0,4,6,9]},
  {t:'detail',q:'What did the children use to time each other?',a:'a clock',
   d:['a stopwatch','a sand timer','a song'],ev:[8]},
  {t:'cause',q:'Why did the class have recess inside?',a:'It rained all morning',
   d:['The playground was being painted','Kai had hurt his foot','The soccer ball was lost'],ev:[0]},
  {t:'vocab',q:'In this story, "groaned" means...',a:'made a sound of being unhappy',
   d:['laughed out loud','sang a short tune','asked a question'],ev:[1]},
  {t:'feel',q:'How did Kai feel at the end of the day?',a:'happy',
   d:['upset about the rain','tired and grumpy','jealous of Zoe'],ev:[9]}]},

{id:'g3f03',g:3,type:'f',title:'Lemonade for Sale',text:[
  'Marta set up a lemonade stand on the corner and waited.',
  'An hour passed, and nobody stopped.',
  'Then a man bought one cup, took a sip, and made a sour face.',
  '"It needs more sugar," he said politely.',
  'Marta tasted it and agreed, so she stirred in three spoonfuls of sugar.',
  'She also drew a bright sign with big yellow letters.',
  'Soon a line of neighbors stretched down the sidewalk.',
  'By afternoon, the pitcher was empty.',
  'Marta counted her coins and smiled.',
  'Next time, she planned to taste her lemonade first.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Marta makes her lemonade better',
   d:['Marta wins a big prize','Marta buys a new stand','A man teaches her to draw'],ev:[1,4,5,6]},
  {t:'detail',q:'How much sugar did Marta stir in?',a:'three spoonfuls',
   d:['two spoonfuls','one whole cup','a pinch'],ev:[4]},
  {t:'cause',q:'Why did Marta add more sugar?',a:'The lemonade tasted too sour',
   d:['The sign was hard to read','She ran out of cups','Her neighbors asked for ice'],ev:[2,3,4]},
  {t:'vocab',q:'In this story, "politely" means...',a:'in a kind way',
   d:['in a loud voice','with a big grin','in a rush'],ev:[3]},
  {t:'feel',q:'How did Marta feel when she counted her coins?',a:'pleased with her work',
   d:['worried about the sour taste','angry at the man','too tired to count'],ev:[8]}]},

{id:'g3f04',g:3,type:'f',title:'Eli and the Puppy',text:[
  'Eli found a small brown puppy shivering near the bus stop.',
  'It had no collar, so he could not tell who owned it.',
  'Eli carried the puppy home and gave it a bowl of water.',
  '"We must find its family," he told his mom.',
  'Together they made a poster with a drawing of the puppy and their phone number.',
  'They taped it to the lamp posts along Maple Street.',
  'That evening, the phone rang.',
  'A girl named Rosa said her puppy, Pepper, had slipped out the gate.',
  'When Rosa arrived, Pepper leaped into her arms and licked her chin.',
  'Eli felt a little sad to say goodbye, but mostly he felt proud.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Eli helps a lost puppy get home',
   d:['Eli gets a new pet puppy','Rosa teaches Eli to draw','A bus stop is moved to Maple Street'],ev:[0,3,4,8]},
  {t:'detail',q:'What was on the poster?',a:'a drawing of the puppy',
   d:['a map of Maple Street','a photo of Rosa','a picture of the bus stop'],ev:[4]},
  {t:'cause',q:'Why could Eli not tell who owned the puppy?',a:'The puppy had no collar',
   d:['The puppy ran away from him','Nobody was at the bus stop','His mom said it was too late'],ev:[1]},
  {t:'vocab',q:'In this story, "shivering" means...',a:'shaking from the cold',
   d:['running very fast','sleeping on the ground','barking loudly'],ev:[0]},
  {t:'feel',q:'How did Eli feel at the end of the story?',a:'proud, with a little sadness',
   d:['bored and sleepy','angry at Rosa','afraid of the puppy'],ev:[9]}]},

{id:'g3f05',g:3,type:'f',title:'Dev\'s Paper Boat',text:[
  'Dev built a boat from paper for the class boat race.',
  'He set it on the water, and it sank in a few seconds.',
  'His teammates frowned, and Dev felt like giving up.',
  'Then he remembered that wax keeps water out.',
  'He rubbed a candle stub along the bottom and sides until they shone.',
  'When he tried again, the boat floated across the tub.',
  'Then he added three pennies as cargo, and it still floated.',
  'The class clapped when his boat crossed the finish line first.',
  'Dev learned that one small change can fix a big problem.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Dev fixes his boat so that it floats',
   d:['Dev loses the boat race on purpose','Dev collects pennies from his class','Dev builds a boat out of candles'],ev:[1,3,4,5]},
  {t:'detail',q:'What did Dev rub on the boat?',a:'a candle stub',
   d:['a wet sponge','a coat of paint','a piece of tape'],ev:[4]},
  {t:'cause',q:'Why did the boat float the second time?',a:'The wax kept the water out',
   d:['The pennies made it heavier','The tub was filled with less water','His teammates held it up'],ev:[3,4,5]},
  {t:'vocab',q:'In this story, "cargo" means...',a:'things a boat carries',
   d:['the sails of a boat','a prize for the winner','the front end of a boat'],ev:[6]},
  {t:'feel',q:'How did Dev feel right after his boat sank?',a:'ready to give up',
   d:['excited to race','proud of his work','calm and sleepy'],ev:[2]}]},

{id:'g3n01',g:3,type:'n',title:'How Bees Make Honey',text:[
  'Honey bees make honey from a sweet liquid called nectar.',
  'First, a worker bee visits flowers and drinks nectar with her long tongue.',
  'She stores the nectar in a special stomach and flies back to the hive.',
  'There, other bees mix the nectar in their mouths and pass it along.',
  'Next, the bees spread the nectar into wax cells.',
  'They fan their wings to dry it out until it becomes thick honey.',
  'Finally, they cover each cell with a lid of wax.',
  'The honey stays safe inside until the bees need food in winter.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How bees turn nectar into honey',
   d:['How bees build wax hives','Why flowers grow in spring','How bees keep warm in winter'],ev:[0,1,3,5]},
  {t:'detail',q:'What does a worker bee use to drink nectar?',a:'her long tongue',
   d:['her sharp stinger','her wings','her six legs'],ev:[1]},
  {t:'cause',q:'Why do bees fan their wings over the honey?',a:'To dry it until it is thick',
   d:['To cool the hive down for winter','To call other bees to the flowers','To keep ants out of the cells'],ev:[5]},
  {t:'vocab',q:'In this passage, the "hive" is...',a:'the home where bees live',
   d:['a flower that makes nectar','a tool for making wax','a kind of honey'],ev:[2]},
  {t:'feature',q:'The words "First," "Next," and "Finally" are used to show...',a:'the order of the steps',
   d:['which bee is the biggest','where the flowers grow','how much honey is made'],ev:[1,4,6]}]},

{id:'g3n02',g:3,type:'n',title:'Shapes of the Moon',text:[
  'The Moon does not make its own light.',
  'It shines because it reflects light from the Sun.',
  'The Sun always lights up half of the Moon.',
  'As the Moon travels around Earth, we see different amounts of that bright half.',
  'This is why the Moon seems to change shape.',
  'When we see the whole bright half, it is called a full moon.',
  'When the bright half faces away from us, we cannot see it, and that is a new moon.',
  'It takes about one month for the Moon to go through all of its shapes.',
  'Then the pattern begins again.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Why the Moon changes shape',
   d:['How the Sun makes its own light','How far away the Moon is from Earth','Why the Sun rises each morning'],ev:[3,4,7]},
  {t:'detail',q:'What does the Moon reflect?',a:'light from the Sun',
   d:['heat from Earth','light from the stars','water from the sea'],ev:[1]},
  {t:'cause',q:'Why does the Moon seem to change shape?',a:'We see more or less of its bright half as it moves',
   d:['Earth blocks the Moon every night','The Moon makes less light each week','Clouds cover part of the Moon'],ev:[3,4]},
  {t:'vocab',q:'In this passage, "reflects" means...',a:'bounces back',
   d:['gives away','soaks up','turns off'],ev:[1]},
  {t:'feature',q:'What does the title tell the reader?',a:'It names the topic: the shapes of the Moon',
   d:['It tells a story about a girl','It lists the planets in order','It shows how to make a telescope'],ev:[4]}]},

{id:'g3n03',g:3,type:'n',title:'Rain Forest Layers',text:[
  'A rain forest has four layers, and each one is home to different living things.',
  'The tallest trees poke out above the rest in the top layer, called the emergent layer.',
  'Below it is the canopy, where leaves grow so thick that they form a green roof.',
  'Many monkeys, birds, and frogs live in the canopy.',
  'The understory is darker and has small trees and bushes.',
  'On the forest floor, it is dim and damp.',
  'Only a little sunlight can get through the thick leaves above.',
  'Because of this, few plants grow on the ground.',
  'Fallen leaves rot quickly there and feed the soil.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The four layers of a rain forest',
   d:['The animals of a desert','How trees grow from seeds','Why rain forests get so much rain'],ev:[0,2,4,5]},
  {t:'detail',q:'Which animals live in the canopy?',a:'monkeys, birds, and frogs',
   d:['snakes, bats, and ants','deer, wolves, and bears','fish, turtles, and crabs'],ev:[3]},
  {t:'cause',q:'Why do few plants grow on the forest floor?',a:'Only a little sunlight reaches the ground',
   d:['The soil is too dry','Too many monkeys live there','The trees drop too few leaves'],ev:[6,7]},
  {t:'vocab',q:'In this passage, "dim" means...',a:'not very bright',
   d:['very loud','full of animals','hot and dry'],ev:[5]},
  {t:'feature',q:'How does the passage help you understand the word "canopy"?',a:'It says the leaves form a green roof',
   d:['It shows a picture of a monkey','It lists the animals that eat leaves','It puts the word in a title'],ev:[2]}]},

{id:'g3n04',g:3,type:'n',title:'How Maps Help Us',text:[
  'A map is a drawing that shows where places are.',
  'Most maps have a key that explains the small pictures, called symbols.',
  'A tree symbol might show a park, and a blue line might show a river.',
  'Many maps also have a compass rose, which points out north, south, east, and west.',
  'If you know which way is north, you can tell which way to walk.',
  'Some maps have a scale, too.',
  'The scale tells how far a short line on the map is in real life.',
  'For example, one inch on the map might equal one mile on the ground.',
  'With these tools, a map can guide you to a place you have never visited.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The parts of a map and how they help us',
   d:['How to draw a picture of a park','Why rivers are blue','Where the oldest maps were found'],ev:[0,1,3,5,8]},
  {t:'detail',q:'What does the key of a map explain?',a:'the small pictures',
   d:['the names of cities','the age of the map','the best road to take'],ev:[1]},
  {t:'cause',q:'Why is a compass rose useful?',a:'It shows which way is north, south, east, and west',
   d:['It tells how long a trip will take','It shows where the rivers begin','It lists the streets in order'],ev:[3,4]},
  {t:'vocab',q:'In this passage, "symbols" are...',a:'small pictures that stand for things',
   d:['long roads between towns','the names of mapmakers','words printed in red'],ev:[1]},
  {t:'feature',q:'Which part of a map tells how far apart two places are?',a:'the scale',
   d:['the key','the compass rose','the title'],ev:[5,6]}]},

{id:'g3n05',g:3,type:'n',title:'How Seeds Travel',text:[
  'Plants cannot walk, so their seeds need other ways to travel.',
  'Some seeds, like those of the dandelion, have fluffy parts that catch the wind.',
  'The wind carries them far from the parent plant.',
  'Other seeds, such as burrs, have tiny hooks.',
  'These hooks stick to the fur of passing animals.',
  'The animals carry the seeds along until they brush them off.',
  'Later, the seeds drop to the ground and begin to grow.',
  'Coconuts travel by water.',
  'A coconut can float across the sea and sprout on a faraway beach.',
  'Moving away gives young plants room to grow.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Ways that seeds travel to new places',
   d:['How animals find food in the fur','Why dandelions are yellow','How to plant a garden at home'],ev:[0,1,3,6]},
  {t:'detail',q:'What do burrs have that lets them stick to fur?',a:'tiny hooks',
   d:['fluffy parts','a hard shell','sweet juice'],ev:[3,4]},
  {t:'cause',q:'Why can dandelion seeds travel far?',a:'Their fluffy parts catch the wind',
   d:['They float on the sea','Animals eat them and fly away','Their roots pull them along'],ev:[1,2]},
  {t:'vocab',q:'In this passage, "sprout" means...',a:'start to grow',
   d:['float away','break open','dry out'],ev:[8]},
  {t:'feature',q:'Why does the writer name the dandelion, the burr, and the coconut?',a:'They are examples of different ways seeds travel',
   d:['They are the only plants in the world','They are all grown in the same garden','They are the largest seeds'],ev:[1,3,7]}]}
]);

// ---- grade 4 (P2-27): 130-180 words, 5 questions: main idea, inference, summary choice, vocabulary, and theme (fiction) or text structure (nonfiction) ----
// comp level 5 (fiction), info level 3 (nonfiction)
COMPSPEC[4]={words:[130,180],sent:17,maxSent:24,fk:7,need:{f:['main','infer','summary','vocab','theme'],n:['main','infer','summary','vocab','structure']}};
compAdd([
{id:'g4f01',g:4,type:'f',title:'The Tuba Problem',text:[
  'Tomás was the smallest kid in the school band, and he had been given the biggest instrument, a shiny brass tuba.',
  'Every time he blew into it, the tuba let out a loud honk like an angry goose.',
  'The other students giggled, and Tomás wanted to quit.',
  '"Every player sounds funny at first," said Ms. Reyes, the band teacher.',
  'She showed him how to sit tall and breathe from his belly instead of his cheeks.',
  'That night Tomás practiced in the garage for twenty minutes, even though his lips felt tired.',
  'He practiced again the next day, and the next.',
  'By Friday, the honks had turned into low, round notes.',
  'At the school concert, the band played a slow song, and Tomás\'s deep notes held the whole tune together.',
  'When it ended, the same students who had giggled cheered the loudest.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Tomás gets better at the tuba by practicing',
   d:['Tomás is picked to lead the school band','A teacher gets upset about a goose in the music room','Tomás trades his tuba for a smaller instrument'],ev:[0,5,7,8]},
  {t:'infer',q:'Why did the students who had giggled cheer the loudest at the end?',a:'They were surprised by how well he played',
   d:['Ms. Reyes had asked them to cheer','They wanted the long concert to be over','They still thought the tuba was a funny sound'],ev:[9,8]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'A boy practices until he can play the tuba well',
   d:['A band gets in trouble for being too noisy','A boy quits the band because others laugh at him','A boy wins a prize for the loudest tuba honk'],ev:[0,4,7,9]},
  {t:'vocab',q:'In this story, "giggled" means...',a:'laughed in a quiet, silly way',d:['shouted in an angry voice','whispered a secret to a friend nearby','clapped with excitement'],ev:[2]},
  {t:'theme',q:'Which lesson does this story teach?',a:'With steady practice, a hard thing gets easier',
   d:['Small kids should wait to join a band','It is best to quit when others laugh','Loud music is better than quiet music'],ev:[4,5,6,7]}]},

{id:'g4f02',g:4,type:'f',title:'The Whale Book',text:[
  'Priya loved the library book about whales, and she had read it three times before it was due on Friday.',
  'On Thursday night, she looked for the book so she could pack it, but it was nowhere in sight.',
  'She searched under her bed, behind the couch, and inside every drawer.',
  'Her stomach felt tight, and for a moment she thought about pretending she had never borrowed it.',
  'Then she remembered Mr. Okafor saying that mistakes are easy to fix when people are honest.',
  'In the morning, Priya went to the desk and told him the whole truth.',
  '"I lost your whale book," she said quietly. "I am so sorry."',
  'Mr. Okafor, the librarian, smiled and said that books get lost all the time.',
  'He asked her to look one more time while he helped the next child.',
  'Priya unzipped the small pocket of her backpack, the one she never used, and there was the book.',
  'She handed it over with a huge grin, glad she had told the truth instead of hiding it.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Priya tells the truth about a lost library book',
   d:['Priya reads a book about whales three times','A librarian loses a book and asks a child for help','Priya decides to keep a book that she loves'],ev:[1,5,6,10]},
  {t:'infer',q:'How did Priya most likely feel as she walked to the library desk?',a:'nervous, but ready to do the right thing',
   d:['proud that she had kept a secret','bored and eager to get home','angry at the librarian for asking'],ev:[5,3]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'After losing a book, a girl admits it and then finds it',
   d:['A girl hides a lost book so no one will find out','A librarian looks all over school for a lost book','A girl reads a whale book three times and then moves away'],ev:[1,5,9,10]},
  {t:'vocab',q:'In this story, "honest" means...',a:'telling the truth',d:['working very fast','keeping quiet about things','being very polite'],ev:[4]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Telling the truth is better than hiding a mistake',
   d:['You should always keep a book in your backpack','It is smart to search every room before you ask for help','Librarians do not mind when a book is lost for good'],ev:[4,5,10]}]},

{id:'g4f03',g:4,type:'f',title:'Lena\'s Rainy Day Stand',text:[
  'Lena had saved lemons, sugar, and cups for weeks so she could open a lemonade stand on Saturday.',
  'When she woke up, gray clouds hung low and a chilly rain tapped on the window.',
  'Lena set up her table anyway and waited under a big umbrella.',
  'An hour passed, and not one person stopped, because nobody wants a cold drink on a cold day.',
  'She was ready to pack up and go inside.',
  'Then her grandfather brought out a pot of warm apple cider and a bag of cinnamon sticks.',
  'Lena had an idea.',
  'She crossed out the word lemonade on her sign and wrote warm cider instead.',
  'Soon neighbors in raincoats lined up, holding out their coins for a hot cup.',
  'By noon the pot was empty, and Lena had earned more than she had planned.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Lena changes her plan so her stand works in the rain',
   d:['Lena wins a prize for the best lemonade in town','Lena and her grandfather bake apple pies for a fair','Lena gives up and waits inside for the sun to come out'],ev:[1,3,5,7,9]},
  {t:'infer',q:'Why did the neighbors line up for the cider?',a:'A hot drink felt good on a chilly, rainy day',
   d:['They had already bought lemonade from Lena earlier','Lena sold it for less than any other stand','Her new sign was the biggest one on the street'],ev:[8,3]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'Rain spoils her plan, so Lena sells warm cider',
   d:['Lena sells all her lemonade by noon on a sunny day','Lena\'s grandfather runs the stand while she watches','Lena waits in the rain and then goes home'],ev:[1,3,5,7,9]},
  {t:'vocab',q:'In this story, "chilly" means...',a:'cool enough to feel cold',d:['bright and sunny','noisy and loud','warm and cozy by the fire'],ev:[1]},
  {t:'theme',q:'Which lesson does this story teach?',a:'When a plan fails, a new idea can save the day',
   d:['Cold drinks sell best when it rains','You should never change a sign once it is made','Grandparents always know what to do'],ev:[4,6,7,9]}]},

{id:'g4f04',g:4,type:'f',title:'The Big Crumb',text:[
  'Early one morning, Ruby the ant found a crumb of bread that was bigger than she was.',
  '"Dinner for the whole colony!" she cheered.',
  'She pushed with all her might, but the crumb would not budge.',
  'Her friend Otis came to help, yet two ants could not move it either.',
  'Soon more ants arrived, and each one pushed from a different side.',
  'The crumb only wobbled in place while the ants bumped into one another and grumbled.',
  'Then old Mabel climbed onto a pebble and called, "Everyone, line up on this side, and push when I count to three!"',
  'The ants squeezed into one long row and pushed together.',
  'The crumb began to slide, slowly at first and then faster, all the way to the nest.',
  'That night, the whole colony shared the feast.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'Ants find a way to move a crumb that is too big for one',
   d:['An ant builds a new nest under a pebble by the path','Two ants race to see who is faster','Mabel gets lost on her way home'],ev:[0,2,6,7,8]},
  {t:'infer',q:'Why did the crumb only wobble when many ants first came to help?',a:'They pushed from different sides instead of together',
   d:['The ants were too tired from digging all night','The crumb was stuck fast to the ground by sticky tree sap','Ruby told everyone to stop pushing'],ev:[4,5]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'The ants move a big crumb by pushing together',
   d:['Ruby eats a crumb alone and goes back to the nest','Otis and Ruby carry a crumb while others watch','Mabel finds a pebble and uses it to carry food'],ev:[0,2,6,7,8]},
  {t:'vocab',q:'In this story, "budge" means...',a:'move even a little',d:['break into pieces','taste very sweet and sticky','fall over'],ev:[2]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Teamwork can solve problems one alone cannot',
   d:['The biggest ant is always the strongest','Grumbling helps a job get done faster','Food tastes best when it is eaten at night'],ev:[3,5,7,8]}]},

{id:'g4f05',g:4,type:'f',title:'Room 12',text:[
  'On his first day at Maple School, Amir walked into Room 12 holding his backpack straps tightly.',
  'Everyone else already knew each other, and no one seemed to notice him.',
  'At lunch, he sat at the end of a long table and drew tiny dragons on his napkin.',
  'Chloe, who sat across from him, leaned over and asked, "Did you draw those?"',
  'Amir nodded, a little shy.',
  'That afternoon, Mr. Park asked the class to make a poster for the science fair, but nobody could decide what to put on it.',
  'Chloe said that Amir should draw the picture.',
  'Amir sketched a bold, colorful volcano, and the others added labels and facts.',
  'When the poster was finished, the whole class clapped.',
  'At recess, three kids asked him to join their game, and Amir\'s shoulders finally relaxed.'],
 qs:[
  {t:'main',q:'What is this story mostly about?',a:'A new student makes friends by sharing his art',
   d:['A class argues about which science fair to join','Mr. Park teaches the class all about volcanoes','Chloe loses her lunch and a new student helps'],ev:[2,3,6,7,9]},
  {t:'infer',q:'Why was Amir holding his backpack straps tightly on the first day?',a:'He felt nervous about being new',
   d:['He was in a hurry to get to lunch','His backpack was too heavy to carry','He wanted to leave before class began'],ev:[0,1]},
  {t:'summary',q:'Which sentence is the best summary of the story?',a:'A shy new student shares his art and makes friends',
   d:['A student draws dragons all day and wins a big prize','A teacher asks Chloe to judge a science fair','A new student decides to sit alone at lunch'],ev:[1,2,6,7,9]},
  {t:'vocab',q:'In this story, "bold" means...',a:'strong and easy to see',d:['small and faint','plain and gray','smooth and cold'],ev:[7]},
  {t:'theme',q:'Which lesson does this story teach?',a:'Sharing what you do well can help you make friends',
   d:['It is best to eat lunch alone','Science fair posters are the best part of every school day','Being new is always easy for everyone'],ev:[2,6,7,9]}]},

{id:'g4n01',g:4,type:'n',title:'How Paper Is Made',text:[
  'Most paper starts as a tree.',
  'First, workers cut logs into small chips about the size of a coin.',
  'The chips are cooked in water and chemicals until they break apart.',
  'This makes a wet, mushy mix called pulp.',
  'Next, the pulp is washed, and sometimes it is bleached to make it white.',
  'Then it is spread in a thin layer on a long moving screen.',
  'Water drips through the tiny holes in the screen, but the wood fibers stay on top.',
  'Heavy rollers press the layer flat and squeeze out more water.',
  'After that, hot rollers dry the sheet until it is stiff.',
  'The fibers lock together as they dry, and that is what makes paper strong.',
  'Finally, the long sheet is rolled up and cut into smaller pieces.',
  'Many mills also mix old paper into the pulp, which saves trees.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How paper is made from trees',
   d:['Why trees grow so tall','How to fold paper into shapes','Why some paper is white'],ev:[0,1,3,10]},
  {t:'infer',q:'Why does the screen need tiny holes?',a:'So water can drain while fibers stay',
   d:['So the pulp turns white','So the rollers can grab the sheet','So the chips get smaller'],ev:[6]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Wood is cooked into pulp, then pressed and dried into paper',
   d:['Trees are cut down and sold as logs','Paper is cut into pieces and sold','Pulp is a wet mix that is hard to use'],ev:[1,3,7,8]},
  {t:'vocab',q:'In this passage, "pulp" means...',a:'a wet, mushy mix of wood',d:['a hard wooden chip','a thin dry sheet','a heavy metal roller'],ev:[3]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It tells steps in time order',
   d:['It compares two kinds of trees','It explains a problem and its solution','It describes one place in detail'],ev:[1,4,5,8,10]}]},
{id:'g4n02',g:4,type:'n',title:'Frogs and Toads',text:[
  'Frogs and toads look alike, and they are close relatives.',
  'Both are amphibians, so both begin life in water as tadpoles and later grow legs and lungs.',
  'Both eat insects, which they catch with a long, sticky tongue.',
  'Still, there are some clear differences.',
  'Most frogs have smooth, moist skin, while most toads have dry, bumpy skin.',
  'Frogs have long back legs that help them leap far, but toads have shorter legs and take small hops.',
  'Frogs stay close to ponds and streams, where it is easy to keep their skin moist.',
  'Toads spend more time on dry land and go to water mainly to lay eggs.',
  'Many frogs also have webbed back feet, which help them swim well.',
  'Knowing these clues can help you tell the two animals apart when you see one outdoors.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How frogs and toads are alike and different',
   d:['How tadpoles grow into frogs','Where frogs and toads find insects','Why toads have dry, bumpy skin'],ev:[0,3,4,5,7]},
  {t:'infer',q:'A bumpy animal with short legs is found far from any pond. It is most likely...',a:'a toad',
   d:['a frog','a young tadpole','a kind of insect'],ev:[7,4,5]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Frogs and toads are related, but differ in key ways',
   d:['Frogs and toads are really one animal with two names','Toads catch insects much better than frogs do','Amphibians spend their whole lives in the water'],ev:[0,4,5,7]},
  {t:'vocab',q:'In this passage, "leap" means...',a:'jump a long way',d:['crawl very slowly','dig a deep hole','swim underwater'],ev:[5]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It shows how two things are alike and different',
   d:['It tells what happens first, next, and last in time','It names a problem and then solves it','It gives a cause and then lists its effects'],ev:[0,2,3,4]}]},

{id:'g4n03',g:4,type:'n',title:'Why We Have Seasons',text:[
  'Many places on Earth have warm summers and cold winters.',
  'Some people think Earth moves closer to the sun in summer, but that is not the reason.',
  'The real cause is that Earth is tilted.',
  'Earth spins around an imaginary line called its axis, and that line leans to one side.',
  'As Earth travels around the sun each year, the lean always points the same way in space.',
  'For part of the year, the top half of Earth leans toward the sun.',
  'Sunlight hits that half more directly, and its days are longer, so it has summer.',
  'At the same time, the bottom half leans away from the sun and has winter.',
  'Six months later, the two halves trade places.',
  'That is why it can be summer in Australia while it is winter in Canada.',
  'Without the tilt, there would be almost no seasons at all.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'Why Earth has seasons',
   d:['How fast Earth spins each day','Why the sun is so hot','How people travel to Australia'],ev:[2,5,6,7]},
  {t:'infer',q:'A town in the bottom half of Earth is having summer. What is true about the top half?',a:'It is having winter',
   d:['It is having summer too','It has stopped spinning','It is closer to the sun'],ev:[5,7,8]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Earth\'s tilt makes each half face the sun at different times',
   d:['Earth moves closer to the sun every summer','The sun gets hotter in summer and cooler in winter','Australia and Canada always have the same weather'],ev:[2,4,5,8]},
  {t:'vocab',q:'In this passage, "axis" means...',a:'an imaginary line Earth spins around',d:['a path around the sun','a kind of season','a line on a map'],ev:[3]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It explains a cause and its effects',
   d:['It lists steps for making something','It tells a story about a family trip','It describes one animal using facts'],ev:[2,6,7,10]}]},
{id:'g4n04',g:4,type:'n',title:'Lighthouses',text:[
  'Long ago, sailors faced a big problem at night.',
  'Rocky coasts were hard to see in the dark, and ships could crash into hidden rocks.',
  'To solve it, people built tall towers called lighthouses along the shore.',
  'At the top of each tower, a strong light shone out across the water.',
  'Later, a curved glass lens gathered the light into a bright beam that could be seen from many miles away.',
  'Each lighthouse flashes in its own pattern, so a sailor can tell which one it is.',
  'A captain can match the pattern to a map and learn where the ship is.',
  'In fog, some lighthouses also sound a loud horn to warn ships.',
  'Today, most ships also use computers and satellites to find their way, but many lighthouses still shine.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'How lighthouses help ships stay safe',
   d:['How sailors build tall towers','Why ships sail only at night','How satellites find rocky coasts'],ev:[1,2,5,6]},
  {t:'infer',q:'Why were lighthouses built as tall towers?',a:'A high light can be seen from farther away',
   d:['Tall towers kept fog from reaching the shore','Short towers cost too much to build','Sailors liked to climb up and rest'],ev:[2,4]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'Lighthouses use light and signals to guide ships',
   d:['Sailors avoid the sea at night and in fog','Satellites have replaced all lighthouses today','Lighthouses store lenses for ships that need them'],ev:[1,2,5,7]},
  {t:'vocab',q:'In this passage, "lens" means...',a:'a curved piece of glass that bends light',
   d:['a tall stone tower on a hill','a loud horn that warns ships','a paper map of the coast'],ev:[4]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It names a problem and tells how it was solved',
   d:['It describes steps in order','It compares two kinds of towers','It tells how one event caused another'],ev:[0,1,2]}]},

{id:'g4n05',g:4,type:'n',title:'The Clever Octopus',text:[
  'An octopus is a sea animal with a soft body and eight strong arms.',
  'With no bones, an octopus can squeeze through a space almost as small as its beak, the only hard part of its body.',
  'This helps it hide in narrow cracks between rocks on the sea floor.',
  'An octopus also hides by changing color.',
  'Special cells in its skin let it match the sand, rocks, or seaweed around it.',
  'If a hungry fish gets close, an octopus can squirt a cloud of dark ink and dart away.',
  'Octopuses are also very smart for animals without a backbone.',
  'In labs, they have learned to open jars and find their way through mazes.',
  'In the wild, octopuses mostly eat crabs, shrimp, and clams.',
  'Strangest of all, an octopus has three hearts and blue blood.'],
 qs:[
  {t:'main',q:'What is this passage mostly about?',a:'The special body and skills of an octopus',
   d:['How octopuses lay eggs in the sea','Why mazes are hard for fish','How hearts pump blue blood'],ev:[0,1,3,6,9]},
  {t:'infer',q:'Why is it hard for a hungry fish to catch an octopus?',a:'The octopus can hide, squirt ink, and swim away fast',
   d:['The octopus is bigger than most fish','Its hard beak breaks the fish\'s teeth','It lives only in very deep water, far away from all fish'],ev:[5,3,2]},
  {t:'summary',q:'Which sentence is the best summary of the passage?',a:'An octopus is a soft, clever animal that can hide well',
   d:['An octopus is a hard-shelled animal that rests on sand','An octopus has arms and spends its life in mazes','An octopus is a large fish that is easy to catch'],ev:[0,2,4,7]},
  {t:'vocab',q:'In this passage, "dart" means...',a:'move away quickly',d:['sink slowly','sleep deeply','grow larger'],ev:[5]},
  {t:'structure',q:'How is this passage mostly organized?',a:'It describes one animal using facts and examples',
   d:['It lists steps in time order from first to last one','It compares two sea animals','It gives a problem and a solution'],ev:[0,3,6,9]}]}
]);

// ---- grade 5: 180-230 words, 5 questions: inference with evidence, compare, point of view, vocabulary, theme (fiction) or author's purpose (nonfiction) ----
COMPSPEC[5]={words:[180,230],sent:17,maxSent:26,fk:8.5,need:['infer','compare','pov','vocab']};
compAdd([
{id:'g5f01',g:5,type:'f',title:'Sam\'s Soccer Switch',text:[
  'Sam had one dream on the soccer field, and it was to score goals.',
  'At every practice, he stood near the other team\'s net and waited for the ball.',
  'So he was upset when Coach Diaz moved him to defense for the Saturday game.',
  '"Defenders just kick the ball away," he muttered to his friend Jada, who played goalie.',
  'Jada shrugged and said that scoring means little if the other team scores more.',
  'At the game, the other team\'s fastest player kept racing toward the net.',
  'Sam stayed back, watched her feet, and stepped in front of the ball again and again.',
  'Each time, he sent a long pass up the field to a teammate.',
  'One of those passes led to the only goal of the first half.',
  'Sam felt a warm glow when his team cheered for him.',
  'In the last minute, the fast player broke free, but Sam slid in and stole the ball.',
  'The whistle blew, and his team won by one goal.',
  'After the game, Coach Diaz said that a team needs players who stop goals as well as players who score them.',
  'Sam grinned and asked if he could play defense again next week.'],
 qs:[
  {t:'infer',q:'What does Sam\'s last question to the coach show?',a:'He now sees defense as an important job.',
   d:['He wants to quit the team.','He is still upset about the move.','He wants to play goalie like Jada.'],ev:[13,9]},
  {t:'compare',q:'How did Sam\'s view of defense at the start differ from his view at the end?',a:'First it seemed dull, then it seemed important.',
   d:['First it seemed fun, then it seemed boring.','First it seemed scary, then it seemed silly.','First it seemed unfair, then it seemed too easy.'],ev:[3,12,13]},
  {t:'pov',q:'How does Jada see Sam\'s complaint?',a:'Scoring matters little if the team lets in more.',
   d:['Defense is a job for players who cannot score.','Sam should ask to join another team.','Defenders are the most important players.'],ev:[4]},
  {t:'vocab',q:'In this story, "muttered" means...',a:'said in a low, unhappy voice',
   d:['shouted with joy','sang a happy tune','whispered a secret'],ev:[3]},
  {t:'theme',q:'Which sentence states the lesson of this story?',a:'Each player\'s job helps the whole team.',
   d:['Only the players who score can win games.','Fast players do not need any teammates.','Coaches should never change a plan.'],ev:[8,10,12]}]},

{id:'g5f02',g:5,type:'f',title:'The Quilt for Grandpa',text:[
  'Last winter, my sister Rosa and I decided to sew a quilt for Grandpa\'s birthday.',
  'We had twelve squares to fill, and we did not agree on a single one.',
  'I wanted a pattern of blue waves, because Grandpa loved the sea.',
  'Rosa wanted yellow stars, because he always told his stories under the night sky.',
  'We argued all afternoon, and Rosa finally stormed off to her room.',
  'I sat alone with the fabric and felt a knot in my stomach.',
  'Then I remembered that Grandpa liked to say a good story needs both a sea and a sky.',
  'I knocked on Rosa\'s door and held out a blue square with one small yellow star.',
  'She studied it for a moment and began to smile.',
  '"What if the bottom of the quilt is the sea and the top is the sky?" she asked.',
  'We spent the next week sewing waves along the bottom and stars along the top.',
  'Each of us taught the other our favorite stitch.',
  'On his birthday, Grandpa ran his fingers over the stitches and said it was the best gift he had ever gotten.',
  'I was proud that we had made it together, even though we had started out as rivals.'],
 qs:[
  {t:'infer',q:'How did the narrator feel after Rosa stormed off?',a:'Sad and worried about the fight',
   d:['Proud of the blue waves','Sleepy after a long day','Angry at Grandpa'],ev:[5,4]},
  {t:'compare',q:'How were the two first ideas for the quilt different?',a:'One wanted blue waves, and one wanted yellow stars.',
   d:['One wanted a plain quilt, and one wanted stripes.','One wanted to sew a quilt, and one wanted to buy it.','One wanted a small quilt, and one wanted a huge one.'],ev:[2,3]},
  {t:'pov',q:'From whose point of view is the story told?',a:'The narrator, who wanted blue waves',
   d:['Rosa, who wanted yellow stars','Grandpa, who received the quilt','A neighbor who watched them sew'],ev:[0,2]},
  {t:'vocab',q:'In this story, "studied" means...',a:'looked at it carefully',
   d:['sewed it together','put it away','forgot all about it'],ev:[8]},
  {t:'theme',q:'Which idea is the theme of the story?',a:'Joining two ideas can beat either one alone.',
   d:['Arguing is the best way to make a choice.','Families should never make gifts together.','Store gifts are always better than made ones.'],ev:[9,10,13]}]},

{id:'g5f03',g:5,type:'f',title:'Hiro and the Missing Key',text:[
  'Hiro came home from school and found that his house key was not in his backpack.',
  'His parents were at work, and the front door was locked.',
  'At first, he dumped everything out on the porch and shoved it all back in, but the key still did not appear.',
  'He felt his heart pounding and wanted to run to a neighbor\'s house.',
  'Instead, he sat on the step and took a deep breath.',
  '"Think," he told himself. "Where did I last use it?"',
  'He remembered that he had unlocked the door that morning and put the key in his jacket pocket.',
  'Then he remembered something else: he had taken off the jacket at lunch because the sun was hot.',
  'Hiro walked back to school and found the jacket hanging on a hook in the hallway.',
  'The key was still zipped inside the pocket.',
  'He hurried home and let himself in.',
  'That night, he told his parents what had happened.',
  'They suggested a hook by the door, where he would always hang his key.',
  'Hiro put one up the next day, and he never lost the key again.'],
 qs:[
  {t:'infer',q:'Why was Hiro finally able to find the key?',a:'He thought back through his day step by step.',
   d:['A neighbor found it for him.','His parents brought a spare key.','He looked in his backpack again.'],ev:[6,7]},
  {t:'compare',q:'How were Hiro\'s first search and his later search different?',a:'First he searched at random, then he thought it through.',
   d:['First he thought it through, then he searched at random.','First he called a neighbor, then he called his parents.','First he waited for help, then he broke the lock.'],ev:[2,5,6]},
  {t:'pov',q:'At the start, how does Hiro feel about being locked out?',a:'Worried and ready to rush to a neighbor',
   d:['Calm and happy to wait','Angry at his parents','Bored and ready for a nap'],ev:[3]},
  {t:'vocab',q:'In this story, "pounding" means...',a:'beating hard and fast',
   d:['slowing down','making a song','getting cold'],ev:[3]},
  {t:'theme',q:'Which idea is the theme of this story?',a:'Staying calm helps you solve a problem.',
   d:['Backpacks should never be opened.','Neighbors always know where keys are.','Jackets are not worth wearing.'],ev:[4,5,6,7]}]},

{id:'g5f04',g:5,type:'f',title:'Marcus and the Solo',text:[
  'Marcus loved to sing in the shower, in the kitchen, and on long car rides.',
  'But when Ms. Reyes announced a solo for the spring concert, his stomach did a flip.',
  'Singing alone in front of the whole school was a different thing.',
  'He pictured hundreds of faces looking at him, and his voice shrank to a squeak.',
  '"You do not have to decide today," said Ms. Reyes kindly.',
  'That night, Marcus practiced in his room with the door closed.',
  'The next day, his friend Pilar offered to be his audience of one.',
  'She sat on a bench in the music room and clapped loudly when he finished.',
  'He had wobbled on the high note, but she did not seem to mind.',
  'The following week, Pilar brought two friends, and then a few more.',
  'Little by little, the crowd grew, and Marcus got used to being watched.',
  'On concert night, his hands still shook as he stepped to the front.',
  'He found Pilar\'s face in the third row and sang to her as if no one else were there.',
  'When the last note faded, the room burst into applause, and Marcus finally let out his breath.',
  'Afterward, he told Ms. Reyes that he wanted a solo again next year.'],
 qs:[
  {t:'infer',q:'What was Pilar\'s plan really helping Marcus do?',a:'Get used to singing for bigger groups',
   d:['Learn the words to the song','Sing louder than the rest of the choir','Win a prize at the concert'],ev:[10,9]},
  {t:'compare',q:'How did Marcus feel about singing alone at the start of the story and at the end?',a:'Afraid at first, and ready to do it again at the end',
   d:['Bored at first, and excited about a prize at the end','Calm at first, and afraid at the end','Proud at first, and embarrassed at the end'],ev:[1,3,14]},
  {t:'pov',q:'How does Ms. Reyes see Marcus\'s fear?',a:'As something he can take time to think about',
   d:['As a good reason to cancel the concert','As a sign that he cannot sing','As a silly worry that is not worth talking about'],ev:[4]},
  {t:'vocab',q:'In this story, "wobbled" means...',a:'shook in an unsteady way',
   d:['sang every note in perfect tune','ran out of breath','stood up straight'],ev:[8]},
  {t:'theme',q:'Which idea is the theme of this story?',a:'Practice and support can help you face a fear.',
   d:['Singing alone is easier than singing in a group.','Friends should do the hard jobs for you.','Teachers should pick the shiest children.'],ev:[6,10,13]}]},

{id:'g5f05',g:5,type:'f',title:'The Borrowed Telescope',text:[
  'Zoe\'s neighbor, Mr. Tran, kept an old brass telescope on his porch.',
  'He had promised to show her the rings of Saturn on the first clear night.',
  'One cloudy afternoon, Zoe asked to borrow the telescope so she could practice setting it up.',
  'Mr. Tran said yes, as long as she was careful.',
  'Zoe carried it home with both hands, but she tripped on the front steps.',
  'The small finder scope on top snapped off and clattered to the ground.',
  'She thought about gluing it back and returning the telescope quickly, hoping he would not notice.',
  'But the glue left a bumpy line, and she knew he would see it.',
  'All evening she felt a heavy lump in her chest, and she could not finish her dinner.',
  'The next morning, she walked to his porch with the telescope and the broken piece in her hands.',
  '"I dropped it, and I am very sorry," she said.',
  'Mr. Tran looked it over and smiled gently.',
  '"Thank you for telling me the truth," he said.',
  '"A finder scope is easy to repair, but trust is harder to mend."',
  'They fixed it together that afternoon, and on Saturday night the sky cleared, and Saturn\'s rings shone in the lens.'],
 qs:[
  {t:'infer',q:'Why did Zoe feel a heavy lump in her chest?',a:'She felt guilty about hiding what happened.',
   d:['She was hungry because dinner was served late.','She was sad that the sky was cloudy.','She was afraid of the front steps.'],ev:[8,6]},
  {t:'compare',q:'How did Zoe\'s choice the next morning differ from her first plan?',a:'She told the truth instead of hiding the damage.',
   d:['She asked for a new telescope instead of fixing it.','She hid the damage instead of using glue.','She kept the telescope instead of returning it.'],ev:[6,9,10]},
  {t:'pov',q:'How does Mr. Tran see Zoe\'s honesty?',a:'As something to be thankful for',
   d:['As proof that she is careless','As a reason to take the telescope back','As a small thing that does not matter'],ev:[12,13]},
  {t:'vocab',q:'In this story, "repair" means...',a:'fix something that is broken',
   d:['carry something home','pay a lot of money for something','look through something'],ev:[13]},
  {t:'theme',q:'What is the theme of this story?',a:'Telling the truth beats hiding a mistake.',
   d:['Old telescopes are too hard for children to use.','Borrowing things is always a bad idea.','Glue can fix almost any problem.'],ev:[8,12,13]}]},

{id:'g5n01',g:5,type:'n',title:'Built for the Desert',text:[
  'A camel can walk through a hot desert for days with very little to drink.',
  'Many people believe that its hump holds water, but the hump actually stores fat.',
  'When food is hard to find, the camel\'s body uses this fat for energy, and the hump shrinks.',
  'A thirsty camel can also gulp a huge amount of water in just a few minutes.',
  'Its body is built for the desert in many other ways.',
  'Wide, flat feet spread out like snowshoes, so the camel does not sink into soft sand.',
  'Long eyelashes in two rows keep blowing sand out of its eyes.',
  'It can even close its nostrils to keep sand from getting in.',
  'A thick coat does more than keep a camel warm.',
  'It also shields the animal\'s skin from the hot sun.',
  'For thousands of years, people have counted on camels to carry goods and travelers across deserts.',
  'It is no surprise that camels are often called ships of the desert.',
  'Few other large animals are so well suited to such dry, hot, and sandy lands all year long.'],
 qs:[
  {t:'infer',q:'Why would a camel\'s hump shrink after a long trip?',a:'The camel used up fat when food was scarce.',
   d:['The camel drank all the water in the hump.','The camel lost its thick coat.','The camel grew too tired to eat.'],ev:[2,1]},
  {t:'compare',q:'How is the camel\'s hump different from what many people think?',a:'It stores fat, not water.',
   d:['It stores water, not fat.','It stores sand, not fat.','It holds air to keep the camel cool.'],ev:[1]},
  {t:'pov',q:'How does the author seem to feel about camels?',a:'Admiring of how well they fit the desert',
   d:['Worried that they are in danger','Bored by their slow walk','Sure that they are not very useful'],ev:[11,12]},
  {t:'vocab',q:'In this passage, "shields" means...',a:'guards from harm',
   d:['warms up','makes brighter','points toward'],ev:[9]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how camels live in deserts',
   d:['To persuade readers to ride camels','To tell a story about a lost camel','To compare camels with horses'],ev:[0,1,5,6,7]}]},

{id:'g5n02',g:5,type:'n',title:'Two Ways to Cross a River',text:[
  'Long ago, people crossed rivers by laying a log or a flat stone across the water.',
  'Today, builders use two clever designs to carry roads over much wider gaps: the arch bridge and the suspension bridge.',
  'An arch bridge is built from a curved shape.',
  'When a heavy truck rolls across, the curve pushes the weight down and outward to strong supports at each end.',
  'Because the load spreads this way, stone arches built by ancient Romans still stand today.',
  'A suspension bridge works in a very different way.',
  'Tall towers rise from the riverbed, and thick steel cables hang between them in long curves.',
  'Smaller cables drop from these curves and hold up the flat road below.',
  'The main cables are anchored deep in the ground at both ends.',
  'Instead of pushing the weight, the cables pull, and steel is very good at being pulled.',
  'This is why suspension bridges can cross much wider spaces than arch bridges can.',
  'Arch bridges, however, are usually simpler and cheaper to build over narrow rivers.',
  'Engineers pick the design that best fits the place.',
  'Whichever they choose, a good bridge must be strong enough to carry its own weight plus everyone on it.'],
 qs:[
  {t:'infer',q:'Why would engineers pick a suspension bridge for a very wide river?',a:'Its cables let it cross wide gaps.',
   d:['It is always cheaper than an arch.','It is made of stone that lasts longer.','It needs no towers or supports.'],ev:[10,9]},
  {t:'compare',q:'How do the two kinds of bridges handle weight?',a:'Arches push it to the ends; suspension cables pull.',
   d:['Arches hang it from cables; suspension bridges push.','Both of them send it straight down into the water.','Both of them use stone blocks to hold it up.'],ev:[3,7,9]},
  {t:'pov',q:'Which statement best shows the author\'s view of choosing a bridge design?',a:'The best design depends on the place.',
   d:['Suspension bridges are always the best choice.','Arch bridges are too old to be useful.','Builders should avoid wide rivers.'],ev:[12]},
  {t:'vocab',q:'In this passage, "anchored" means...',a:'held firmly in place',
   d:['painted a bright color','lifted high into the air','cut into two parts'],ev:[8]},
  {t:'purpose',q:'The author wrote this passage mostly to...',a:'explain how two kinds of bridges work',
   d:['persuade towns to build more arch bridges','tell about a famous trip across a river','teach readers how to cross water on a log'],ev:[1,3,7,10]}]},

{id:'g5n03',g:5,type:'n',title:'Reading the Rings of a Tree',text:[
  'If you look at the cut end of a tree trunk, you can see a pattern of rings, like ripples in a pond.',
  'Each ring is one year of the tree\'s life.',
  'Counting the rings tells you how old the tree was.',
  'Every year, a tree grows a new layer of wood just under its bark.',
  'In spring and early summer, growth is fast, and the wood is light in color.',
  'Later, growth slows, and the wood becomes darker and denser.',
  'One light band and one dark band together make a single ring.',
  'The width of a ring also holds clues.',
  'In a year with plenty of sun and rain, the tree grows a lot, so the ring is wide.',
  'In a dry or very cold year, the ring is narrow.',
  'Scientists study rings from old trees to learn about the weather long ago.',
  'They often take a thin core with a hollow drill, so the tree does not have to be cut down.',
  'By matching patterns from many trees, they can measure time back thousands of years.',
  'A tree can be thought of as a diary of its own life.'],
 qs:[
  {t:'infer',q:'What can you tell about a year when a tree\'s ring is very narrow?',a:'The weather was dry or very cold.',
   d:['The tree was cut down early.','The tree grew a lot that year.','The wood turned light in color.'],ev:[9,8]},
  {t:'compare',q:'How is wood grown in spring different from wood grown later?',a:'Spring wood is lighter, and later wood is darker.',
   d:['Spring wood is darker, and later wood is lighter.','Spring wood is softer, and later wood is wetter.','Spring wood is thinner, and later wood is hollow.'],ev:[4,5]},
  {t:'pov',q:'How does the author see an old tree?',a:'As a record of the past',
   d:['As a danger to people','As a useless piece of wood','As a toy for scientists'],ev:[13,10]},
  {t:'vocab',q:'In this passage, "denser" means...',a:'packed more tightly',
   d:['much lighter in weight','easier to bend','brighter in color'],ev:[5]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain what tree rings can tell us',
   d:['To persuade readers to plant trees','To describe a trip to the forest','To teach how to cut down a tree'],ev:[1,2,8,10]}]},

{id:'g5n04',g:5,type:'n',title:'From Sand to Glass',text:[
  'Windows, jars, and eyeglasses all start with something as plain as sand.',
  'To make glass, workers mix sand with a little soda ash and limestone.',
  'The mixture goes into a furnace that is far hotter than any kitchen oven.',
  'At that heat, the sand melts into a glowing, thick liquid.',
  'While it is still soft, the glass can be shaped in several ways.',
  'A glassblower gathers some on the end of a long pipe and blows into it, like inflating a balloon.',
  'Factories make flat window glass in another way.',
  'They let the hot liquid float on melted tin, where it spreads out smooth and flat.',
  'Another method presses the soft glass into a mold to make jars and bottles.',
  'When the glass cools, it becomes hard and clear.',
  'Glass has a special advantage over many materials.',
  'It can be melted and shaped into new objects again and again without losing its quality.',
  'That makes glass one of the easiest things to recycle.',
  'So an old jar from your kitchen might be melted and become a brand new bottle on the shelf next year.'],
 qs:[
  {t:'infer',q:'Why do factories float melted glass on melted tin?',a:'To let it spread out smooth and flat',
   d:['To cool it down very fast','To turn it back into sand','To color it bright blue'],ev:[7,6]},
  {t:'compare',q:'How is blown glass different from window glass?',a:'Blown glass is shaped by air; window glass is floated.',
   d:['Blown glass is floated; window glass is shaped by air.','Blown glass is made of tin; window glass is made of sand.','Blown glass is pressed; window glass is blown.'],ev:[5,7]},
  {t:'pov',q:'What does the author think is special about glass?',a:'It can be recycled again and again.',
   d:['It is cheap to make.','It is heavier than most things.','It is very hard to break.'],ev:[11,12]},
  {t:'vocab',q:'In this passage, "advantage" means...',a:'a helpful strength',
   d:['a kind of danger','an old tool','a high price'],ev:[10]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how glass is made and reused',
   d:['To persuade readers to buy windows','To tell a story about a glassblower','To compare sand with tin'],ev:[1,3,5,7,12]}]},

{id:'g5n05',g:5,type:'n',title:'Gift of the Nile',text:[
  'Ancient Egypt was mostly desert, yet one of the world\'s first great civilizations grew there.',
  'The reason was the Nile River, which flows north through the dry land to the sea.',
  'Each summer, heavy rains far to the south made the river rise and spill over its banks.',
  'When the water drained away, it left behind a layer of rich, dark mud called silt.',
  'Farmers planted wheat and barley in this fertile soil, and harvests were large.',
  'Egyptians watched the river closely, because a flood that was too high or too low could bring hard times.',
  'The Nile also gave them papyrus, a tall reed that grows along its banks.',
  'Workers cut the stems into strips, pressed them together, and dried them into smooth sheets for writing.',
  'Papyrus was lighter and easier to carry than the clay tablets used in other lands.',
  'Boats sailed up and down the river carrying grain, stone, and people.',
  'The current helped boats travel north, while the wind helped them sail south.',
  'Long ago, a Greek writer called Egypt the gift of the Nile, and it is easy to see why.'],
 qs:[
  {t:'infer',q:'Why would a flood that never came be a problem for Egyptians?',a:'Fields would get no fresh silt.',
   d:['The boats could not carry any stone.','The papyrus would grow too tall.','The desert would turn into a lake.'],ev:[3,5]},
  {t:'compare',q:'How was papyrus different from clay tablets?',a:'Papyrus was lighter and easier to carry.',
   d:['Papyrus was heavier and harder to carry.','Papyrus was used in other lands, but tablets were not.','Papyrus was made from mud, and tablets were made from reeds.'],ev:[7,8]},
  {t:'pov',q:'What does the author think about the Nile\'s importance?',a:'Egypt owed much of its success to the river.',
   d:['The river brought more trouble than good to farmers.','The desert mattered more than the river did.','Only farmers needed the river.'],ev:[11]},
  {t:'vocab',q:'In this passage, "fertile" means...',a:'good for growing crops',
   d:['dry and cracked like old clay','covered by water','hard to dig'],ev:[4]},
  {t:'purpose',q:'Why did the author most likely write this passage?',a:'To explain how a river helped Egypt grow',
   d:['To persuade readers to take a trip to the desert','To tell a story about a farmer','To show how to build a boat'],ev:[1,3,4,6,11]}]}
]);

// ---- grade 6 (P2-29): 230-300 words, 5 questions: central idea, inference, figurative meaning, best evidence, author's purpose or claim ----
COMPSPEC[6]={words:[230,300],sent:24,maxSent:34,fk:10.5,need:['main','infer','figure','evidence']};
compAdd([
{id:'g6f01',g:6,type:'f',title:'The Silent Foghorn',text:[
  'Nell had lived her whole life on Gull Rock, where her grandfather kept the lighthouse.',
  'Every foggy night, the great foghorn gave three low blasts to warn the fishing boats away from the rocks.',
  'Then one gray evening, the horn coughed, rattled, and went quiet.',
  '"The motor is worn out," Grandpa said, wiping oil from his hands. "The part I need will not arrive until Friday."',
  'Nell stared out at the fog, which pressed against the window like a wet wool blanket.',
  'Three boats were still out on the water, and none of them could see the lamp through the thick air.',
  'Grandpa paced the floor, but Nell was thinking hard.',
  'She remembered the old brass bell in the shed, which her great-grandmother had rung to call the crews home.',
  '"Grandpa, a bell can carry across water too," she said.',
  'He frowned, and then a slow smile spread across his face.',
  'Together they dragged the heavy bell to the rocky edge of the island and hung it from an iron post.',
  'Nell took the rope and pulled three times, waited, and pulled three times again, the same pattern as the horn.',
  'Hour after hour her arms ached and her hands stung, but she kept the rhythm steady.',
  'Near midnight, a faint horn answered from the dark, and then another, and then another.',
  'One by one, the boats slid out of the fog and turned toward the harbor, safe.',
  'In the morning, Grandpa set the old bell on a shelf inside the lighthouse. "Some tools," he said, "just wait for their turn."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea of the story?',a:'Nell finds a new use for an old bell',
   d:'Fog is the greatest danger a lighthouse keeper faces|A broken motor can be fixed with a little oil|Grandparents always know the best way to work'.split('|'),ev:[7,8,10,11,13]},
  {t:'infer',q:'Why did Grandpa frown before he smiled?',a:'He first had to think about her idea',
   d:'He thought the bell was too valuable to use|He was upset that Nell had spoken up|He had not heard what Nell said'.split('|'),ev:[8,9]},
  {t:'figure',q:'The fog "pressed against the window like a wet wool blanket." This comparison shows that the fog was...',a:'thick and heavy',
   d:'warm and comforting|thin and patchy|quick to disappear'.split('|'),ev:[4]},
  {t:'evidence',q:'Which detail best shows that Nell kept going even though it hurt?',a:'"her arms ached and her hands stung"',
   d:'"She remembered the old brass bell in the shed"|"a faint horn answered from the dark"|"Nell stared out at the fog"'.split('|'),ev:[12]},
  {t:'purpose',q:'Why does the author end with Grandpa saying that some tools "just wait for their turn"?',a:'To show old things still have value',
   d:'To explain why the motor broke down|To hint that Grandpa will sell the bell|To show that Nell wants all new tools'.split('|'),ev:[15]}]},

{id:'g6f02',g:6,type:'f',title:'The Wobbling Robot Arm',text:[
  'Rosa had spent three weeks building a robot arm for the science fair, and she was sure it would win.',
  'It could lift a cup, turn, and set the cup down, all on its own.',
  'But on the morning of the fair, the arm shook like a leaf in the wind and spilled the cup across the table.',
  'Rosa tightened every screw, yet the wobble remained.',
  'Her classmate Dev, whose own project was only a plain chart about soil, watched from the next table.',
  '"Can I try something?" he asked quietly.',
  'Rosa hesitated, because she did not think he could possibly help.',
  'But the judges were only twenty minutes away, so she nodded.',
  'Dev did not touch the arm at all. He looked at the table and pressed on one corner.',
  '"Your table is uneven," he said. "Every time the arm swings, the whole thing rocks."',
  'Rosa felt her cheeks grow warm. She had checked every part of the robot except the one thing under it.',
  'Dev folded a card into a small square and slid it beneath the short leg.',
  'The arm lifted the cup, turned, and set it down without a drop spilled.',
  'The judges did not give Rosa the first prize, which went to a team with a solar oven.',
  'But they praised her robot, and Rosa walked straight to Dev\'s table.',
  '"Your sharp eyes saved my project," she said. "I am sorry I thought yours was too simple to matter."'],
 qs:[
  {t:'main',q:'What is the central idea of this story?',a:'Help can come from unexpected people',
   d:'Science fairs are won by the best builders|A wobbly robot can never be repaired|Charts are better projects than robots'.split('|'),ev:[4,9,12,15]},
  {t:'infer',q:'Why did Rosa\'s cheeks grow warm?',a:'She was embarrassed by her own mistake',
   d:'She was angry that Dev had touched her robot|She was excited about winning the prize|She was hot from standing near the table'.split('|'),ev:[9,10]},
  {t:'figure',q:'The arm "shook like a leaf in the wind." This means the arm was...',a:'trembling and unsteady',
   d:'moving smoothly and silently|spinning in fast circles|breaking into small pieces'.split('|'),ev:[2]},
  {t:'evidence',q:'Which detail shows that Rosa at first looked down on Dev?',a:'"she did not think he could possibly help"',
   d:'"Rosa tightened every screw"|"The judges did not give Rosa the first prize"|"he asked quietly"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author mention that the first prize went to a team with a solar oven?',a:'To show winning was not the main point',
   d:'To suggest that the judges were not fair|To explain why Dev\'s chart did not win|To show that robots never win prizes'.split('|'),ev:[13,14,15]}]},

{id:'g6f03',g:6,type:'f',title:'Water for Alder Creek',text:[
  'By midsummer, the spring that fed the village of Alder Creek had slowed to a trickle.',
  'Gardens drooped, and the town\'s only pump coughed up more air than water.',
  'Neighbors gathered in the square, and the talk grew louder with every minute.',
  '"We should dig a deeper well," said one man. "Or haul water from the lake," said another.',
  'Twelve-year-old Teo listened from the back, holding a bucket he knew was nearly empty.',
  'Both plans would take weeks, and weeks was longer than the gardens could wait.',
  'He thought about the spring itself. A storm last month had knocked trees across the hillside path, and no one had gone up to look.',
  '"Maybe the water is not gone," he said. "Maybe it is only stuck."',
  'A few adults smiled kindly, but nobody moved.',
  'So the next morning, Teo and his sister Ana climbed the hill alone, carrying gloves and a shovel.',
  'Near the top, they found the channel jammed with branches, leaves, and one broken log, with a pool of clear water backed up behind it.',
  'The two of them tugged and lifted for an hour, until their arms shook.',
  'When the last branch slid free, the water leapt forward and raced down the channel, laughing over the stones.',
  'By afternoon, the pump in the square was running strong again.',
  'The villagers were quiet for a moment. Then the man who had wanted a new well tipped his hat to Teo.',
  '"Next time," he said, "we ask the spring before we dig."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea?',a:'A close look can beat a big plan',
   d:'A village should always dig a deeper well|Storms are the cause of every dry summer|Children are stronger than adults in a crisis'.split('|'),ev:[6,7,10,12,15]},
  {t:'infer',q:'Why did the adults smile kindly but not follow Teo?',a:'They doubted a boy\'s guess was worth a climb',
   d:'They were too busy hauling water from the lake|They had already cleared the hillside path|They were afraid of the steep hill'.split('|'),ev:[7,8]},
  {t:'figure',q:'The water raced down the channel, "laughing over the stones." This phrase suggests the water was moving...',a:'quickly and happily',
   d:'slowly and angrily|quietly and carefully|coldly and silently'.split('|'),ev:[12]},
  {t:'evidence',q:'Which sentence best shows that the storm caused the problem?',a:'"A storm last month had knocked trees"',
   d:'"Gardens drooped"|"Neighbors gathered in the square"|"The two of them tugged and lifted for an hour"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author end with the man\'s remark about asking the spring before digging?',a:'To show that the adults learned from Teo',
   d:'To show that he still wants a new well|To explain how the pump was fixed|To suggest that the spring will dry up again'.split('|'),ev:[14,15]}]},

{id:'g6f04',g:6,type:'f',title:'Marisol\'s Map',text:[
  'When Marisol\'s family moved to Pine Street, the whole neighborhood felt like a book written in a language she could not read.',
  'Every house looked the same to her, and every face belonged to a stranger.',
  'At school she ate lunch quietly and counted the minutes until she could go home.',
  'One rainy Saturday, she took out a pencil and a big sheet of paper and began to draw a map of the street.',
  'She drew her own house first, then the corner store, then the crooked maple tree by the bus stop.',
  'But soon she ran out of things to draw, and the map stayed mostly empty, like a table set for guests who had not arrived.',
  'The next day she carried the map up the street and knocked on a door.',
  '"I am making a map," she said, her voice barely a whisper. "Is there anything on this block that should be on it?"',
  'The woman who answered laughed. "You must add the pond behind the library, where the ducks sleep!"',
  'At the next house, a boy told her about a shortcut through the alley, and at the third, an old man described a bakery that opened at five every morning.',
  'By dusk, Marisol\'s paper was crowded with ink, arrows, and tiny drawings, and her pencil had worn down to a stub.',
  'More than that, she now knew eleven names she had not known before.',
  'On Monday, she pinned the map to the school bulletin board, and soon a small crowd gathered.',
  '"That is my street!" someone shouted. "You forgot the dog park!"',
  'Marisol grinned, picked up her pencil, and added it.'],
 qs:[
  {t:'main',q:'What is the central idea of the story?',a:'Reaching out turns a strange place into home',
   d:'Drawing is the best way to pass a rainy day|Every neighborhood has a pond with ducks|Shy people should not move to a brand new town'.split('|'),ev:[2,7,11,12,14]},
  {t:'infer',q:'Why was Marisol\'s voice barely a whisper at the first door?',a:'She felt shy about knocking',
   d:'She did not want anyone else to hear|She was tired from all her drawing|She was angry about moving away'.split('|'),ev:[7]},
  {t:'figure',q:'The neighborhood felt "like a book written in a language she could not read." This means it seemed...',a:'strange and hard to understand',
   d:'full of libraries and stories|bright and easy to enjoy|noisy and crowded with visitors'.split('|'),ev:[0,1]},
  {t:'evidence',q:'Which detail best shows that the map did more than show places?',a:'"eleven names she had not known before"',
   d:'"her pencil had worn down to a stub"|"the crooked maple tree by the bus stop"|"a bakery that opened at five every morning"'.split('|'),ev:[11]},
  {t:'purpose',q:'Why does the author end with Marisol adding the dog park?',a:'To show she now belongs on the street',
   d:'To prove that her first map was wrong|To explain why dogs live on Pine Street|To suggest that she will draw a second map'.split('|'),ev:[13,14]}]},

{id:'g6f05',g:6,type:'f',title:'The Tuba and the Train',text:[
  'Jonah loved the tuba because nobody could ignore it.',
  'When he blew, the low notes rolled across the band room and rattled the music stands.',
  'Mr. Lund, the band director, kept raising his hand to ask for softer playing, but Jonah thought softer meant smaller, and he did not want to be small.',
  'Before the spring concert, the flutes and clarinets complained that they could not hear themselves.',
  '"Your tuba is a freight train," whispered one clarinet player.',
  'Jonah\'s face burned, and that night he hid his horn in the closet and decided to quit.',
  'His older sister, who played in a community orchestra, found him sulking. "Do you know what the best tuba players do?" she asked. "They listen more than they play."',
  'She explained that a tuba is like the floor of a house: if the floor is steady, everything above it can stand.',
  'The next day, Jonah took out his horn and played softly while he listened to the melody above him.',
  'For the first time, he noticed how the flutes rose and fell like birds, and how his low notes could cradle them.',
  'At the concert, he matched his volume to the clarinets in the quiet parts and swelled only when the whole band swelled.',
  'When the last chord faded, the audience stayed silent for a heartbeat, then burst into applause.',
  'Afterward, the clarinet player who had teased him smiled. "Today," she said, "I could finally hear the whole song."'],
 qs:[
  {t:'main',q:'Which statement best expresses the central idea?',a:'Strength helps most when it supports the group',
   d:'Band directors should always ask for louder playing|The tuba is the hardest instrument to learn|Quitting is the best answer to teasing'.split('|'),ev:[2,7,10,12]},
  {t:'infer',q:'Why did Jonah hide his horn in the closet?',a:'He felt hurt and embarrassed',
   d:'He thought the horn was broken|He wanted to trade it for a flute|He planned to practice in secret'.split('|'),ev:[4,5]},
  {t:'figure',q:'The clarinet player says, "Your tuba is a freight train." She means that Jonah\'s playing was...',a:'loud and overpowering',
   d:'slow but very pleasant|smooth and easy to follow|too quiet to be heard'.split('|'),ev:[3,4]},
  {t:'evidence',q:'Which detail shows Jonah put his sister\'s advice into action at the concert?',a:'"he matched his volume to the clarinets"',
   d:'"Jonah\'s face burned"|"hid his horn in the closet"|"the audience stayed silent for a heartbeat"'.split('|'),ev:[10]},
  {t:'purpose',q:'Why does the author include the sister\'s comparison of a tuba to the floor of a house?',a:'To show that quiet roles matter',
   d:'To explain how houses are built|To show that she dislikes loud music|To prove tubas are the loudest instruments'.split('|'),ev:[7]}]},

{id:'g6n01',g:6,type:'n',title:'Riding the Tides',text:[
  'If you stand on a beach for six hours, you will notice that the sea does not stay still.',
  'The water creeps up the sand, covers the rocks, and later slides back out again.',
  'This rising and falling is called the tide, and it follows the moon.',
  'The moon\'s gravity pulls on everything on Earth, but water can move, so the ocean bulges toward the moon.',
  'A second bulge forms on the opposite side of Earth, because the whole planet is pulled toward the moon more strongly than the far water is.',
  'As Earth spins, a coastline passes through both bulges, so most coasts have two high tides and two low tides each day.',
  'The sun pulls on the ocean as well, but its tide-making effect is only about half the moon\'s, because the sun is so much farther away.',
  'When the sun, Earth, and moon line up at new moon and full moon, their pulls combine, and the tides grow extra large.',
  'These are called spring tides, even though they have nothing to do with the season.',
  'When the moon is at a quarter phase, the pulls work against each other, and the tides are smaller, called neap tides.',
  'Tides matter to people in many ways.',
  'Sailors in shallow harbors wait for high water so that their ships will not scrape the bottom.',
  'Walkers on the shore check tide tables so that rising water does not trap them on a narrow path.',
  'Scientists understand tides so well that these tables can be printed years ahead of time.',
  'The sea may look as if it is simply breathing in and out, but it is really answering a call from the moon.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'The moon makes the ocean rise and fall',
   d:'Sailors need tables to find harbors|The sun is the strongest force on Earth|Beaches change shape every season'.split('|'),ev:[2,3,5]},
  {t:'infer',q:'Based on the passage, what would be true of a shallow harbor at low tide?',a:'Ships could scrape the bottom',
   d:'Ships could sail in more easily|The tide would be at its highest|Sailors would not need tide tables'.split('|'),ev:[11]},
  {t:'figure',q:'The sea is "answering a call from the moon." This phrase means the ocean is...',a:'reacting to the moon\'s pull',
   d:'making noise at night|chasing the moon across the sky|sending signals to sailors'.split('|'),ev:[14,3]},
  {t:'evidence',q:'Which sentence best shows that the sun has less effect on tides than the moon?',a:'"its tide-making effect is only about half the moon\'s"',
   d:'"the ocean bulges toward the moon"|"the tides grow extra large"|"these tables can be printed years ahead"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author point out that spring tides have nothing to do with the season?',a:'To clear up a possible mix-up about the name',
   d:'To argue that spring is the best time to visit a beach|To show that tides change with the weather|To explain how the sun heats the ocean'.split('|'),ev:[8]}]},

{id:'g6n02',g:6,type:'n',title:'How Bees Share Directions',text:[
  'A honeybee that finds a patch of flowers has a problem, because the news is useless unless she can tell her sisters.',
  'Bees solve this with a dance, performed in the dark hive on the upright wall of the honeycomb, where the comb becomes a message board.',
  'When the flowers are very close, the bee runs in small circles.',
  'When they are farther away, she dances a figure eight with a straight middle run, during which she wiggles her whole body.',
  'That wiggling run is called the waggle.',
  'If the waggle points straight up the comb, the flowers lie in the same direction as the sun.',
  'If it points to the right of straight up, the flowers lie to the right of the sun.',
  'The length of the waggle tells the distance, since the longer the run, the farther away the flowers are.',
  'Other bees crowd close and touch the dancer with their antennae, learning the scent of the flowers she carries.',
  'Then they fly out and find the patch for themselves.',
  'Because the sun moves across the sky, a dancer who keeps dancing for hours slowly changes her angle to match.',
  'Researchers have confirmed this code by building a small robot bee that copied the dance, and real bees flew to the place the robot pointed.',
  'A brain smaller than a sesame seed can hold a message that carries both a direction and a distance.',
  'The waggle dance is one of the few animal signals that is known to share exact information with others of its kind.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Honeybees use a dance to share where food is',
   d:'Bees build honeycombs in the dark|Robot bees can replace real bees|Flowers grow best in the direction of the sun'.split('|'),ev:[0,1,5,7,13]},
  {t:'infer',q:'What would most likely happen if a dancing bee gave the wrong angle?',a:'Other bees would search the wrong way',
   d:'The hive would move to a new tree|The other bees would stop eating honey|The flowers would grow in the new place'.split('|'),ev:[5,6,9]},
  {t:'figure',q:'The honeycomb "becomes a message board." This phrase means that the comb is...',a:'a place to share information',
   d:'a wall covered in paper notes|a surface the bees paint on|a spot where bees rest after work'.split('|'),ev:[1]},
  {t:'evidence',q:'Which sentence shows that distance is part of the dance\'s message?',a:'"the longer the run, the farther away"',
   d:'"the bee runs in small circles"|"touch the dancer with their antennae"|"the flowers lie to the right of the sun"'.split('|'),ev:[7]},
  {t:'claim',q:'Which claim does the author make about the waggle dance?',a:'It shares exact information',
   d:'It is the loudest sound a bee makes|It is easy for people to copy|It is only done by the oldest bees'.split('|'),ev:[12,13]}]},

{id:'g6n03',g:6,type:'n',title:'Roads That Built an Empire',text:[
  'More than two thousand years ago, the Roman government began paving roads that would eventually stretch across Europe, North Africa, and parts of Asia.',
  'The roads were built for soldiers, but they soon carried merchants, messengers, and ordinary travelers too.',
  'Roman engineers dug a trench and filled it in layers, with large stones at the bottom, then gravel and sand, and then a top of fitted flat stones.',
  'The surface curved slightly upward in the middle, so rain ran off into ditches on both sides and the road stayed dry.',
  'Whenever possible, the builders made the road straight, because a straight line is the shortest way to travel.',
  'Where a river or valley was in the way, they built bridges and arches, and some still stand today.',
  'Stone markers along the roads told travelers how far they were from the nearest town, a help to anyone tired or lost.',
  'Messages moved far faster than a single rider could manage, because riders changed horses at stations along the route.',
  'With such roads, the government could send soldiers to trouble spots, collect taxes, and move grain to hungry cities.',
  'Historians agree that the roads helped hold the huge empire together, like threads in a woven cloth.',
  'When the empire weakened, many roads went unrepaired, yet their routes lasted.',
  'Many highways in Europe today still follow the paths that Roman builders chose, which shows how well those paths were planned.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Roman roads helped connect a large empire',
   d:'Roman soldiers preferred to travel by river|Straight lines are always the best design|Only messengers were allowed on the roads'.split('|'),ev:[1,7,8,9]},
  {t:'infer',q:'Which conclusion is best supported by the passage?',a:'Roman engineers built roads to last',
   d:'Roman roads were built in a single year|Roman builders did not care about rain|Travelers in Rome never needed bridges'.split('|'),ev:[2,3,5,11]},
  {t:'figure',q:'The roads were "like threads in a woven cloth." This comparison shows that the roads...',a:'tied the empire together',
   d:'were made of soft fabric|were too thin to be useful|could easily be pulled apart'.split('|'),ev:[9]},
  {t:'evidence',q:'Which detail best supports the idea that Roman roads were built to last?',a:'"some still stand today"',
   d:'"The roads were built for soldiers"|"told travelers how far they were"|"riders changed horses at stations"'.split('|'),ev:[5]},
  {t:'claim',q:'Which claim does the author make about Roman roads?',a:'They helped the empire stay united',
   d:'They were more useful than Roman ships|They were built mainly for sightseeing|They caused the empire to grow too large'.split('|'),ev:[8,9]}]},

{id:'g6n04',g:6,type:'n',title:'Why Leaves Change Color',text:[
  'In spring and summer, leaves are green because they are packed with chlorophyll, a substance that captures sunlight.',
  'The tree uses that light to turn air and water into sugar, which is its food.',
  'Yet green was never the leaf\'s only color.',
  'Yellow and orange pigments called carotenoids have been in the leaf all along, hidden beneath the green.',
  'As autumn arrives, the days grow shorter and the nights cooler.',
  'The tree senses these changes and begins to seal off the base of each leaf stem, closing the tiny tubes that carry water and food.',
  'Without a fresh supply of water, the leaf stops making chlorophyll, and the green slowly fades.',
  'Now the yellow and orange are revealed, as if someone had pulled a curtain aside.',
  'Reds and purples have a different story.',
  'Some trees make a new pigment in autumn from sugars trapped in the leaf.',
  'Bright, sunny days and cool nights help produce plenty of it, which is why some years the red is more brilliant than others.',
  'Brown comes from waste left in the leaf after the other colors are gone.',
  'At last, a thin layer of cells at the base of the stem weakens, and the leaf drops.',
  'The tree is not being wasteful.',
  'By letting go of leaves it could not keep supplied through winter, when water is frozen and sunlight is weak, the tree saves its energy.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Leaf colors change as the tree changes',
   d:'Trees lose their leaves because of wind|Red is the most common color in nature|Leaves are only green in the spring'.split('|'),ev:[3,6,7,10,14]},
  {t:'infer',q:'Why might a cloudy, warm autumn make the reds less brilliant?',a:'Less red pigment would form',
   d:'The trees would grow new green leaves|The yellow pigment would turn brown|The leaves would drop in summer'.split('|'),ev:[10]},
  {t:'figure',q:'The yellow and orange are revealed "as if someone had pulled a curtain aside." This means the colors...',a:'had been hidden from view',
   d:'were painted on by the tree|were blown in by the wind|were brand new to the leaf'.split('|'),ev:[7,3]},
  {t:'evidence',q:'Which sentence best shows that yellow was in the leaf before autumn?',a:'"have been in the leaf all along"',
   d:'"the days grow shorter and the nights cooler"|"the leaf stops making chlorophyll"|"a thin layer of cells at the base"'.split('|'),ev:[3]},
  {t:'purpose',q:'Why does the author end by saying the tree is "not being wasteful"?',a:'To show leaf loss helps the tree survive',
   d:'To argue that trees should keep their leaves|To explain why leaves turn red and purple|To warn that leaves can harm a tree'.split('|'),ev:[13,14]}]},

{id:'g6n05',g:6,type:'n',title:'Coral Reefs, Cities Under the Sea',text:[
  'A coral reef looks like a garden of rock, but it is built by animals.',
  'Each coral polyp is a soft creature with tentacles, usually only a few millimeters across.',
  'A polyp takes calcium from seawater and uses it to build a hard cup of limestone around its body.',
  'When polyps die, their skeletons remain, and new polyps build on top, so a reef grows very slowly over thousands of years.',
  'Living inside the polyps are tiny algae that make food from sunlight and share some of it with the coral.',
  'This is why reefs need clear, shallow, sunlit water, and why most of them form in warm seas.',
  'Reefs cover only a tiny part of the ocean floor, yet scientists estimate that about a quarter of all ocean species spend part of their lives there.',
  'Fish hide among the branches, crabs squeeze into cracks, and young sea creatures grow up in the shelter.',
  'A reef is a crowded city with food, homes, and nurseries all in one place.',
  'Reefs also protect coastlines by breaking the force of waves during storms.',
  'But corals are sensitive to change.',
  'If the water becomes too warm, polyps push out their algae and turn pale, an event called bleaching.',
  'A bleached coral is not yet dead and may recover if cooler water returns soon.',
  'That is why keeping ocean water clean and cool matters so much to reefs.'],
 qs:[
  {t:'main',q:'What is the central idea of the passage?',a:'Reefs are animal-built homes for sea life',
   d:'Reefs are made of rocks that grow in the dark|Warm water is harmful to all ocean animals|Polyps live longer than other sea creatures'.split('|'),ev:[0,2,6,8]},
  {t:'infer',q:'Why would a reef most likely fail to grow in deep, dark water?',a:'The algae inside need sunlight',
   d:'Crabs cannot live in the cold|Waves would break the limestone cups|Polyps cannot make calcium at all'.split('|'),ev:[4,5]},
  {t:'figure',q:'A reef is called "a crowded city." This comparison shows that a reef is...',a:'a busy place full of living things',
   d:'a place with buildings made of stone|a noisy place full of traffic|a quiet place where few animals live'.split('|'),ev:[8,7]},
  {t:'evidence',q:'Which detail best supports the claim that reefs are important to ocean life?',a:'"about a quarter of all ocean species"',
   d:'"usually only a few millimeters across"|"a hard cup of limestone"|"push out their algae and turn pale"'.split('|'),ev:[6]},
  {t:'purpose',q:'Why does the author explain bleaching near the end of the passage?',a:'To show how a change in water can harm a reef',
   d:'To prove that corals are dead rock|To explain how polyps build limestone|To argue that reefs should be moved to cooler seas'.split('|'),ev:[10,11,13]}]}
]);
/* Demo content for the bank format (P1-09). Small on purpose: it proves the format, the validator and the passage panel.
   Real content arrives with the Phase 2 chunks (d-gram.js, d-vocab.js, d-comp.js, ...). There is no demo skill in SK: tests,
   smoke and screenshots register one by hand (see the skill examples in 37-bank.js). */
BANK.demo=[
  {lv:1,q:'One mouse, two ___.',a:'mice',d:['mouses','mices','mouse'],topic:'plurals'},
  {lv:1,q:'The sun is ___ in the sky.',a:'high',d:['hie','hy','hi'],form:'wide',topic:'spelling'},
  {lv:1,q:'Tap the word that tells what the dog does.',sent:'The dog runs fast.',a:'runs',form:'tap',topic:'verbs'},
  {lv:1,q:'Spell the word for a baby cat.',a:'kitten',form:'spell',topic:'spelling'},
  {lv:1,q:'Which one is a color?',a:'green',d:['table','jump','happy'],hint:'A color is what you see when you look at the grass or the sky.',topic:'vocabulary'},
  {lv:1,q:'Which word means the same as big?',a:'large',d:['tiny','slow','soft'],form:'wide',topic:'vocabulary'},
];
PASS.demo=[
  {lv:1,title:'The Red Kite',
    text:'Mia has a red kite. The wind is strong today. She runs to the big hill with her dad. Up goes the kite, high above the trees. '
      +'A little bird flies close to it. Mia laughs and waves. At the end of the day, she winds the string and goes home.',
    qs:[
      {q:'What color is the kite?',a:'red',d:['blue','green','yellow']},
      {q:'Who goes to the hill with Mia?',a:'her dad',d:['her dog','her friend','her teacher'],form:'wide'},
      {q:'Where does the kite fly?',a:'above the trees',d:['under a bridge','in a room','into the water'],form:'wide'},
      {q:'What flies close to the kite?',a:'a little bird',d:['a big plane','a bee','a bat'],form:'wide'},
      {q:'What does Mia do at the end of the day?',a:'goes home',d:['goes to sleep','buys a kite','swims'],form:'wide'},
    ]},
];
/* ---------- Discover: science for K-2 (P2-36; CURRICULUM section 6, Lv 1 column) ---------- */
/* Three banks, one stop each: BANK.sci_life (living things), BANK.sci_earth (sky and Earth), BANK.sci_phys (push, pull, stuff,
   sound, light). P2-37 adds levels 2 and 3 to the same banks, the Science 3-6 items, and geography and civics.
   Built once at load from the rows below. Nothing here uses rnd(): the same file always gives the same items.
   Row = question | right answer | wrong answers (split by ;) | topic | picture (art name,emoji) | hint
   The picture and the hint are optional. A missing hint is the topic's own hint (DISC_HINT). A hint teaches the method and never
   names the answer. A picture shows the subject of the question (the grown-up animal, the weather), never the answer's object,
   and goes through picFor (BANK engine em field). Every fact is settled textbook science, stated the way a K-2 book states it.
   No item needs a map or a picture to be answered: a picture only helps. tools/test.js ("Discover science K-2 P2-36") checks it all. */

const DISC_HINT = {
  // sci_life
  living: 'Living things grow, need food and water, and can have young. Ask whether this one does those things.',
  babies: 'Think of a farm or a zoo. Say the grown-up animal, then think what its young one is called.',
  covers: 'Picture the animal and look at what its body is covered with.',
  habitat: 'Think about where you have seen this animal in a book or at the zoo.',
  plants: 'Picture a whole plant from the bottom to the top. Each part has its own job.',
  needs: 'Think about what you need every day to stay healthy and strong.',
  senses: 'Think about which part of your body does that job. Point to it!',
  // sci_earth
  weather: 'Picture the sky outside. What is it doing, and what would you wear or carry?',
  seasons: 'Think of the year as a circle that goes round and round, with the weather changing a little at a time.',
  daynight: 'Think about the sky. When is it bright and when is it dark? What do you see up there?',
  sunmoon: 'Think about what you can see in the sky in the daytime and what you can see at night.',
  landwater: 'Picture a trip to go and see it. Is it ground you could walk on, or something you would swim in?',
  // sci_phys
  push: 'Think: does the thing move away from you, or toward you?',
  stuff: 'Imagine touching it or looking at it closely. What is it like?',
  soundlight: 'Close your eyes and picture it. What would you hear, or what would you see?',
  solid: 'Imagine spilling it on the floor. Does it spread out, or does it stay in one piece?',
};

/* D4 (the v196 word approvals, option 2): a rock and a coin, drawn (they were emoji that an old tablet shows as an empty box; the float
   or sink lesson asks a young child to know them by sight). Same rules as the object art sets (DESIGN_SYSTEM 6.5; d-art-c.js). A
   pebble shows the rock. tools/test.js "Discover words AUD-DISC-W" checks them. */
Object.assign(ART, {
  rock:
    '<ellipse cx="32" cy="55.5" rx="24" ry="2.6" fill="var(--a-k)" opacity="0.1"/>' +
    '<path fill="var(--a-e3)" d="M8 44Q6 32 16 24Q22 12 36 12Q50 12 55 26Q60 36 57 46Q54 54 40 54H20Q10 54 8 44Z"/>' +
    '<path fill="var(--a-e2)" d="M8 43Q6.5 32 16 24.5Q22 13 35.5 13Q48.5 13 53.5 26Q58 35.5 55.5 44.5Q52.5 52 39.5 52H20Q10 52 8 43Z"/>' +
    '<path fill="var(--a-e)" d="M9 41Q8 32 17 25Q23 14 35 14Q46 14 50 25Q53 33 48 40Q42 47 28 47Q12 48 9 41Z"/>' +
    '<path fill="var(--a-e1)" opacity="0.9" d="M18 26Q24 16 34 16Q40 16 43 20Q34 20 28 25Q22 30 20 36Q15 32 18 26Z"/>' +
    '<path fill="none" stroke="var(--a-e3)" stroke-width="1.6" opacity="0.6" d="M40 24L44 32L41 38M27 40L31 44"/>' +
    '<ellipse cx="24" cy="22" rx="3.4" ry="1.6" fill="var(--a-w)" opacity="0.8" transform="rotate(-40 24 22)"/>',
  coin:
    '<ellipse cx="32" cy="58" rx="18" ry="2.4" fill="var(--a-k)" opacity="0.1"/><circle cx="33" cy="33" r="23" fill="var(--a-y3)"/>' +
    '<circle cx="32" cy="32" r="23" fill="var(--a-y2)"/><circle cx="31.6" cy="31.6" r="21.4" fill="var(--a-y)"/>' +
    '<circle cx="32" cy="32" r="15" fill="none" stroke="var(--a-y2)" stroke-width="2.4"/>' +
    '<path fill="var(--a-y2)" d="M32 22L34.9 28.5L42 29.3L36.7 34.1L38.2 41L32 37.5L25.8 41L27.3 34.1L22 29.3L29.1 28.5Z"/>' +
    '<path fill="none" stroke="var(--a-y1)" stroke-width="2.6" opacity="0.9" d="M14 26Q18 15 29 12.4"/>' +
    '<ellipse cx="21" cy="19" rx="3.6" ry="1.6" fill="var(--a-w)" opacity="0.8" transform="rotate(-40 21 19)"/>',
});

// Grade band of each level (CURRICULUM 6: Lv 1 is K-2, Lv 2 is 3-4, Lv 3 is 5-6). Every item carries it as `grade`.
const DISC_GRADE = {1: 'K-2', 2: '3-4', 3: '5-6'};

/* R-01d: picture answers for Nature Trail (K-2). A K-2 item whose every choice is in this list shows the choices as pictures (bank
   field cp), each with its word under it. Only things a child would name from the picture: no baby animals drawn as grown-ups, no
   actions, no places. Art names are ART drawings where one exists (src/js/16-art-a.js, d-art-b.js, d-art-c.js); the emoji is the
   fallback and is in tools/emoji-allow.txt. DRAW8 (E1): feet shows the pair of feet (d-art-d.js), no longer one foot. */
const DISC_PIC = {
  'a tree': ['tree', '🌳'], 'a rock': ['rock', '🪨'], 'a chair': ['chair', '🪑'], 'a ball': ['ball', '⚽'], 'a daisy': ['daisy', '🌼'],
  'a brick': ['brick', '🧱'], 'a cup': ['cup', '🥤'], 'a shoe': ['shoes', '👟'], 'a goldfish': ['goldfish', '🐠'], 'a pebble': ['rock', '🪨'],
  'a book': ['book', '📖'], 'a toy boat': ['boat', '⛵'], 'a bird': ['bird', '🐦'], 'a flower': ['flower', '🌷'], 'a fish': ['fish', '🐟'],
  'a spoon': ['spoon', '🥄'], 'a frog': ['frog', '🐸'], 'a bee': ['bee', '🐝'], 'a toy robot': ['robot', '🤖'], 'a duck': ['duck', '🦆'],
  'a tulip': ['tulip', '🌷'], 'a bicycle': ['bike', '🚲'], 'a horse': ['horse', '🐴'], 'a rose': ['rose', '🌹'], 'a hen': ['hen', '🐔'],
  'a snowman': ['snowman', '⛄'], 'a rabbit': ['rabbit', '🐰'], 'a sunflower': ['sunflower', '🌻'], 'a turtle': ['turtle', '🐢'],
  'a chick': ['chick', '🐤'], dog: ['dog', '🐶'], cat: ['cat', '🐱'], horse: ['horse', '🐴'], cow: ['cow', '🐄'], sheep: ['sheep', '🐑'],
  hen: ['hen', '🐔'], frog: ['frog', '🐸'], fish: ['fish', '🐟'], duck: ['duck', '🦆'], snake: ['snake', '🐍'], 'a cat': ['cat', '🐱'],
  'a bear': ['bear', '🐻'], 'a sheep': ['sheep', '🐑'], 'a cow': ['cow', '🐄'], 'a pig': ['pig', '🐷'], 'a dog': ['dog', '🐶'],
  'a whale': ['whale', '🐳'], 'water': ['water', '💧'], 'a toy': ['teddy', '🧸'], 'a bed': ['bed', '🛏️'], 'shoes': ['shoes', '👟'],
  'ears': ['ear', '👂'], 'eyes': ['eyes', '👀'], 'nose': ['nose', '👃'], 'hands': ['hand', '✋'], 'feet': ['feet', '🦶'],
  'sunny': ['sun', '☀️'], 'snowy': ['snowflake', '❄️'], 'rainy': ['rain', '🌧️'], 'windy': ['wind', '💨'], 'cloudy': ['cloud', '☁️'],
  'rain': ['rain', '🌧️'], 'wind': ['wind', '💨'], 'snow': ['snowflake', '❄️'], 'an owl': ['owl', '🦉'], 'a robin': ['bird', '🐦'],
  'a butterfly': ['butterfly', '🦋'], 'the moon': ['moon', '🌙'], 'the sun': ['sun', '☀️'], 'a rainbow': ['rainbow', '🌈'], 'sun': ['sun', '☀️'],
  'moon': ['moon', '🌙'], 'stars': ['star', '⭐'], 'clouds': ['cloud', '☁️'], 'rainbows': ['rainbow', '🌈'], 'kites': ['kite', '🪁'],
  'a cloud': ['cloud', '☁️'], 'the wind': ['wind', '💨'], 'a window': ['window', '🪟'], 'a brick wall': ['brick', '🧱'],
  'a wooden door': ['door', '🚪'], 'a sponge': ['sponge', '🧽'], 'a plastic cup': ['cup', '🥤'], 'a mirror': ['mirror', '🪞'],
  'the bald eagle': ['eagle', '🦅'], 'a kangaroo': ['kangaroo', '🦘'], 'a panda': ['panda', '🐼'], 'a lion': ['lion', '🦁'],
  volcano: ['volcano', '🌋'], island: ['island', '🏝️'], desert: ['desert', '🏜️'], beach: ['beach', '🏖️'],
};

// grade: the grade band of a bank whose levels do not follow DISC_GRADE (P2-37: geo_us and civ start at levels 3-4 and 5-6)
// R-01d: a K-2 item is read aloud with its choices and its hint (aloud), and gets picture answers when DISC_PIC has every choice (cp).
// A seventh field, the grid "max;x,y,L;x,y" (R-01d, geo_world 2), draws a coordinate grid with the points the question names.
// RELA-YOUNG: a row starting with ^ has 1st-2nd grade words: g1 (genBank)
function discRows(lv, text, grade) {
  return text.trim().split('\n').map(r => {
    const g1 = r[0] == '^', f = (g1 ? r.slice(1) : r).split('|'), it = {lv, grade: grade || DISC_GRADE[lv], q: f[0], a: f[1], d: f[2].split(';'), topic: f[3]};
    if (g1) it.g1 = 1;
    if (f[4]) it.em = f[4].split(',');
    it.hint = f[5] || DISC_HINT[f[3]];
    if (f[6]) {
      const [mx, ...pts] = f[6].split(';');
      it.grid = {max: +mx, points: pts.map(p => p.split(',').map((v, i) => i < 2 ? +v : v))};
    }
    if (it.grade === 'K-2') {
      it.aloud = true;
      const all = [it.a, ...it.d];
      if (all.every(x => DISC_PIC[x])) it.cp = Object.fromEntries(all.map(x => [x, DISC_PIC[x]]));
    }
    return it;
  });
}

BANK.sci_life = discRows(1, `
Which one is alive?|a tree|a rock;a chair;a ball|living
Which one is alive?|a puppy|a pillow;a pencil;a toy truck|living
Which one is alive?|a daisy|a brick;a cup;a shoe|living
Which one is alive?|a goldfish|a pebble;a book;a toy boat|living
Which one is alive?|a butterfly|a kite;a balloon;a button|living
Which one is alive?|a worm|a sock;a crayon;a marble|living
Which one is NOT alive?|a rock|a bird;a flower;a fish|living
Which one is NOT alive?|a spoon|a frog;a tree;a bee|living
Which one is NOT alive?|a toy robot|a puppy;a tulip;a duck|living
Which one is NOT alive?|a bicycle|a horse;a rose;a hen|living
Which one is NOT alive?|a blanket|a cat;a pine tree;a snail|living
Which one is NOT alive?|a snowman|a rabbit;a sunflower;a turtle|living
Which one needs food and water to live?|a hamster|a doll;a stone;a ball|living
Which thing do ALL living things do?|grow and change|ride a bike;sing songs;read books|living||Think about a tiny seed or a baby, and what happens to it as time goes by.
A baby dog is called a ___.|puppy|kitten;cub;calf|babies|dog,🐶
A baby cat is called a ___.|kitten|puppy;chick;lamb|babies|cat,🐱
A baby cow is called a ___.|calf|foal;lamb;piglet|babies|cow,🐄
A baby sheep is called a ___.|lamb|calf;chick;cub|babies|sheep,🐑
A baby horse is called a ___.|foal|calf;lamb;kitten|babies|horse,🐴
A baby pig is called a ___.|piglet|puppy;foal;duckling|babies|pig,🐷
A baby chicken is called a ___.|chick|lamb;calf;kitten|babies|hen,🐔
A baby duck is called a ___.|duckling|chick;calf;kitten|babies|duck,🦆
A baby frog is called a ___.|tadpole|puppy;chick;kitten|babies|frog,🐸
A baby bear is called a ___.|cub|calf;foal;lamb|babies|bear,🐻
A baby lion is called a ___.|cub|puppy;chick;calf|babies|lion,🦁
A baby goat is called a ___.|kid|lamb;calf;foal|babies|goat,🐐
Which baby animal hatches from an egg?|a chick|a puppy;a kitten;a calf|babies
A puppy grows up to be a ___.|dog|cat;horse;cow|babies||Think about who a puppy's mom and dad are.
A kitten grows up to be a ___.|cat|dog;sheep;hen|babies||Think about who a kitten's mom and dad are.
A tadpole grows up to be a ___.|frog|fish;duck;snake|babies||A tadpole lives in a pond and its legs grow as it gets older. What animal is it becoming?
Which animal is covered in feathers?|a duck|a cat;a frog;a fish|covers
Which animal has fur?|a bear|a fish;a duck;a frog|covers
Which animal has scales?|a fish|a rabbit;a cat;a sheep|covers
Which animal has a hard shell on its back?|a turtle|a horse;a cow;a pig|covers||Think of an animal that can pull its head inside to stay safe.
Which animal has thick wool?|a sheep|a frog;a duck;a fish|covers||Think of the soft stuff that is made into warm sweaters and socks.
What covers a bird's body?|feathers|fur;scales;wool|covers|bird,🐦
What covers a fish's body?|scales|fur;feathers;wool|covers|fish,🐟
What covers a dog's body?|fur|scales;feathers;shell|covers|dog,🐶
A turtle has a hard ___ on its back.|shell|fur;feathers;wool|covers|turtle,🐢|Think about what keeps a turtle safe, like a little suit of armor.
Which animal does NOT have fur?|a fish|a cat;a bear;a rabbit|covers
Which animal lays eggs?|a hen|a dog;a cow;a horse|covers||Think of where eggs for breakfast come from.
What do wings and feathers help most birds do?|fly|dig tunnels;spin webs;grow roots|covers
Fur helps keep an animal ___.|warm|wet;hungry;loud|covers||Think about a cat curled up on a cold day.
Where does a fish live?|in water|in a tree;in a nest;in a burrow|habitat|fish,🐟|Think about what a fish uses to swim and breathe.
The place where an animal lives is its ___.|habitat|toy;name;color|habitat||It is the animal's home in nature, with food, water and shelter.
Which animal lives in the ocean?|a whale|a cow;a hen;a rabbit|habitat
Which animal lives in a pond?|a frog|a camel;a polar bear;a monkey|habitat
Which animal lives in a very cold, icy place?|a polar bear|a camel;a monkey;a parrot|habitat
Which animal lives in a hot, dry desert?|a camel|a penguin;a frog;a duck|habitat
Which animal lives on a farm?|a cow|a lion;a shark;a camel|habitat
Which animal lives in a tree?|a monkey|a fish;a crab;a whale|habitat
Where do many birds build their nests?|in trees|in the ocean;in puddles|habitat
Where does a honeybee live?|in a hive|in a pond;in a cave;in a burrow|habitat
Where does a rabbit make its home?|in a burrow|in a hive;in a pond;in a treetop|habitat||A rabbit digs a hole in the ground to be safe.
Which animal lives in a forest?|a deer|a shark;a camel;a penguin|habitat
A polar bear lives in a place that is ___.|cold and icy|hot and sandy;warm and wet|habitat
A shark lives in the ___.|ocean|desert;forest;barn|habitat
A cactus grows in the ___.|desert|ocean;pond;snow|habitat||A cactus can go a long time with no rain. Think of a hot place with lots of sand.
A water lily grows in a ___.|pond|desert;cave;sandbox|habitat||A water lily floats, with its roots in the mud. Think of still water where frogs live.
Which part of a plant is under the ground?|roots|flowers;leaves;fruit|plants
Which part of a plant takes in water from the soil?|roots|leaves;flower;seed|plants
Which part of a plant holds it up tall?|stem|flower;seed;leaf|plants
The colorful part that makes seeds is the ___.|flower|root;stem;leaf|plants||It is the bright, sweet-smelling part that bees visit.
Which part of a plant is usually green and flat?|leaf|root;seed;stem|plants
^Leaves use sunlight to help a plant make its ___.|food|dirt;wind;rain|plants
A new plant can grow from a ___.|seed|pebble;feather;button|plants
What do seeds need to start growing?|water and warmth|wind and snow;darkness and dust;nothing at all|plants||Think about a seed that is planted in the garden in a good season.
Which part of a plant is a carrot?|root|flower;leaf;stem|plants
Which part of a plant is lettuce?|leaf|root;seed;flower|plants
The pretty rose is the plant's ___.|flower|root;stem;seed|plants|rose,🌹|Think about the bright part of a plant that has soft, colored petals.
Where do most plants get their water?|from the soil|from a feather;from the moon;from a rock|plants
Which part of a flower smells sweet and has bright colors?|petals|roots;bark;soil|plants
The tall, strong middle part of a tree is its ___.|trunk|petal;seed;fruit|plants
What do plants need to grow?|sunlight and water|only soil;noise and music;dark and dust|needs
What do animals need to live?|food, water and air|sunlight and soil;toys and games;blankets and pillows|needs
Which one do all living things need?|water|a toy;a bed;shoes|needs||Without it, plants droop and animals get thirsty. Think about what you drink every day.
A plant on a dark shelf gets weak. What is it missing?|light|sand;sound;salt|needs
A dog is thirsty. What does it need?|water|a ball;a blanket;a brush|needs
A hungry kitten needs ___.|food|a leash;a bell;a ball|needs
A plant that never gets any water will ___.|droop and dry up|grow very tall;turn into a tree;make more seeds|needs
What do we breathe in?|air|sand;milk;juice|needs
A shelter is ___.|a safe place to stay|something to eat;something to drink|needs||Think of a house, a nest or a den, and what it does for the one living in it.
Which one does a living thing NOT need to stay alive?|a video game|food;water;air|needs
Which body part do you use to see?|eyes|ears;nose;tongue|senses
Which body part do you use to hear?|ears|eyes;nose;hands|senses
Which body part do you use to smell?|nose|eyes;ears;feet|senses
Which body part do you use to taste?|tongue|nose;ears;hands|senses
Which part of your body feels if something is soft or rough?|skin|eyes;ears;nose|senses
You smell a flower with your ___.|nose|eyes;ears;knees|senses
You taste ice cream with your ___.|tongue|nose;ears;hands|senses
Which sense do you use to read a book?|sight|hearing;smell;taste|senses
Which sense do you use to hear music?|hearing|sight;smell;taste|senses
Which sense tells you that a blanket is soft?|touch|taste;hearing;sight|senses
Which sense tells you that a lemon is sour?|taste|smell;hearing;touch|senses||Think about what happens in your mouth when you bite one.
How many main senses do people have?|five|two;three;eight|senses||Count them on your hand: one for each way we find out about the world.
`);

BANK.sci_earth = discRows(1, `
What do you wear on a rainy day?|a raincoat|a sun hat;sandals;shorts|weather
What falls from clouds on a rainy day?|rain|sand;flowers;rocks|weather
Snow is frozen ___.|water|milk;juice;sand|weather|snowflake,❄
A kite flies best on a ___ day.|windy|snowy;rainy;foggy|weather|kite,🪁
What do we use to measure how hot or cold it is?|a thermometer|a ruler;a clock;a scale|weather
A rainbow can appear when the sun shines after ___.|rain|snow;night;dust|weather
Which word tells about the weather?|cloudy|crunchy;bumpy;sticky|weather
It is hot and bright and the sun is shining. What kind of day is it?|sunny|snowy;rainy;windy|weather
What kind of day is it when white flakes fall from the sky?|snowy|sunny;rainy;windy|weather
Puddles, gray clouds and umbrellas. What kind of day is it?|rainy|sunny;snowy;windy|weather
Leaves and flags flutter and kites zoom up high. What kind of day is it?|windy|sunny;snowy;rainy|weather
The sky is gray and full of clouds, but no rain is falling. What kind of day is it?|cloudy|sunny;snowy;windy|weather
What do you wear on a cold, snowy day?|mittens|a swimsuit;sandals;shorts|weather
What can you hold over your head to stay dry in the rain?|an umbrella|a kite;a bucket;a sun hat|weather
Which one is NOT weather?|a tree|rain;wind;snow|weather
^Clouds are made of tiny drops of ___.|water|smoke;cotton;dust|weather|cloud,☁
Which season is usually the coldest?|winter|summer;spring;fall|seasons
Which season is usually the hottest?|summer|winter;spring;fall|seasons
In which season do flowers start to bloom?|spring|winter;fall;summer|seasons
In which season do many leaves turn red and orange and drop?|fall|spring;summer;winter|seasons||Think of orange, red and yellow leaves coming down just before the cold season.
How many seasons are in a year?|four|two;three;five|seasons||Think about the calendar year and count how many big changes in weather come one after another.
Which season comes after winter?|spring|summer;fall|seasons
Which season comes after spring?|summer|fall;winter|seasons
Which season comes after summer?|fall|spring;winter|seasons
Which season comes after fall?|winter|spring;summer|seasons
We build snowmen in the ___.|winter|summer;spring|seasons
Swimming at the beach is most fun in the ___.|summer|winter;fall|seasons
Mittens, hot cocoa and a snowman. Which season is it?|winter|summer;spring;fall|seasons
When can we see stars in the sky?|at night|at breakfast;at recess|daynight
The sun rises in the ___.|morning|evening;night|daynight
The sun sets in the ___.|evening|morning;noon|daynight
Which part of the day is dark?|night|noon;morning;afternoon|daynight
During the day, most of our light comes from the ___.|sun|moon;rain|daynight
Which one shines in the night sky?|the moon|the sun;a rainbow|daynight
Which animal is usually awake at night?|an owl|a robin;a butterfly;a hen|daynight
A shadow is made when something blocks the ___.|light|wind;water;heat|daynight
Day ends and night begins when the sun ___.|goes down|comes up;turns blue;gets bigger|daynight
What time of day is it when the sun is high in the sky?|noon|midnight;bedtime|daynight
Which one is NOT in the sky at night?|a rainbow|the moon;stars;a cloud|daynight
The sun is a ___.|star|planet;moon;cloud|sunmoon|sun,☀
Which one gives us heat and light?|the sun|the moon;a cloud;the wind|sunmoon
^The moon shines because light from the ___ bounces off it.|sun|ocean;clouds|sunmoon
What shape does a full moon look like?|a circle|a square;a triangle|sunmoon
Which one twinkles in the night sky?|stars|clouds;rainbows;kites|sunmoon
How does the sun make us feel on a bright summer day?|warm|cold;wet;frozen|sunmoon
^The sun looks small because it is very ___ away.|far|close;near|sunmoon
^The star closest to Earth is the ___.|sun|moon;North Star|sunmoon
The sun gives our world ___.|light and heat|rain and snow;wind and clouds;rocks and sand|sunmoon
What is the moon mostly made of?|rock|ice;clouds;fire|sunmoon||Look at photos of the moon: the ground is gray, bumpy and dusty.
Most of Earth's surface is covered by ___.|water|land;sand|landwater
A very big body of salty water is called ___.|ocean|pond;puddle;river|landwater
Water that flows along in a long line is a ___.|river|hill;pond;beach|landwater
Land with water all around it is called ___.|island|lake;valley;beach|landwater
A big body of water with land all around it is a ___.|lake|island;hill;beach|landwater
A very tall, rocky piece of land is a ___.|mountain|valley;pond;beach|landwater
The low land between mountains is a ___.|valley|island;mountain;lake|landwater
A small, round bump of land is a ___.|hill|island;river;lake|landwater
Sand along the edge of the ocean is a ___.|beach|valley;hill;river|landwater
A very dry place with lots of sand is a ___.|desert|lake;ocean;island|landwater
Ocean water tastes ___.|salty|sweet;sour;spicy|landwater
Which one is NOT a body of water?|a hill|a lake;a river;an ocean|landwater
Which one is land, not water?|a mountain|a river;an ocean;a lake|landwater
`);

BANK.sci_phys = discRows(1, `
Kicking a ball is a ___.|push|pull;twist|push|ball,⚽
Pulling a wagon by its handle is a ___.|pull|push;twist|push
Pushing a friend on a swing is a ___.|push|pull;twist|push
Opening a drawer by its knob is a ___.|pull|push;twist|push
Closing a door by pressing on it is a ___.|push|pull;twist|push
Which one is a pull?|tugging a rope|kicking a ball;pushing a cart|push
Which one is a push?|pushing a stroller|pulling a wagon;tugging a rope|push
A push or a pull can make an object ___.|move|melt;shrink;grow|push||Think about what happens to a ball when someone kicks it or tugs it.
What do we call a push or a pull?|a force|a color;a sound|push
Which push will send a ball the farthest?|a big push|a small push;no push|push
A ball rolls on the grass and nobody pushes it again. What happens?|it slows down and stops|it floats away;it speeds up|push
You let go of a ball. Which way does it fall?|down|up;sideways|push||Think about dropping a pencil. Where does it end up?
Which one is soft?|a pillow|a rock;a brick;a spoon|stuff
Which one is hard?|a rock|a pillow;a cotton ball;a sponge|stuff
Which one is rough?|sandpaper|a ribbon;a feather;a marshmallow|stuff
Which one is smooth?|a glass marble|tree bark;sandpaper;a pinecone|stuff
Which one is shiny?|a mirror|a sock;a towel;a sponge|stuff
Which one is bendy?|a rubber band|a rock;a glass cup;a brick|stuff
Which one can you see through?|a window|a brick wall;a wooden door;a book|stuff
A log from a tree is made of ___.|wood|metal;glass;plastic|stuff
A window is made of ___.|glass|wood;cloth;paper|stuff
A woolly sweater is made from the ___ of a sheep.|wool|shell;scales;feathers|stuff
Which one would float on water?|a rubber duck|a coin;a rock;a key|stuff
Which one would sink in water?|a rock|a leaf;a feather;a rubber duck|stuff
Which one soaks up water best?|a sponge|a plastic cup;a rock;a spoon|stuff
What could keep you dry in the rain?|a raincoat|a net;a paper towel;a sock|stuff
Which one can you bend easily?|paper|a brick;a glass bottle;a rock|stuff
How do you make sound with a drum?|hit it|smell it;paint it;freeze it|soundlight|drum,🥁
When you pluck a guitar string you can see it ___.|shake|stay still;get longer;change color|soundlight|guitar,🎸
Which one is the loudest?|a fire truck siren|a whisper;a mouse squeak;a falling leaf|soundlight
Which one is the quietest?|a whisper|a siren;a trumpet;a drum|soundlight
Which one makes its own light?|a flashlight|a mirror;a book;the moon|soundlight
Which one makes its own light?|the sun|the moon;a mirror;a window|soundlight
What do you see when something blocks the light?|a shadow|a rainbow;a puddle|soundlight
^A mirror ___ light so you can see yourself.|bounces|hides;swallows|soundlight
Which one can you hear but NOT hold in your hand?|a song|a drum;a bell;a flute|soundlight
If you hit a bell harder, the sound gets ___.|louder|softer;colder|soundlight
In a dark room, what helps you see?|a flashlight|a blanket;a rug;a pillow|soundlight
Which one makes a sound when you shake it?|a rattle|a feather;a pillow;a sock|soundlight
Which one is a liquid?|water|a block;a rock;a pencil|solid
Which one is a solid?|a ball|juice;milk;water|solid
Which one keeps its shape on a table?|a block|juice;milk;water|solid
Which one spreads out into a puddle if you spill it?|juice|a block;a spoon;a toy car|solid
Which one can be poured into a cup?|milk|a rock;a book;a block|solid
Ice is water that is ___.|frozen|boiling;empty|solid|ice,🧊
When ice gets warm it ___.|melts|freezes;grows|solid
Water put in the freezer becomes ___.|ice|steam;sand|solid
Which one is a solid?|ice|water;juice;milk|solid
Which one is a liquid?|honey|a brick;a coin;a book|solid
Which one is NOT a liquid?|a crayon|water;milk;juice|solid
^A liquid takes the shape of the ___ it is poured into.|container|color;weight;smell|solid
`);
/* ---------- Discover: science for grades 3-6 (P2-37; CURRICULUM section 6, Lv 2 and Lv 3 columns) ---------- */
/* Levels 2 (grades 3-4) and 3 (grades 5-6) of BANK.sci_life, BANK.sci_earth and BANK.sci_phys. Same row format and the same helpers
   as d-disc.js (discRows, DISC_HINT), which loads first (its file name sorts before this one: "d-disc." < "d-disc2").
   Row = question | right answer | wrong answers (split by ;) | topic | picture (art name,emoji) | hint
   Every fact is settled textbook science. A hint teaches the method and never names the answer; no item needs a picture or a map.
   tools/test.js ("Discover 3-6, geography and civics P2-37") checks all of it. */

Object.assign(DISC_HINT, {
  // sci_life 2
  lifecycle: 'A life cycle is a set of stages that repeat. Think about what the young one looks like and what it does at each stage.',
  foodchain: 'Follow the energy. Who makes food, who eats the plant, who eats that animal, and what happens to the leftovers?',
  adapt: 'Match the body part or the habit to the place the animal lives and to the job it does for the animal.',
  classify: 'Think about the whole body: what covers it, how it breathes and how its babies are born.',
  plantfn: 'Each part of a plant has its own job. Think about where the part is on the plant and what it does for it.',
  fossils: 'Fossils are clues. Think about how long ago things lived and how layers of mud and sand can bury them.',
  // sci_life 3
  cells: 'Cells are the tiny building blocks of living things. Picture a small room where each part has a job to do.',
  ecosystem: 'An ecosystem is the living and non-living things of one place working together. Think about who depends on whom.',
  photo: 'Plants make their own food. Think about what goes in, what comes out and what gives the power.',
  body: 'Each body system has one main job. Think about what the organs in it do together.',
  traits: 'Some traits are passed from parents to young and some are learned or happen to you. Sort them that way.',
  // sci_earth 2
  watercycle: 'Follow one drop of water on its trip around the Earth. What happens to it at each step, and what powers the trip?',
  rocks: 'Think about what the ground is made of and what each layer or kind is like to touch.',
  erosion: 'Things in nature that move, like streams and weather, carry bits of land away. Think about what slows that down or speeds it up.',
  resources: 'Ask whether nature makes more of it fast enough to use again, or whether it takes a very long time.',
  moonphase: 'The Moon does not shine on its own. Think about which half the Sun lights and how much of that half we can see.',
  planets: 'Picture the Sun in the middle and the planets going out in order, with the small inner ones first.',
  // sci_earth 3
  plates: 'Earth is made of layers, and the top layer is cracked into slabs that move slowly. Think about what happens at the edges.',
  rockcycle: 'Think about how the rock was made: cooled from melted rock, pressed from layers, or changed by heat and pressure.',
  atmosphere: 'Our blanket of gas has layers. Think about which layer is lowest, and what changes as you go up.',
  solarscale: 'Think big. Compare how large things are and how much space lies between them, step by step.',
  rotrev: 'Earth spins and Earth travels. Decide which motion makes the pattern in the question.',
  // sci_phys 2
  states: 'Think about how the tiny pieces are packed and what happens to shape and size as heat is added or taken away.',
  forces: 'Think about what makes a ball start rolling or stop, and whether anything has to touch it.',
  machines: 'A simple machine changes the size or direction of a force. Picture the tool and how it is used.',
  energy: 'Energy comes in forms and can change form. Ask what the thing is doing, or what it is storing.',
  circuits: 'Electricity needs a complete loop to flow. Think about what the loop is made of and if it is broken anywhere.',
  // sci_phys 3
  mixtures: 'Ask whether the parts can still be told apart or are spread out evenly, and what you could do to pull them apart.',
  change: 'Ask yourself if a brand new substance is made, or if it is the same stuff that only looks different.',
  gravity: 'Think about what makes things fall to the ground, and how it depends on how much stuff there is and how far apart things are.',
  transfer: 'Follow the power from where it starts to where it ends up, and think about what it turns into along the way.',
  waves: 'A wave moves along without the water or air itself traveling far. Think about what it really carries.',
});

BANK.sci_life.push(...discRows(2, `
A butterfly hatches from an egg as a ___.|caterpillar|chrysalis;tadpole;seed|lifecycle|butterfly,🦋
The stage of a butterfly's life spent inside a chrysalis is the ___.|pupa|egg;caterpillar;adult|lifecycle
A young frog that lives in water and has a tail is a ___.|tadpole|caterpillar;chick;pupa|lifecycle
A tadpole grows legs and lungs and becomes a ___.|frog|fish;snake;lizard|lifecycle
A hen's egg hatches into a ___.|chick|calf;cub;pup|lifecycle
Which is the first stage in the life cycle of most plants?|seed|flower;fruit;leaf|lifecycle
A seed that starts to grow roots and a shoot is said to ___.|germinate|migrate;hibernate;evaporate|lifecycle
The stages of a living thing's life, from birth to death, make up its ___.|life cycle|food chain;habitat;migration|lifecycle||Think of a circle: a plant makes seeds, the seeds grow, and the new plant makes seeds again.
Which animal does NOT change its body shape as it grows, but only gets bigger?|a dog|a frog;a butterfly;a beetle|lifecycle
Which of these has a pupa stage?|a beetle|a human;a dog;a bird|lifecycle
In a food chain, plants are called ___ because they make their own food.|producers|consumers;predators;decomposers|foodchain
An animal that hunts other animals for food is a ___.|predator|producer;decomposer;prey|foodchain
An animal that is hunted by another animal is called ___.|prey|a predator;a producer;a decomposer|foodchain
Mushrooms and some bacteria break down dead plants and animals. They are ___.|decomposers|producers;predators;herbivores|foodchain|mushroom,🍄
An animal that eats only plants is a ___.|herbivore|carnivore;omnivore;decomposer|foodchain
An animal that eats only other animals is a ___.|carnivore|herbivore;omnivore;producer|foodchain
An animal that eats both plants and animals is called ___.|omnivore|herbivore;carnivore;decomposer|foodchain
An arrow in a food chain shows where the ___ goes.|energy|rain;wind;sound|foodchain||The arrow points from the food to the eater. Think about what the eater gets from the food that lets it run, grow and play.
Almost every food chain starts with energy from the ___.|Sun|soil;wind;rain|foodchain
A snake that eats mice is the ___ of the mice.|predator|producer;decomposer;prey|foodchain
Which food chain is in the right order, from food to eater?|grass, rabbit, fox|fox, rabbit, grass;rabbit, grass, fox;fox, grass, rabbit|foodchain
Most of the insects a frog eats disappear from its pond. What happens to the frogs?|they have less food and become fewer|there are more frogs;nothing changes;they grow wings|foodchain||Think about a hungry frog with almost no bugs to catch. What would happen to its meals, and then to how many frogs can live there?
A polar bear's thick fur and layer of fat help it stay warm in the ___.|Arctic|desert;rain forest;ocean floor|adapt||Think about the places the bear lives and what the weather is like there. What would the fur and fat protect it from?
A cactus stores water in its thick stem. This helps it live in the ___.|desert|ocean;rain forest;Arctic|adapt
A giraffe's long neck helps it ___.|reach leaves high in trees|swim fast;dig holes;hide in snow|adapt|giraffe,🦒
A stick insect looks like a twig. This helps it ___.|hide from hungry animals|sing loudly;swim fast;dig holes|adapt
A duck's webbed feet help it ___.|swim|climb trees;dig holes;run fast|adapt|duck,🦆
A bird's beak is shaped to fit ___.|the food it eats|its color;its age;the weather|adapt
A body part or habit that helps a living thing survive where it lives is called ___.|adaptation|invention;accident;illness|adapt
Birds that fly far away for the winter to find food and warmth are ___.|migrating|hibernating;camouflaging;hatching|adapt
A bear sleeps through the cold winter in a den. This is called ___.|hibernation|migration;camouflage;germination|adapt
A camel's wide, flat feet help it walk on ___.|sand|ice;tree branches;a wall|adapt
Which animal has thick white fur that helps it hide and stay warm in snow?|an Arctic fox|a camel;a lizard;a toucan|adapt
A thick waxy coat on a leaf helps a plant ___.|keep its water in|catch more snow;sing;move|adapt
Animals with a backbone are called ___.|vertebrates|invertebrates;insects;plants|classify
Animals without a backbone are called ___.|invertebrates|vertebrates;mammals;reptiles|classify
Which group of animals feeds its babies milk?|mammals|reptiles;birds;fish|classify
Which animal is a mammal?|a whale|a shark;a turtle;a penguin|classify
Which animal is a reptile?|a lizard|a frog;a whale;a robin|classify
Which animal is an amphibian?|a frog|a lizard;a snake;a turtle|classify
Which animal is an insect?|an ant|a spider;a worm;a snail|classify
An insect has how many legs?|six|four;eight;ten|classify
A spider is not an insect because it has ___ legs.|eight|six;four;ten|classify
Which group of animals has feathers and lays eggs?|birds|reptiles;mammals;fish|classify
Fish breathe underwater using their ___.|gills|lungs;wings;fur|classify
A bat can fly, but it is a ___ because it has fur and feeds its babies milk.|mammal|bird;insect;reptile|classify
A dolphin is a ___.|mammal|fish;reptile;amphibian|classify
Water from the soil is taken in by a plant's ___.|roots|leaves;flower;fruit|plantfn
Which part of a plant holds it up and carries water to the leaves?|stem|root;seed;petal|plantfn
Which part of a plant makes food using sunlight?|leaf|root;stem;seed|plantfn
The part of a plant that makes seeds is the ___.|flower|root;stem;leaf|plantfn
Bees carry a yellow dust from flower to flower. It is called ___.|pollen|sap;seeds;roots|plantfn
Seeds can be spread by wind, by water or by ___.|animals|rocks;shadows;sunlight|plantfn
A dandelion seed floats away on the wind. This helps the plant ___.|spread its seeds|make food;drink water;stay warm|plantfn
Plants need light, water and air. Which of these does a plant NOT need?|chocolate|sunlight;water;air|plantfn
Fossils are the traces of living things from ___.|long ago|yesterday;next year;this week|fossils||Think of dinosaurs and woolly mammoths. Did they live this year, or long, long before your great-great-grandparents were born?
Where would you most likely find a fossil?|in a layer of rock|on a tree branch;in a bird's nest;in a puddle|fossils
Which part of an animal is most likely to become a fossil?|a bone|its fur;its skin;its voice|fossils
Scientists who study fossils are called ___.|paleontologists|astronomers;chemists;meteorologists|fossils
A fossil footprint can show how an animal ___.|walked|sounded;smelled;breathed|fossils
Which of these animals is extinct, with none alive today?|a woolly mammoth|an elephant;a tiger;a horse|fossils
Fossils of sea shells are found high on a mountain. The place was once ___.|under the sea|a desert;a big city;a volcano|fossils
Older fossils are usually found in ___ layers of rock.|deeper|higher;thinner;warmer|fossils
`));

BANK.sci_life.push(...discRows(3, `
All living things are made of tiny building blocks called ___.|cells|crystals;grains;bubbles|cells||Under a microscope you can see that skin, leaves and wood are all made of tiny boxes joined together.
Which cell part controls what the cell does?|nucleus|cell wall;chloroplast;vacuole|cells
Which part is found in plant cells but NOT in animal cells?|cell wall|nucleus;cell membrane;cytoplasm|cells
Which part of a plant cell makes food using sunlight?|chloroplast|nucleus;cell membrane;cytoplasm|cells
The cell membrane ___.|controls what goes in and out|makes sunlight;stores bones;digests food for the body|cells
Which tool do scientists use to see cells?|a microscope|a telescope;a thermometer;a ruler|cells
The jelly-like liquid that fills a cell is the ___.|cytoplasm|nucleus;chloroplast;cell wall|cells
Which living thing is made of just one cell?|an amoeba|a frog;an oak tree;a mushroom|cells
Many similar cells that work together form a ___.|tissue|atom;planet;mineral|cells
Tissues that work together form an ___.|organ|atom;cell;mineral|cells
The heart is an example of an ___.|organ|cell;atom;mineral|cells
Where do new cells come from?|from other cells dividing|from sunlight;from water alone;from rocks|cells||Think about a growing child. The body gets bigger when the tiny building blocks split in two.
Which part of a cell holds its instructions, called DNA?|nucleus|membrane;wall;cytoplasm|cells
All the living and non-living things in one place make up an ___.|ecosystem|organism;population;skeleton|ecosystem||Think of a pond with its fish, plants, water, rocks and sunlight all working together as one team.
All the deer living in one forest are a ___.|population|community;ecosystem;food chain|ecosystem
All the different populations living in one area form a ___.|community|population;organism;cell|ecosystem
Parts of an ecosystem that are not alive, like water and sunlight, are ___ factors.|abiotic|biotic;animal;plant|ecosystem
Which of these is a living, or biotic, part of an ecosystem?|a mushroom|sunlight;a stream;a rock|ecosystem
Many connected food chains in one ecosystem make a food ___.|web|net;tower;ladder|ecosystem
Most of the frogs in a pond die. Over time the number of insects the frogs ate will ___.|go up|go down;vanish;stay exactly the same|ecosystem
Two animals trying to eat the same food are in ___.|competition|cooperation;migration;photosynthesis|ecosystem
A clownfish and a sea anemone protect and feed each other. This kind of partnership is ___.|mutualism|competition;predation;decay|ecosystem
Which ecosystem is hot and dry and gets very little rain?|a desert|a rain forest;the tundra;an ocean|ecosystem
A very cold ecosystem with no trees and frozen ground is the ___.|tundra|desert;wetland;grassland|ecosystem
Which is a way that people can harm an ecosystem?|pollution|planting trees;recycling;saving water|ecosystem
Energy in nearly every ecosystem first comes from the ___.|Sun|soil;wind;decomposers|ecosystem
A vulture is a scavenger. It eats ___.|dead animals|only grass;only seeds;rocks|ecosystem
An invasive species can harm an ecosystem because it ___.|competes with native species|adds shade;makes rain;feeds the soil|ecosystem
Plants make their own food through a process called ___.|photosynthesis|digestion;evaporation;migration|photo
In photosynthesis, plants use sunlight, water and ___.|carbon dioxide|oxygen;sugar;salt|photo
During photosynthesis, plants give off ___.|oxygen|carbon dioxide;smoke;nitrogen|photo
The food a plant makes in its leaves is a kind of ___.|sugar|plastic;salt;oil|photo
The green material in leaves that traps sunlight is ___.|chlorophyll|pollen;nectar;sap|photo
Leaves take in air through tiny openings called ___.|stomata|roots;petals;veins|photo
Which part of the plant takes in the water used for photosynthesis?|the roots|the flowers;the petals;the seeds|photo
A plant kept in the dark for weeks would ___.|become weak and pale|grow taller and greener;stay exactly the same;make more sugar|photo
Which of these can make food by photosynthesis?|a tree|a mushroom;a dog;a worm|photo
Photosynthesis changes light energy into ___ energy stored in food.|chemical|sound;wind;magnetic|photo
Animals depend on photosynthesis because it gives them food and ___.|oxygen|sunlight;gravity;soil|photo
Which system carries blood around the body?|the circulatory system|the digestive system;the nervous system;the skeletal system|body||The heart pushes blood through tubes all over the body. Which body team has that job?
Which system breaks down the food you eat?|the digestive system|the respiratory system;the muscular system;the skeletal system|body||Food goes in your mouth and down a long path to your stomach. Which body team handles that trip?
The brain, spinal cord and nerves make up the ___ system.|nervous|digestive;circulatory;skeletal|body
Your bones make up the ___ system.|skeletal|muscular;respiratory;nervous|body
Which organs bring oxygen into the body?|the lungs|the kidneys;the stomach;the heart|body
The job of the heart is to ___.|pump blood|break down food;send messages;clean the air|body
Muscles that pull on bones help the body ___.|move|digest food;see;taste|body
Most nutrients from food pass into the blood in the ___.|small intestine|mouth;lungs;heart|body
The kidneys ___.|filter waste out of the blood|pump blood;make bones;move food|body
The skin is the ___ organ of the body.|largest|smallest;oldest;only|body
Which tubes carry blood away from the heart?|arteries|veins;nerves;bones|body
The ribs protect the ___.|heart and lungs|brain;feet;eyes|body
Tiny air sacs in the lungs let oxygen pass into the ___.|blood|bones;stomach;brain|body
A trait you get from your parents is called ___.|inherited|learned;lost;bought|traits
Which trait is inherited?|eye color|riding a bike;speaking Spanish;knowing a song|traits
Which is a learned behavior?|riding a bike|having curly hair;eye color;freckles|traits
The instructions for traits are carried in ___.|genes|bones;muscles;nerves|traits
A baby gets genes from ___ of its parents.|both|only one;neither;a friend|traits
Can a scar from a cut be passed on to a child?|no|yes;always;only if the scar is big|traits
Identical twins have almost exactly the same ___.|genes|friends;clothes;memories|traits
Which of these did a lion cub get from its parents?|its golden fur|a scar from a fight;a trick it was taught;a name|traits
Members of one kind of animal are not all exactly alike. This is called ___.|variation|migration;adaptation;extinction|traits
`));

BANK.sci_earth.push(...discRows(2, `
Water changing from a liquid into a gas is called ___.|evaporation|condensation;precipitation;collection|watercycle
Water vapor cooling into tiny drops of water in clouds is called ___.|condensation|evaporation;precipitation;erosion|watercycle
Rain, snow and hail falling from clouds is called ___.|precipitation|evaporation;condensation;erosion|watercycle
What gives the water cycle the heat it needs to evaporate water?|the Sun|the Moon;the wind;the soil|watercycle
Where is most of Earth's water found?|in the oceans|in rivers;in lakes;in clouds|watercycle
Water that runs downhill over the ground to rivers and seas is called ___.|runoff|vapor;fog;frost|watercycle
After a sunny morning a puddle is gone because its water ___.|evaporated|froze;melted;condensed|watercycle
Drops appear on the outside of a cold glass. They come from water vapor in the ___.|air|glass;drink;table|watercycle
Water in the form of a gas in the air is called water ___.|vapor|rain;ice;fog|watercycle
Snow forms when water in clouds freezes into ___.|ice crystals|raindrops;vapor;fog|watercycle
A raindrop falls from a cloud because ___ pulls it down.|gravity|wind;the Moon;the Sun|watercycle
Tiny pieces of rock mixed with bits of dead plants and animals make ___.|soil|lava;ice;metal|rocks
Rocks are made of one or more ___.|minerals|bones;cloth;plastic|rocks
Which of these is the hardest mineral?|diamond|quartz;gold;talc|rocks
The dark top layer of soil, full of plant food, is the ___.|topsoil|bedrock;gravel;clay|rocks
The solid rock far under the soil layers is called ___.|bedrock|topsoil;gravel;sand|rocks
Which kind of soil holds water best?|clay|sand;gravel;pebbles|rocks
Which kind of soil lets water drain through quickly?|sand|clay;mud;topsoil|rocks
A scientist uses a ___ to look closely at a rock.|hand lens|thermometer;stopwatch;calendar|rocks
Sand, silt and clay are tiny pieces of ___.|rock|wood;plastic;paper|rocks
Earthworms help soil by ___.|digging tunnels that let in air and water|freezing it;painting it;making it hard|rocks
Wind, water and ice carrying bits of rock and soil away is called ___.|erosion|evaporation;pollution;migration|erosion
Moving water or wind drops the pieces it carried in a new place. This is called ___.|deposition|erosion;gravity;condensation|erosion
The Grand Canyon was carved mostly by ___.|a river|an earthquake;a volcano;a meteor|erosion
Plant roots slow down erosion because they ___.|hold soil in place|make rain;create wind;melt rock|erosion
Weathering is when rock is slowly ___.|broken into smaller pieces|turned into metal;grown bigger;painted|erosion
Water freezes in a crack in a rock. As it turns to ice it ___.|expands and widens the crack|shrinks;melts the rock;seals the crack shut|erosion
A fast river can carry ___ soil and rock than a slow river.|more|less;exactly the same|erosion
Which can slow erosion on a hillside?|planting grass and trees|cutting down all the plants;digging up the soil;adding more rain|erosion
A glacier is a slow-moving river of ___.|ice|sand;lava;mud|erosion||Think about a very cold place where snow piles up for years and slowly squeezes into something solid.
Sand dunes in a desert are shaped by ___.|wind|volcanoes;glaciers;the Moon|erosion
Resources that can be used again and again, like sunlight and wind, are ___.|renewable|nonrenewable;plastic;extinct|resources
Coal, oil and natural gas cannot be made again once they are used up, so they are ___ resources.|nonrenewable|renewable;endless;new|resources
Which energy source is renewable?|wind|coal;oil;natural gas|resources
Which of these is a natural resource?|water|a car;a phone;a bicycle|resources
Using less and not wasting a resource is called ___.|conservation|pollution;erosion;evaporation|resources
Trees cut for wood can be replaced by planting new ones, so wood can be a ___ resource.|renewable|nonrenewable;useless;endless|resources
Reduce, reuse and ___ are three ways to help the Earth.|recycle|remove;replace;repeat|resources
Solar panels change sunlight into ___.|electricity|rain;rocks;sound|resources
Dirty air, water or land is called ___.|pollution|conservation;erosion;weather|resources
The Moon shines because it ___ light from the Sun.|reflects|makes;eats;hides|moonphase
The changing shape of the Moon that we see in the sky is called the Moon's ___.|phases|seasons;tides;eclipses|moonphase
When we can see the whole round face of the Moon lit up, it is a ___ Moon.|full|new;crescent;quarter|moonphase
When we cannot see the Moon's lit side at all, it is a ___ Moon.|new|full;half;crescent|moonphase
About how long does the Moon take to go through all its phases?|one month|one day;one week;one year|moonphase
The Moon travels around the ___.|Earth|Mars;Jupiter;stars|moonphase
A Moon that looks like a thin curved slice is a ___ Moon.|crescent|full;new;round|moonphase
Why does the Moon seem to change shape over a month?|more or less of its sunlit side faces Earth|Earth's shadow covers part of it;the Moon grows and then shrinks;clouds hide part of it|moonphase
After a new Moon, the lit part we see gets bigger each night. This is called ___.|waxing|waning;falling;shrinking|moonphase
Which is true about the Moon?|it has no air|it has oceans;it has rain;it has forests|moonphase
The same side of the Moon always faces ___.|Earth|the Sun;Mars;away from us|moonphase
Which planet is closest to the Sun?|Mercury|Venus;Earth;Mars|planets
Earth is the ___ planet from the Sun.|third|second;fourth;first|planets
Which is the biggest planet in our solar system?|Jupiter|Saturn;Neptune;Earth|planets
Which planet has bright rings you can see with a small telescope?|Saturn|Mars;Mercury;Venus|planets
Which planet is called the Red Planet?|Mars|Venus;Jupiter;Mercury|planets
The four planets closest to the Sun are made mostly of ___.|rock|gas;water;fire|planets
Which of these is a gas giant?|Jupiter|Mars;Venus;Earth|planets
Which planet comes right after Earth, going away from the Sun?|Mars|Venus;Jupiter;Mercury|planets
Which planet is the farthest from the Sun?|Neptune|Uranus;Saturn;Jupiter|planets
Pluto is now called a ___ planet.|dwarf|giant;gas;rocky|planets
Our Sun is a ___.|star|planet;moon;comet|planets
A planet travels around the Sun in a path called ___.|orbit|equator;horizon;axis|planets
How many planets are in our solar system?|eight|seven;nine;ten|planets
Which planet is the hottest, with thick clouds that trap heat?|Venus|Mercury;Mars;Neptune|planets
`));

BANK.sci_earth.push(...discRows(3, `
Earth's outer shell is broken into huge slabs called ___ plates.|tectonic|crystal;desert;ocean|plates
Earth's plates move slowly, a few ___ each year.|centimeters|kilometers;meters;miles|plates
Earthquakes happen most often where plates ___.|meet and rub or push|stay far from edges;disappear;stop for good|plates
Mountains can form where two plates push together. This is a ___ boundary.|convergent|divergent;transform;central|plates
Where plates pull apart, the boundary is called ___.|divergent|convergent;transform;central|plates
The San Andreas Fault in California is where two plates ___.|slide past each other|crash head-on;pull apart;sink into the sea|plates
Most volcanoes form near plate ___.|boundaries|centers;deserts;poles|plates
The Ring of Fire, with many volcanoes and earthquakes, circles the ___ Ocean.|Pacific|Atlantic;Indian;Arctic|plates
Earth's layers from outside to inside are crust, mantle, outer core and ___.|inner core|atmosphere;ocean;surface|plates
Which layer of Earth is the thinnest?|the crust|the mantle;the outer core;the inner core|plates
Which layer of Earth is the thickest?|the mantle|the crust;the outer core;the inner core|plates
The outer core is made of hot, liquid ___.|metal|water;ice;sand|plates
Scientists use a ___ to record earthquakes.|seismograph|thermometer;barometer;telescope|plates
The spot on the ground right above where an earthquake starts is the ___.|epicenter|crater;core;summit|plates
Long ago the continents were joined in one huge landmass called ___.|Pangaea|Laurasia;Eurasia;Antarctica|plates
Melted rock that flows out of a volcano onto the ground is called ___.|lava|magma;soot;ore|plates
Rock that forms when melted rock cools and hardens is ___.|igneous|sedimentary;metamorphic;fossil|rockcycle
Rock that forms when layers of sediment are pressed together is ___.|sedimentary|igneous;metamorphic;volcanic|rockcycle
Rock that is changed by heat and pressure is ___.|metamorphic|igneous;sedimentary;crystal|rockcycle
Granite is an ___ rock.|igneous|sedimentary;metamorphic;liquid|rockcycle
Limestone is a ___ rock.|sedimentary|igneous;metamorphic;liquid|rockcycle
Marble forms from limestone that is squeezed and heated deep down, so it is ___.|metamorphic|igneous;sedimentary;volcanic|rockcycle
Which kind of rock most often holds fossils?|sedimentary|igneous;metamorphic;lava|rockcycle
Melted rock that is still underground is called ___.|magma|lava;sand;sediment|rockcycle
Layers of sediment get squeezed together by the weight above them. This is called ___.|compaction|erosion;melting;eruption|rockcycle
Any rock can slowly become any other kind of rock. This is the rock ___.|cycle|chain;web;line|rockcycle
Which process breaks rock down into sediment?|weathering|melting;cooling;cementing|rockcycle
Sand and mud carried by a river and dropped at its mouth are called ___.|sediment|magma;lava;bedrock|rockcycle
Melted rock that cools slowly deep underground forms ___ crystals.|large|tiny;no;glassy|rockcycle
Rock layers in a canyon wall were laid down one on top of another from mud and sand. They are ___ rock.|sedimentary|igneous;metamorphic;volcanic|rockcycle
The layer of air nearest the ground is the ___.|troposphere|stratosphere;mesosphere;thermosphere|atmosphere
Almost all weather happens in the ___.|troposphere|stratosphere;mesosphere;exosphere|atmosphere
The ozone layer is found in the ___.|stratosphere|troposphere;thermosphere;exosphere|atmosphere
The ozone layer protects us from the Sun's harmful ___ rays.|ultraviolet|radio;sound;rain|atmosphere
Most of the air around us is ___.|nitrogen|oxygen;carbon dioxide;hydrogen|atmosphere
About one fifth of the air is ___.|oxygen|nitrogen;helium;argon|atmosphere
As you climb a tall mountain, the air gets ___.|thinner|thicker;heavier;wetter|atmosphere
Air pressure is greatest ___.|at sea level|at the top of a mountain;in space;high in the sky|atmosphere
A barometer measures ___.|air pressure|temperature;wind speed;rainfall|atmosphere
Which layer is the highest, where the air is very thin and fades into space?|the exosphere|the troposphere;the stratosphere;the mesosphere|atmosphere
Gases such as carbon dioxide trap heat near Earth. This is called the ___ effect.|greenhouse|rainbow;ozone;wind|atmosphere
In the troposphere, the temperature ___ as you go higher.|gets colder|gets warmer, since it is nearer the Sun;stays the same;changes only at night|atmosphere
The colorful lights called auroras glow in the upper atmosphere, in the ___.|thermosphere|troposphere;stratosphere;mesosphere|atmosphere
Light from the Sun takes about ___ to reach Earth.|8 minutes|8 seconds;8 hours;8 days|solarscale
About how many Earths could fit side by side across the Sun?|100|10;1,000;1,000,000|solarscale
One astronomical unit (AU) is the distance from ___.|Earth to the Sun|Earth to the Moon;Sun to Jupiter;Mars to Earth|solarscale
A light-year is a measure of ___.|distance|time;speed;brightness|solarscale
Which planet has the longest year?|Neptune|Mercury;Earth;Mars|solarscale
Which is the largest object in our solar system?|the Sun|Jupiter;Earth;the Moon|solarscale
The belt of rocky pieces between Mars and Jupiter is the ___ belt.|asteroid|comet;moon;dust|solarscale
The tail of a comet always points ___.|away from the Sun|toward the Sun;toward Earth;down|solarscale
Which one is closest to Earth?|the Moon|the Sun;Mars;Jupiter|solarscale
Jupiter's Great Red Spot is a giant ___.|storm|volcano;lake;crater|solarscale
Which planet spins on its side?|Uranus|Mars;Earth;Mercury|solarscale
Which planet has the shortest year?|Mercury|Venus;Earth;Mars|solarscale
Which is made of ice, dust and rock and grows a glowing tail near the Sun?|a comet|an asteroid;a moon;a planet|solarscale
Which of these is a rocky planet?|Mars|Saturn;Neptune;Jupiter|solarscale
The Sun holds about ___ of all the mass in our solar system.|99 percent|50 percent;10 percent;1 percent|solarscale
Earth spins once on its axis about every ___.|24 hours|365 days;12 hours;one month|rotrev
Earth travels once around the Sun in about ___.|365 days|24 hours;30 days;7 days|rotrev
Day and night are caused by Earth's ___.|rotation|revolution;tilt;orbit|rotrev
The seasons are caused mainly by Earth's ___ as it travels around the Sun.|tilt|distance from the Sun;speed;size|rotrev
Earth's axis is tilted about ___ degrees.|23.5|90;45;10|rotrev
When it is summer in the Northern Hemisphere, it is ___ in the Southern Hemisphere.|winter|summer;autumn;spring|rotrev
Earth spins in one direction, so the Sun seems to rise in the ___.|east|west;north;south|rotrev
A year is about 365 and a quarter days, so every four years we add a ___.|leap day|extra week;moon day;second summer|rotrev
A solar eclipse happens when the ___ passes between Earth and the Sun.|Moon|Sun;comet;Venus|rotrev
A lunar eclipse happens when Earth is between the Sun and the ___.|Moon|stars;Mars;Venus|rotrev
Summer days are longer because Earth's tilt points your half of the world ___ the Sun.|toward|away from;sideways to;behind|rotrev
Near the equator, day and night are about the same length ___.|all year|in winter only;in summer only;never|rotrev
The Sun is at its highest point in the sky around ___.|noon|sunrise;sunset;midnight|rotrev
Earth's path around the Sun is called its ___.|orbit|axis;equator;rotation|rotrev
The imaginary line Earth spins around is its ___.|axis|orbit;equator;horizon|rotrev
`));

BANK.sci_phys.push(...discRows(2, `
The three common states of matter are solid, liquid and ___.|gas|metal;powder;foam|states
Matter that keeps its own shape and size is a ___.|solid|liquid;gas;vapor|states
Matter that takes the shape of its container but keeps its size is a ___.|liquid|solid;gas;crystal|states
Matter that spreads out to fill its whole container is a ___.|gas|solid;liquid;block|states
When a solid turns into a liquid, it ___.|melts|freezes;condenses;evaporates|states
When a liquid turns into a solid, it ___.|freezes|melts;boils;evaporates|states
When a liquid turns into a gas, it ___.|evaporates|freezes;melts;hardens|states
When a gas cools and turns into a liquid, it ___.|condenses|melts;burns;breaks|states
Water freezes at ___.|0 degrees Celsius (32 °F)|100 degrees Celsius (212 °F);50 degrees Celsius;10 degrees Celsius|states
Water boils at ___.|100 degrees Celsius (212 °F)|0 degrees Celsius (32 °F);50 degrees Celsius;10 degrees Celsius|states
Anything that has mass and takes up space is called ___.|matter|energy;light;sound|states
Which one is NOT matter?|light|air;water;a rock|states
Which of these is a gas?|the air in a bike tire|a rubber tire;water;sand|states
Mass is the amount of ___ in an object.|matter|color;heat;light|states
You can measure mass with a ___.|balance|ruler;thermometer;clock|states
You can measure temperature with a ___.|thermometer|ruler;balance;measuring cup|states
A push or a pull is called a ___.|force|matter;mass;volume|forces
The force that pulls things down toward Earth is ___.|gravity|magnetism;friction;wind|forces
The force that slows down things that rub together is ___.|friction|gravity;magnetism;light|forces
Which surface has the most friction?|sandpaper|ice;glass;a wet floor|forces
A magnet pulls on objects made of ___.|iron|wood;plastic;glass|forces
Which would a magnet pick up?|a steel paper clip|a rubber band;a wooden spoon;a plastic cup|forces
Which would a magnet NOT pick up?|a plastic button|a nail;a steel screw;a paper clip|forces
Every magnet has two ends called ___.|poles|sides;wires;handles|forces
Two north poles of magnets will ___ each other.|push away|pull toward;stick to;ignore|forces
The north pole of one magnet and the south pole of another will ___ each other.|pull toward|push away;ignore;melt|forces
Which force can act without touching an object?|magnetism|kicking it;throwing it;pulling it with a rope|forces
A ball rolling across grass slows down and stops mostly because of ___.|friction|magnetism;light;sound|forces
If the forces on an object are balanced, the object ___.|does not change how it is moving|speeds up;gets heavier;turns magnetic|forces
A bigger push makes a ball go ___.|faster and farther|slower;nowhere;backward|forces
Wheels on a wagon make it easier to move because they ___.|cut down friction|add weight;make it magnetic;make it stick|forces
A ramp is a kind of simple machine called ___.|inclined plane|lever;pulley;wheel and axle|machines
A seesaw is a ___.|lever|ramp;pulley;wedge|machines
A knife blade works as a ___.|wedge|screw;pulley;wheel and axle|machines
A flagpole uses a rope and a wheel called a ___.|pulley|lever;wedge;screw|machines
A jar lid works like a ___.|screw|wedge;pulley;lever|machines
How does a simple machine, like a ramp or a lever, help us?|we can push or pull less hard|the load weighs less;it needs electricity to work;it does the work all by itself|machines
Lever, pulley, wheel and axle, inclined plane, wedge and ___ are the six simple machines.|screw|spring;gear;engine|machines
A doorknob is an example of a ___.|wheel and axle|wedge;ramp;pulley|machines
A crowbar is a ___.|lever|wedge;screw;pulley|machines
A ramp makes it easier to lift a heavy box because you push it over a ___ distance.|longer|shorter;zero;smaller|machines
The turning point of a lever is called the ___.|fulcrum|plane;wedge;axle|machines
Which one is NOT a simple machine?|a toaster|a ramp;a lever;a pulley|machines
A bicycle wheel turns on a rod called the ___.|axle|wedge;ramp;lever|machines
Energy of motion is called ___ energy.|kinetic|potential;static;solar|energy
A ball held high up has stored energy called ___ energy.|potential|kinetic;sound;heat|energy
The Sun gives us light and ___.|heat|ice;rain;sound|energy
A ringing bell gives off ___ energy.|sound|chemical;magnetic;nuclear|energy
A cup of hot cocoa warms your hands with ___ energy.|heat|sound;light;motion|energy
A toaster changes electrical energy into ___.|heat|sound;wind;food|energy
A light bulb changes electrical energy into light and ___.|heat|sound;ice;rain|energy
Food gives your body ___ energy.|chemical|electrical;sound;wind|energy
Plants use ___ energy to make food.|light|sound;wind;magnetic|energy
Which one has stored energy?|a stretched rubber band|a rolling ball;a flying bird;running water|energy
A wind turbine changes the energy of moving air into ___.|electricity|sunlight;rocks;water|energy
Which one gives off both light and heat?|a campfire|a mirror;the Moon;ice|energy
Which is an example of kinetic energy?|a running dog|a book on a shelf;a battery;a sleeping cat|energy
A battery stores ___ energy.|chemical|motion;sound;heat|energy
A complete path that electricity can flow around is a ___.|circuit|battery;switch;magnet|circuits
A circuit has to be ___ for a bulb to light.|closed|open;broken;empty|circuits
A switch turns a circuit off by making a ___ in it.|gap|bulb;battery;wire|circuits
Which material lets electricity flow through it?|copper wire|rubber;plastic;wood|circuits
A material that does NOT let electricity flow easily is called ___.|insulator|conductor;battery;wire|circuits
A material that lets electricity flow easily is a ___.|conductor|insulator;shadow;spring|circuits
The plastic around a wire keeps us safe because plastic is a good ___.|insulator|conductor;battery;magnet|circuits
Which would NOT carry electricity in a circuit?|a rubber band|a metal paper clip;a copper wire;a steel key|circuits
Which part of a flashlight gives it power?|the batteries|the case;the switch;the lens|circuits
Electricity from a wall outlet can be very ___, so never touch it.|dangerous|weak;slow;quiet|circuits
In a circuit, the wire is like a ___ for the electricity.|path|battery;storm;door|circuits
Lightning is a huge spark of ___ electricity.|static|battery;solar;wall|circuits
Rubbing a balloon on your hair can make ___ electricity.|static|solar;nuclear;wind|circuits
A bulb in a circuit does not light. Which is a good first check?|whether all the wires are touching|the color of the wire;the size of the room;the time of day|circuits
`));

BANK.sci_phys.push(...discRows(3, `
Salt stirred into water until it seems to disappear makes a ___.|solution|solid;pure metal;gas|mixtures
In salt water, the salt is the solute and the water is the ___.|solvent|solute;filter;crystal|mixtures
Sand mixed in water can be separated by ___.|filtering|using a magnet;freezing;burning|mixtures
Iron filings mixed with sand can be separated with a ___.|magnet|filter;thermometer;microscope|mixtures
Which one is a mixture?|trail mix|pure water;a gold bar;oxygen|mixtures
Which one is a solution?|sugar dissolved in tea|sand in water;oil in water;pebbles in a jar|mixtures
To get salt back out of salt water, you can let the water ___.|evaporate|be filtered;be magnetized;be shaken|mixtures
The parts of a mixture can be ___.|separated without making anything new|turned into a new substance;destroyed;changed into gas|mixtures
Oil floats on water because it is ___.|less dense|more dense;warmer;heavier|mixtures
Which helps sugar dissolve faster in water?|stirring|using bigger lumps;adding no water;keeping it cold|mixtures
Air is a mixture of ___.|gases|only oxygen;liquids;solids|mixtures
Which is a pure substance?|distilled water|ocean water;soil;orange juice|mixtures
Sugar dissolves faster in hot water than in cold water because heat ___.|speeds up the tiny particles|slows the sugar down;stops the stirring;makes the sugar heavier|mixtures
Which is a physical change?|ice melting|wood burning;a nail rusting;milk going sour|change
Which is a chemical change?|wood burning|ice melting;paper tearing;sugar dissolving|change
A new substance is made in a ___ change.|chemical|physical;slow;small|change
Which is a sign of a chemical change?|a new color and gas bubbles|a change in size;a change in shape;crushing|change||Think about an egg being cooked or a nail left in the rain. What do you see that was not there before?
Rusting iron is a ___.|chemical change|physical change;change of state;mixture|change
Cutting paper into pieces is a ___.|physical change|chemical change;burning;rusting|change
Baking cake batter makes new substances. It is a ___ change.|chemical|physical;shape;size|change
Water boiling into steam is a ___ change because it is still water.|physical|chemical;rusting;burning|change
Which one can be undone easily?|freezing water|burning a log;baking bread;rusting a bike|change
An apple slice turning brown is a ___ change.|chemical|physical;size;shape|change
Baking soda mixed with vinegar makes bubbles of new gas. This is a ___ change.|chemical|physical;shape;state|change
Crushing a can is a ___ change.|physical|chemical;burning;rusting|change
Dissolving sugar in water is a ___ change.|physical|chemical;rusting;burning|change
Which one is NOT a physical change?|bread toasting|chopping wood;melting butter;breaking glass|change
When matter changes state, it ___.|is still the same kind of matter|turns into a new substance;disappears;weighs nothing|change||Think of ice melting into water and then freezing again. Is it ever a different material?
The Moon's gravity is ___ than Earth's.|weaker|stronger;the same;zero|gravity
On the Moon you would weigh ___ than on Earth.|less|more;the same;nothing|gravity
Your mass is the same on the Moon because mass is the amount of ___ in you.|matter|pull;weight;height|gravity
Weight is a measure of the pull of ___ on an object.|gravity|friction;magnetism;wind|gravity
Gravity pulls objects ___.|toward the center of Earth|away from Earth;sideways;upward|gravity
A feather and a hammer dropped together on the airless Moon will ___.|land at the same time|float upward;fall very slowly;land at different times|gravity
The more mass an object has, the ___ its gravity.|stronger|weaker;shorter;colder|gravity
The farther apart two objects are, the ___ the pull of gravity between them.|weaker|stronger;steadier;heavier|gravity
What keeps the Moon traveling around Earth?|gravity|friction;magnetism;wind|gravity
The Sun's gravity keeps the planets ___.|in their orbits|still;from spinning;frozen|gravity
Weight is measured in units called ___.|newtons|meters;liters;seconds|gravity
A crumpled paper falls faster than a flat sheet because of less ___.|air resistance|gravity;mass;magnetism|gravity
Astronauts seem to float in orbit because they are ___.|falling around Earth|beyond all gravity;magnetized;very light|gravity
Heat always flows from ___.|hot things to cold things|cold things to hot things;cold things to cold things;nowhere|transfer
Heat moving through a solid by touch is called ___.|conduction|convection;radiation;evaporation|transfer
Heat moving in liquids and gases as they flow is called ___.|convection|conduction;radiation;insulation|transfer
Heat from the Sun reaches Earth through space by ___.|radiation|conduction;convection;friction|transfer
A metal spoon left in hot soup gets hot by ___.|conduction|radiation;evaporation;melting|transfer
Which material is the best insulator?|foam|copper;aluminum;iron|transfer
Which is a good conductor of heat?|metal|wood;plastic;wool|transfer
A hot air balloon rises because warm air is ___.|less dense|more dense;heavier;colder|transfer
At the top of a hill, a roller coaster has the most ___ energy.|potential|kinetic;sound;chemical|transfer
At the bottom of a hill, a roller coaster has the most ___ energy.|kinetic|potential;stored;chemical|transfer
Energy cannot be created or destroyed. It can only ___.|change from one form to another|be made from nothing;be lost forever;be used up|transfer
Rubbing your hands together changes motion energy into ___.|heat|chemical energy;magnetism;sunlight|transfer
A solar cell changes light into ___.|electrical energy|chemical energy;sound;wind|transfer
Most of the energy an old-style light bulb uses is wasted as ___.|heat|sound;sparks;magnetism|transfer
A fan changes electrical energy into ___.|motion|chemical energy;light only;rain|transfer
The highest point of a wave is the ___.|crest|trough;wavelength;wave bottom|waves
The lowest point of a wave is the ___.|trough|crest;wavelength;peak|waves
The distance from one crest to the next crest is the ___.|wavelength|amplitude;frequency;trough|waves
Sound cannot travel through ___.|empty space|water;steel;air|waves
Which can travel through empty space?|light|sound;ocean waves;an earthquake|waves
A higher pitch means the sound wave has a higher ___.|frequency|loudness;crest;gravity|waves
The loudness of a sound depends on the wave's ___.|amplitude|wavelength;color;speed of light|waves
Light bouncing off a surface is called ___.|reflection|refraction;absorption;evaporation|waves
Light bending as it passes from air into water is called ___.|refraction|reflection;absorption;condensation|waves
A straw looks bent in a glass of water because of ___.|refraction|reflection;gravity;evaporation|waves
Sound travels fastest through ___.|a solid|a gas;a liquid;empty space|waves
An echo is a sound that has ___.|bounced back|bent;slowed to a stop;turned into light|waves
A rainbow shows that white light is made of ___.|many colors|one color;no color;only heat|waves
A red apple looks red because it ___ red light.|reflects|absorbs;makes;blocks all|waves
Waves carry ___ from place to place.|energy|matter;water;air|waves
Radio waves, microwaves and visible light are all ___ waves.|electromagnetic|sound;ocean;seismic|waves
Earthquake waves are called ___ waves.|seismic|solar;light;radio|waves
`));
/* ---------- Discover: geography and civics (P2-37; CURRICULUM section 6) ---------- */
/* Three skills: geo_world (levels 1 and 2: grades K-2 and 3-4), geo_us (levels 1 and 2: grades 3-4 and 5-6) and civ (levels 1 and 2:
   grades K-2 and 5-6). CURRICULUM 6 leaves the cells "n/a" where a skill has no content for a grade band, so the levels of a skill
   count only the bands it has (geo_us 1 is the 3-4 column, geo_us 2 the 5-6 column, civ 2 the 5-6 column). Each item's `grade` says which.
   Same row format and helpers as d-disc.js (discRows, DISC_HINT). Map skills are asked in words (map words, coordinates written as
   pairs such as (3, 2), a key described in a sentence): no item needs a map or a picture. R-01d: the coordinate items also draw
   the grid (a seventh row field, VIZ.coordGrid) with the points the question names, never the answer. States, capitals, regions and borders are
   made from the tables below, in this file's order, with no random numbers, so the same file always gives the same items.
   Civics is neutral and age-appropriate: how government works, never who is in it; no living person and no holiday of one faith.
   Row = question | right answer | wrong answers (split by ;) | topic | picture (art name,emoji) | hint
   tools/test.js ("Discover 3-6, geography and civics P2-37") checks all of it. */

Object.assign(DISC_HINT, {
  // geo_world 1
  mapwords: 'Picture a drawing of a place the way a bird sees it. Think about the four main directions and where each one points.',
  landforms: 'Picture the shape of the land or water. Is it high or low, flat or steep, wet or dry?',
  continents: 'Think of the giant pieces of ground on Earth that the oceans separate. Which one has what the question describes?',
  oceans: 'Think of the huge seas on Earth. Picture which lands each one touches.',
  // geo_world 2
  grid: 'Count the squares one step at a time, starting from the corner marked (0, 0). Up is north and right is east.',
  key: 'A drawing like this comes with small helpers around its edges. Decide which helper does this job.',
  hemi: 'Imagine lines drawn on the ball that is Earth. Think about which line splits it into which halves.',
  climate: 'Think about how far a place is from the middle of Earth and how high it is, and what the sky is usually like there.',
  features: 'Picture a globe. Think about where on Earth this famous place is, and what lands and seas are near it.', // R-01d: the answer is not always a continent
  // geo_us 1
  capitals: 'The capital is where the state leaders meet. It is often not the biggest place in the state.',
  states: 'Each capital belongs to one state. Think about the part of the country it is in.',
  regions: 'Think of the country cut into five big areas by position. Where in the country is this state?',
  borders: 'Imagine the states as puzzle pieces. A neighbor touches this one along a line.',
  // geo_us 2
  landmarks: 'Think about the part of the country where this famous place is. Which state would you cross the country to reach it?',
  rivers: 'Follow the water from where it starts to where it ends, and think about which way the land slopes.',
  mountains: 'Think about where in the country this big line of peaks is, and how old and worn down it is.',
  timezones: 'Count the zones between the two places and decide which way the clock moves.',
  // civ 1
  helpers: 'Think about the job. What does this person do all day, and who do they help?',
  rules: 'Think about what could go wrong, or be unfair, if nobody had to follow the same rule.',
  symbols: 'Think about what a sign or a picture makes you think of when you see it.',
  needswants: 'Ask if you could do without it and still be well tomorrow. If not, it is a must-have.',
  community: 'Think about the neighborhood around you and who and what keeps it going smoothly for everyone.',
  // civ 2
  branches: 'Our government splits its jobs into three branches: making laws, carrying them out and judging them. Match the job to the branch.',
  constitution: 'Think about the written plan the nation agreed on long ago, and how it can be changed.',
  rights: 'Ask if it is something you are allowed to do, or something you should do to help the group.',
  economy: 'Think about what is being made, sold or bought, and who is doing it. Is it a thing you can hold or work done for you?',
  supply: 'Think about a store: how much is on the shelves, how many shoppers are lining up, and what happens to the price tag when one changes.',
});

BANK.geo_world = discRows(1, `
On a compass, the letter N stands for ___.|north|south;east;west|mapwords|compass-rose,🗺
On most maps, north is at the ___ of the map.|top|bottom;left;right|mapwords
On most maps, south is at the ___ of the map.|bottom|top;left;right|mapwords
On most maps, east is on the ___ side of the map.|right|left;top;bottom|mapwords
On most maps, west is on the ___ side of the map.|left|right;top;bottom|mapwords
The Sun comes up in the east and goes down in the ___.|west|north;south;east|mapwords
The opposite of north is ___.|south|east;west;up|mapwords
The opposite of east is ___.|west|north;south;left|mapwords
^If you face north, east is on your ___.|right|left;back;front|mapwords
^If you face north, west is on your ___.|left|right;back;front|mapwords
A map is a drawing of a place as seen from ___.|above|the side;inside;underneath|mapwords
The tool that shows which way is north is a ___.|compass|clock;ruler;scale|mapwords
A small picture on a map, such as a tree or a house, is a ___.|symbol|number;border;grid|mapwords
A map key tells you what the ___ on the map mean.|symbols|sounds;seasons;days|mapwords
Which one is a direction word?|south|sun;song;sand|mapwords
A map of your classroom shows ___.|where things are|what things smell like;what things cost;who is tallest|mapwords
Which one is a compass direction?|west|up;left;under|mapwords
^If you walk toward the place where the Sun sets, you are walking ___.|west|east;north;south|mapwords
On a map, the top is north. Which way is the bottom of the map?|south|east;west;north|mapwords
A very tall landform with a peak is a ___.|mountain|valley;island;lake|landforms
A low area of land between mountains or hills is a ___.|valley|mountain;island;desert|landforms
Land that has water all around it is called ___.|island|valley;mountain;plain|landforms
A big flat area of land is a ___.|plain|mountain;island;volcano|landforms
A hill is ___ than a mountain.|smaller|taller;wetter;wider|landforms
A large area of very dry land with little rain is a ___.|desert|island;beach;volcano|landforms
^A body of water with land all around it is a ___.|lake|island;peninsula;desert|landforms
A stream of water that flows across the land to the sea is a ___.|river|lake;valley;island|landforms
A mountain that can erupt with hot melted rock is a ___.|volcano|island;desert;beach|landforms
^Land with water on three sides is a ___.|peninsula|island;lake;valley|landforms
^A deep, narrow valley with steep sides, often cut by a river, is a ___.|canyon|plain;lake;hill|landforms
The sandy or rocky land beside the sea is a ___.|beach|valley;mountain;volcano|landforms
Which one is NOT a landform?|a cloud|a hill;a valley;an island|landforms
Which one is a body of water?|an ocean|a hill;a plain;a mountain|landforms
^A flat-topped area of high land is a ___.|plateau|valley;island;lake|landforms
A river that drops over a high cliff makes a ___.|waterfall|valley;island;plain|landforms
^A part of the ocean that cuts into the land is a ___.|bay|island;plain;hill|landforms
Which landform is usually the highest?|a mountain|a hill;a valley;a plain|landforms
How many continents are there?|seven|five;six;eight|continents||Say the names of the continents you know and count them on your fingers.
Which continent is the biggest?|Asia|Africa;Europe;Australia|continents
Which continent is the coldest and covered in ice?|Antarctica|Asia;Africa;Europe|continents
People in most of the United States live on the continent of ___.|North America|South America;Europe;Asia|continents
Which continent has the Amazon rain forest?|South America|Africa;Europe;Antarctica|continents
^Which continent is mostly one country?|Australia|Africa;Asia;Europe|continents
Which continent has the Sahara Desert?|Africa|Asia;Europe;Australia|continents
Giraffes live in the wild on the continent of ___.|Africa|Asia;Europe;Antarctica|continents
The South Pole is on the continent of ___.|Antarctica|Asia;Europe;North America|continents
China is on the continent of ___.|Asia|Africa;Europe;South America|continents
Mexico is on the continent of ___.|North America|South America;Europe;Asia|continents
Brazil is on the continent of ___.|South America|North America;Africa;Europe|continents
France is on the continent of ___.|Europe|Asia;Africa;Australia|continents
A continent is a very large piece of ___.|land|water;sky;ice|continents
^Africa, Antarctica, Asia, Australia, Europe, North America and ___ are the seven continents.|South America|Greenland;the Arctic;the Pacific|continents
^Which one of these is a continent?|Europe|Pacific;Sahara;Amazon|continents
^Which continent has the most people?|Asia|Africa;Europe;North America|continents
Which is the biggest ocean?|the Pacific Ocean|the Atlantic Ocean;the Indian Ocean;the Arctic Ocean|oceans
^Which is the smallest ocean?|the Arctic Ocean|the Pacific Ocean;the Atlantic Ocean;the Indian Ocean|oceans
Which ocean is between North America and Europe?|the Atlantic Ocean|the Pacific Ocean;the Indian Ocean;the Arctic Ocean|oceans
Which ocean touches the west coast of the United States?|the Pacific Ocean|the Atlantic Ocean;the Arctic Ocean;the Indian Ocean|oceans
Which ocean touches the east coast of the United States?|the Atlantic Ocean|the Pacific Ocean;the Arctic Ocean;the Indian Ocean|oceans
Most of Earth's surface is covered by ___.|water|land;ice;sand|oceans
Which one is an ocean?|the Atlantic|Asia;Africa;Europe|oceans
Ocean water tastes ___.|salty|sweet;sour;like lemons|oceans
^Which ocean is at the very top of the world, around the North Pole?|the Arctic Ocean|the Southern Ocean;the Pacific Ocean;the Indian Ocean|oceans
^Which ocean flows all the way around Antarctica?|the Southern Ocean|the Arctic Ocean;the Indian Ocean;the Atlantic Ocean|oceans
^Earth's five oceans are the Pacific, Atlantic, Indian, Arctic and ___.|Southern|Northern;Mediterranean;Caribbean|oceans
`);

BANK.geo_world.push(...discRows(2, `
In the point (4, 2), the first number tells how far to go ___.|across|up;down;back|grid||Think of walking along a hallway first, and then climbing stairs. Which move comes first when you read a point?|5;4,2
In the point (4, 2), the second number tells how far to go ___.|up|across;down;back|grid||Think of walking along a hallway first, and then climbing stairs. Which move comes second when you read a point?|5;4,2
Start at (0, 0). Go 3 across and 2 up. Where are you?|(3, 2)|(2, 3);(3, 3);(5, 0)|grid|||5
Start at (0, 0). Go 1 across and 4 up. Where are you?|(1, 4)|(4, 1);(1, 1);(5, 5)|grid|||5
A treasure is at (2, 5). From (0, 0) you go ___.|2 across and 5 up|5 across and 2 up;2 across and 2 up|grid|||6;2,5,T
A park is at (3, 4) and a school is at (3, 1). The school is ___ squares south of the park.|3|1;4;2|grid|||5;3,4,P;3,1,S
A library is at (1, 2) and a zoo is at (5, 2). The zoo is ___ squares east of the library.|4|2;5;6|grid|||6;1,2,L;5,2,Z
A bank is at (2, 2). Go 3 squares east and 1 square north. Where are you?|(5, 3)|(3, 5);(2, 2);(1, 3)|grid|||6;2,2,B
Which point is farthest to the east: (2, 1), (6, 1), (4, 4) or (1, 6)?|(6, 1)|(2, 1);(4, 4);(1, 6)|grid|||6;2,1;6,1;4,4;1,6
Which point is farthest north: (1, 2), (4, 6), (5, 3) or (6, 1)?|(4, 6)|(1, 2);(5, 3);(6, 1)|grid|||6;1,2;4,6;5,3;6,1
How many squares apart are (1, 1) and (1, 5)?|4|5;6;1|grid|||6;1,1;1,5
How many squares apart are (2, 3) and (7, 3)?|5|4;6;9|grid|||8;2,3;7,3
Which point is 2 across and 6 up from (0, 0)?|(2, 6)|(6, 2);(2, 2);(8, 0)|grid|||8
A kite is at (3, 3). Move it 2 squares west. Where is it?|(1, 3)|(5, 3);(3, 1);(3, 5)|grid|||5;3,3,K
A boat is at (4, 5). Move it 3 squares south. Where is it?|(4, 2)|(7, 5);(4, 8);(1, 5)|grid|||8;4,5,B
A compass rose shows ___.|directions|distance;weather;time|key
NE on a compass rose stands for ___.|northeast|northwest;southeast;southwest|key
Which direction is between south and west?|southwest|northwest;southeast;northeast|key
A map scale tells you ___.|how map distance matches real distance|which way is north;what colors mean;the name of the map|key
On a scale where 1 inch equals 10 miles, 3 inches on the map is ___ miles.|30|13;3;10|key
On a map where 1 centimeter equals 5 kilometers, two towns 4 centimeters apart are ___ kilometers apart.|20|9;4;45|key
On most maps, blue stands for ___.|water|forests;roads;deserts|key
A map title tells you ___.|what the map is about|how long the trip is;the scale;the compass|key
A political map shows ___.|borders of countries or states|rainfall;mountain height only;animals|key
A physical map shows ___.|landforms and water|city populations;borders only;bus routes|key
To find how far apart two towns are, use the map ___.|scale|key;title;border|key
To find out what a map symbol means, check the ___.|key|scale;title;border|key
To find which way is north, check the ___.|compass rose|scale;key;title|key
A road map is most useful for ___.|planning a car trip|finding the highest mountain;checking rainfall;choosing a pet|key
The equator divides Earth into the Northern and ___ Hemispheres.|Southern|Eastern;Western;Central|hemi
The imaginary line around the middle of Earth is the ___.|equator|Prime Meridian;horizon;border|hemi
Places near the equator are usually ___.|hot|cold;snowy;frozen|hemi
The North Pole is in the ___ Hemisphere.|Northern|Southern;Tropical;Equatorial|hemi
The Prime Meridian divides Earth into the Eastern and ___ Hemispheres.|Western|Northern;Southern;Central|hemi
Most of the United States is in the Northern and ___ Hemispheres.|Western|Southern;Eastern;Polar|hemi
Australia is in the ___ Hemisphere.|Southern|Northern;Western;Arctic|hemi
Lines of latitude run ___ around Earth.|east and west|north and south;diagonally;up and down|hemi
Lines of longitude run from ___.|pole to pole|east to west;sea to sea;the equator only|hemi
Latitude tells how far a place is north or south of the ___.|equator|Prime Meridian;compass;key|hemi
Longitude tells how far a place is east or west of the ___.|Prime Meridian|equator;North Pole;key|hemi
The farthest north place on Earth is the ___.|North Pole|equator;South Pole;Prime Meridian|hemi
A globe is a ___ model of Earth.|round|flat;square;paper-flat|hemi||Think of the shape Earth really is, and of the shape you can spin on a desk.
Places far from the equator, near the poles, are usually ___.|cold|hot;rainy;tropical|hemi
The usual weather of a place over many years is its ___.|climate|forecast;season;storm|climate||Today's rain or sun is one thing. This word is about the pattern a place keeps for a very long time.
Weather is what the sky is doing today. Climate is ___.|the usual weather over many years|tomorrow's weather;what you wear;only rain|climate||Think about a pattern that a place keeps for a long time, not just one day.
A tropical climate near the equator is ___ all year.|warm|freezing;snowy;dry and icy|climate
A desert climate is ___.|dry|rainy;icy;cloudy|climate
A polar climate is ___.|very cold|hot;tropical;warm and wet|climate
A tropical rain forest gets ___ rain.|a lot of|very little;no;only snow|climate
Which place has a polar climate?|Antarctica|the Amazon;the Sahara;Hawaii|climate
Which place usually has a desert climate?|the Sahara|the Amazon rain forest;Hawaii;Iceland|climate
It is colder near the poles because the Sun's light hits Earth there ___.|at a slant and spreads out|straight down;more brightly;for more hours a day|climate
The top of a high mountain is colder because the air there is ___.|thinner|thicker;heavier;wetter|climate
A place near the ocean usually has ___ temperatures than a place far inland.|milder|hotter;wilder;shorter|climate
The three main climate zones are tropical, temperate and ___.|polar|desert;mountain;ocean|climate
A temperate climate has ___.|four seasons|only summer;only winter;no seasons|climate
Most of the United States has a ___ climate.|temperate|polar;tropical;desert|climate
Mount Everest is the tallest mountain on Earth above sea level. It is in the ___ Mountains.|Himalaya|Alps;Andes;Rockies|features
The Himalayas are in ___.|Asia|Europe;Africa;South America|features
The Andes Mountains run along the west side of ___.|South America|Africa;Europe;Asia|features
The Alps are a mountain range in ___.|Europe|Asia;Africa;North America|features
The Nile River flows through ___.|Africa|Asia;Europe;South America|features
The Amazon River is in ___.|South America|Africa;Asia;Europe|features
The Sahara, the largest hot desert, is in ___.|Africa|Asia;Australia;South America|features
The Rocky Mountains are in ___.|North America|Europe;Asia;Africa|features
The Ganges River flows through ___.|India|Brazil;Egypt;Mexico|features||It is a very big country in South Asia, just south of the Himalaya mountains. The river is holy to many people there.
The Danube River flows through ___.|Europe|Asia;Africa;Australia|features
Mount Kilimanjaro is the tallest mountain in ___.|Africa|Asia;Europe;South America|features
The Great Barrier Reef is off the coast of ___.|Australia|Africa;Canada;Brazil|features
Mount Fuji, a famous volcano, is in ___.|Japan|Brazil;Egypt;Canada|features||It is a country made of islands in the Pacific Ocean, east of Korea in Asia.
The Yangtze River flows through ___.|China|India;Egypt;Brazil|features||It is a huge country in East Asia, the home of the Great Wall and of giant pandas.
The biggest island in the world that is not a continent is ___.|Greenland|Iceland;Hawaii;Cuba|features
The deepest spot in the ocean is in the Mariana ___.|Trench|Canyon;Mountain;Island|features
`));

/* ---------- geo_us: the 50 states, their capitals, five regions and neighbours, all from tables ---------- */
// code | state | capital | region (NE, SE, MW, SW, W, or - when books disagree) | a big city that is NOT the capital
const DISC_ST = `
AL|Alabama|Montgomery|SE|Birmingham
AK|Alaska|Juneau|W|Anchorage
AZ|Arizona|Phoenix|SW|Tucson
AR|Arkansas|Little Rock|-|Fort Smith
CA|California|Sacramento|W|Los Angeles
CO|Colorado|Denver|-|Colorado Springs
CT|Connecticut|Hartford|NE|New Haven
DE|Delaware|Dover|-|Wilmington
FL|Florida|Tallahassee|SE|Miami
GA|Georgia|Atlanta|SE|Savannah
HI|Hawaii|Honolulu|W|Hilo
ID|Idaho|Boise|W|Idaho Falls
IL|Illinois|Springfield|MW|Chicago
IN|Indiana|Indianapolis|MW|Fort Wayne
IA|Iowa|Des Moines|MW|Cedar Rapids
KS|Kansas|Topeka|MW|Wichita
KY|Kentucky|Frankfort|-|Louisville
LA|Louisiana|Baton Rouge|-|New Orleans
ME|Maine|Augusta|NE|Portland
MD|Maryland|Annapolis|-|Baltimore
MA|Massachusetts|Boston|NE|Springfield
MI|Michigan|Lansing|MW|Detroit
MN|Minnesota|Saint Paul|MW|Minneapolis
MS|Mississippi|Jackson|SE|Biloxi
MO|Missouri|Jefferson City|MW|Kansas City
MT|Montana|Helena|W|Billings
NE|Nebraska|Lincoln|MW|Omaha
NV|Nevada|Carson City|-|Las Vegas
NH|New Hampshire|Concord|NE|Manchester
NJ|New Jersey|Trenton|NE|Newark
NM|New Mexico|Santa Fe|SW|Albuquerque
NY|New York|Albany|NE|New York City
NC|North Carolina|Raleigh|SE|Charlotte
ND|North Dakota|Bismarck|MW|Fargo
OH|Ohio|Columbus|MW|Cleveland
OK|Oklahoma|Oklahoma City|-|Tulsa
OR|Oregon|Salem|W|Portland
PA|Pennsylvania|Harrisburg|NE|Philadelphia
RI|Rhode Island|Providence|NE|Newport
SC|South Carolina|Columbia|SE|Charleston
SD|South Dakota|Pierre|MW|Sioux Falls
TN|Tennessee|Nashville|SE|Memphis
TX|Texas|Austin|SW|Houston
UT|Utah|Salt Lake City|-|Provo
VT|Vermont|Montpelier|NE|Burlington
VA|Virginia|Richmond|-|Norfolk
WA|Washington|Olympia|W|Seattle
WV|West Virginia|Charleston|-|Huntington
WI|Wisconsin|Madison|MW|Milwaukee
WY|Wyoming|Cheyenne|W|Casper
`;
// states that share a border (a line on the ground; a state touching another at one point, or across water only, is not listed)
const DISC_ADJ = `
AL: FL GA MS TN
AZ: CA NV UT NM
AR: LA MS MO OK TN TX
CA: AZ NV OR
CO: KS NE NM OK UT WY
CT: MA NY RI
DE: MD NJ PA
FL: AL GA
GA: AL FL NC SC TN
ID: MT NV OR UT WA WY
IL: IN IA KY MO WI
IN: IL KY MI OH
IA: IL MN MO NE SD WI
KS: CO MO NE OK
KY: IL IN MO OH TN VA WV
LA: AR MS TX
ME: NH
MD: DE PA VA WV
MA: CT NH NY RI VT
MI: IN OH WI
MN: IA ND SD WI
MS: AL AR LA TN
MO: AR IL IA KS KY NE OK TN
MT: ID ND SD WY
NE: CO IA KS MO SD WY
NV: AZ CA ID OR UT
NH: ME MA VT
NJ: DE NY PA
NM: AZ CO OK TX
NY: CT MA NJ PA VT
NC: GA SC TN VA
ND: MN MT SD
OH: IN KY MI PA WV
OK: AR CO KS MO NM TX
OR: CA ID NV WA
PA: DE MD NJ NY OH WV
RI: CT MA
SC: GA NC
SD: IA MN MT NE ND WY
TN: AL AR GA KY MS MO NC VA
TX: AR LA NM OK
UT: AZ CO ID NV WY
VT: MA NH NY
VA: KY MD NC TN WV
WA: ID OR
WV: KY MD OH PA VA
WI: IA IL MI MN
WY: CO ID MT NE SD UT
`;
// pairs that touch at a point or across water: never a right answer, never a wrong one
const DISC_TOUCH = ['AZ CO', 'NM UT', 'IL MI', 'MI MN', 'NY RI', 'MD DC'];

(function () {
  const ST = DISC_ST.trim().split('\n').map(r => {
    const f = r.split('|');
    return {c: f[0], n: f[1], cap: f[2], reg: f[3], big: f[4]};
  });
  const byC = {};
  ST.forEach(s => { byC[s.c] = s; });
  const adj = {};
  DISC_ADJ.trim().split('\n').forEach(r => { adj[r.split(':')[0]] = r.split(':')[1].trim().split(' '); });
  const NAME = {NE: 'Northeast', SE: 'Southeast', MW: 'Midwest', SW: 'Southwest', W: 'West'};
  const REGS = ['NE', 'SE', 'MW', 'SW', 'W'];
  const rows = [];
  // capitals: state -> capital. Wrong: the big city that is not the capital (when it has one) and capitals of other states
  ST.forEach((s, i) => {
    if (s.cap.includes(s.n)) return; // Oklahoma City: the state's name would give the answer away
    const ds = [s.big];
    for (let k = 1; ds.length < 3; k++) {
      const o = ST[(i + k * 13 + 5) % ST.length];
      if (o.c !== s.c && o.cap !== s.cap && !ds.includes(o.cap)) ds.push(o.cap);
    }
    rows.push(`What is the capital of ${s.n}?|${s.cap}|${ds.join(';')}|capitals`);
  });
  rows.push('The capital of the United States is ___.|Washington, D.C.|New York City;Philadelphia;Chicago|capitals');
  // states: capital -> state, for 28 states, the wrong states chosen from the same region first
  ST.forEach((s, i) => {
    if (s.cap.includes(s.n) || i % 2 === 1 && i % 7 !== 0) return;
    const same = ST.filter(o => o.c !== s.c && s.reg !== '-' && o.reg === s.reg);
    const rest = ST.filter(o => o.c !== s.c && !same.includes(o));
    const ds = [];
    for (let k = 0; ds.length < 3; k++) {
      const o = k < same.length && k < 3 ? same[(i + k * 3) % same.length] : rest[(i * 5 + k * 11) % rest.length];
      if (!ds.includes(o.n) && o.n !== s.n) ds.push(o.n);
    }
    rows.push(`${s.cap} is the capital of which state?|${s.n}|${ds.join(';')}|states`);
  });
  rows.push('How many states are in the United States?|50|48;51;52|states');
  // regions: five regions, 41 states whose region books agree on (R-01d: Nevada and Utah are "-": many maps put them in the Southwest)
  ST.forEach((s, i) => {
    if (s.reg === '-') return;
    // AUD-DISC: never "West" as a wrong answer for a Southwest state (the Census map puts Arizona and New Mexico in the West)
    const others = REGS.filter(r => r !== s.reg && !(s.reg === 'SW' && r === 'W')), ds = [];
    for (let k = 0; ds.length < 3; k++) ds.push(NAME[others[(i + k) % others.length]]);
    rows.push(`Which region of the United States is ${s.n} in?|${NAME[s.reg]}|${[...new Set(ds)].join(';')}|regions`);
  });
  // borders: one neighbour as the right answer (rotating through the list), three states that do not touch it, from the same region first
  ST.forEach((s, i) => {
    const nb = adj[s.c];
    if (!nb || nb.length < 2) return;
    const right = byC[nb[(i * 3) % nb.length]];
    const touch = new Set([...nb, s.c]);
    DISC_TOUCH.forEach(p => { const [x, y] = p.split(' '); if (x === s.c) touch.add(y); if (y === s.c) touch.add(x); });
    const far = ST.filter(o => !touch.has(o.c) && o.c !== 'AK' && o.c !== 'HI');
    const near = far.filter(o => o.reg === s.reg && s.reg !== '-'), ds = [];
    for (let k = 0; ds.length < 3; k++) {
      const o = k < near.length && k < 1 ? near[(i + k) % near.length] : far[(i * 7 + k * 17) % far.length];
      if (!ds.includes(o.n)) ds.push(o.n);
    }
    rows.push(`Which state shares a border with ${s.n}?|${right.n}|${ds.join(';')}|borders`);
  });
  BANK.geo_us = discRows(1, rows.join('\n'), '3-4');
})();

BANK.geo_us.push(...discRows(2, `
The Statue of Liberty stands in the harbor of ___.|New York|Boston;Washington, D.C.;Florida|landmarks
The Grand Canyon is mostly in ___.|Arizona|Texas;Utah;Colorado|landmarks
Mount Rushmore, with four presidents carved in rock, is in ___.|South Dakota|Montana;Wyoming;Nebraska|landmarks
The Golden Gate Bridge is in ___.|California|Oregon;New York;Florida|landmarks
The Gateway Arch is in ___.|Missouri|Illinois;Ohio;Kansas|landmarks
Old Faithful, a famous geyser, is in ___ National Park.|Yellowstone|Yosemite;Zion;Acadia|landmarks
The Liberty Bell is in ___.|Philadelphia|Boston;Chicago;Atlanta|landmarks
The Space Needle is in ___.|Seattle|Denver;Dallas;Miami|landmarks
Niagara Falls is on the border between New York and ___.|Canada|Mexico;Vermont;Ohio|landmarks
The Alamo is in ___.|Texas|Florida;Arizona;Louisiana|landmarks
Denali (also called Mount McKinley), the highest mountain in North America, is in ___.|Alaska|Colorado;Washington;Wyoming|landmarks
The Everglades, a huge wetland, are in ___.|Florida|Georgia;Texas;Louisiana|landmarks
The White House is in ___.|Washington, D.C.|New York City;Boston;Philadelphia|landmarks
Crater Lake, the deepest lake in the United States, is in ___.|Oregon|Washington;Idaho;Nevada|landmarks
Mount St. Helens is a volcano in ___.|Washington|Oregon;Idaho;Montana|landmarks
Death Valley, one of the hottest places on Earth, is mostly in ___.|California|Arizona;Nevada;Texas|landmarks
Lake Michigan is the only Great Lake entirely inside the ___.|United States|Canada;Mexico;Alaska|landmarks||The other four Great Lakes are shared with the country to the north. This one is not.
Which is the biggest of the Great Lakes?|Lake Superior|Lake Erie;Lake Ontario;Lake Michigan|landmarks||It is the one farthest north. Minnesota is on its shore.
Cape Canaveral, where rockets are launched, is in ___.|Florida|Texas;California;Alaska|landmarks
The Mississippi River flows into the ___.|Gulf of Mexico, also called the Gulf of America|Atlantic Ocean, near New York;Pacific Ocean, near California;Great Lakes, near Canada|rivers
The Mississippi River flows mostly from north to ___.|south|east;west;north|rivers
The Colorado River carved the ___.|Grand Canyon|Rocky Mountains;Great Lakes;Death Valley|rivers
The Ohio River flows into the ___ River.|Mississippi|Colorado;Hudson;Columbia|rivers
The Hudson River runs through ___.|New York|Texas;Oregon;Florida|rivers
The Rio Grande forms part of the border between Texas and ___.|Mexico|Canada;Oklahoma;Florida|rivers
The Columbia River flows through the Pacific ___.|Northwest|Southwest;Northeast;Southeast|rivers
The Missouri River flows into the ___ River.|Mississippi|Ohio;Hudson;Colorado|rivers
The Great Lakes are in the northern United States, next to ___.|Canada|Mexico;the Gulf;Alaska|rivers
The Great Salt Lake is in ___.|Utah|Nevada;Idaho;Colorado|rivers
The Great Plains are mostly ___.|flat grassland|snowy mountains;thick rain forest;sand dunes|rivers
A river that flows into a bigger river is called a ___.|tributary|delta;canyon;harbor|rivers
Where a river meets the sea and spreads out, it often builds a ___.|delta|canyon;peak;volcano|rivers
The Appalachian Mountains run through the ___ part of the United States.|eastern|western;central;far northern|mountains
The Rocky Mountains are in the ___ part of the United States.|western|eastern;southern coast;central plains|mountains
The Sierra Nevada mountains are in ___.|California|Maine;Florida;Ohio|mountains
Which mountain range is older, with lower and rounder peaks worn down over time?|the Appalachian Mountains|the Rocky Mountains;the Sierra Nevada;the Cascades|mountains
The Cascade Range, with volcanoes like Mount St. Helens, is in the ___.|Pacific Northwest|Southeast;Midwest;Northeast|mountains
The Appalachian Mountains stretch from Canada south to ___.|Alabama|Texas;Nebraska;Utah|mountains
Which is the tallest mountain in the United States?|Denali, also called Mount McKinley|Mount Rainier;Mount Whitney;Mount Mitchell|mountains
The long mountain chain down the western side of North America, with peaks over 14,000 feet, is the ___.|Rocky Mountains|Appalachians;Ozarks;Alps|mountains
The ___ Mountains are in the northeast of the United States and include Mount Washington.|White|Rocky;Sierra;Cascade|mountains
Mount Whitney, the highest peak in the lower 48 states, is in the ___ mountains.|Sierra Nevada|Appalachian;Ozark;Catskill|mountains
Mauna Loa and Kilauea are volcanoes in ___.|Hawaii|Alaska;Oregon;Florida|mountains||This state is a chain of islands in the Pacific Ocean. Volcanoes made them.
The lower 48 states have ___ main time zones.|four|two;three;six|timezones
Which is the easternmost main time zone of the lower 48 states?|Eastern|Pacific;Central;Mountain|timezones
When it is noon in New York (Eastern), it is ___ in Chicago (Central).|11 a.m.|1 p.m.;noon;10 a.m.|timezones
When it is 3 p.m. in Eastern Time, it is ___ in Pacific Time.|noon|6 p.m.;2 p.m.;1 p.m.|timezones
Going west across time zones, the clock time gets ___.|earlier|later;the same|timezones||The Sun is high for the east coast before the west coast. Think about what that does to the clocks as you go.
Going east across time zones, the clock time gets ___.|later|earlier;the same|timezones||The Sun is high for the east coast before the west coast. Think about what that does to the clocks as you go.
Time zones exist because Earth ___.|spins|is flat;is hot inside;has oceans|timezones||Think about the ball of Earth turning, so the Sun shines on one side at a time.
Los Angeles is in the ___ time zone.|Pacific|Eastern;Central;Mountain|timezones
Chicago is in the ___ time zone.|Central|Eastern;Pacific;Mountain|timezones
Denver is in the ___ time zone.|Mountain|Pacific;Central;Eastern|timezones
New York City is in the ___ time zone.|Eastern|Central;Pacific;Mountain|timezones
When it is 9 a.m. in Pacific Time, it is ___ in Mountain Time.|10 a.m.|8 a.m.;9 a.m.;noon|timezones
A game starts at 8 p.m. Eastern Time. A fan in the Central time zone should tune in at ___.|7 p.m.|9 p.m.;8 p.m.;6 p.m.|timezones
Earth is divided into about ___ main time zones.|24|12;7;50|timezones
Each time zone is about ___ wide in clock time.|one hour|ten hours;half a day;one minute|timezones||There are 24 zones around the whole Earth, and a day is 24 of what?
Pacific Time is ___ hours behind Eastern Time.|3|1;2;4|timezones
How many hours ahead of Pacific Time is Mountain Time?|1|2;3;0|timezones
`, '5-6'));

BANK.civ = discRows(1, `
Who helps put out fires?|a firefighter|a police officer;a pilot;a farmer|helpers
Who helps keep us safe in our town?|a police officer|a baker;a farmer;a painter|helpers
Who helps sick people feel better?|a doctor|a baker;a pilot;a farmer|helpers
Who brings letters and packages to our homes?|a mail carrier|a dentist;a teacher;a school bus driver|helpers
Who teaches students at school?|a teacher|a pilot;a farmer;a baker|helpers
Who takes care of your teeth?|a dentist|a baker;a pilot;a firefighter|helpers
Who grows food for us on a farm?|a farmer|a librarian;a dentist;a firefighter|helpers
Who drives the big yellow bus to school?|a bus driver|a pilot;a chef;a vet|helpers
Who helps you find and borrow books?|a librarian|a farmer;a vet;a bookstore clerk|helpers
Who takes care of sick pets and farm animals?|a veterinarian|a baker;a pilot;a pet store worker|helpers
Who builds houses and buildings?|a builder|a dentist;a vet;a librarian|helpers
Who collects the trash and recycling?|a sanitation worker|a baker;a pilot;a dentist|helpers
Community helpers are people who ___.|do jobs that help others|only watch TV;never work;live alone|helpers||Think of the firefighter, the teacher and the mail carrier. What do they all have in common?
Who makes bread and cakes in a bakery?|a baker|a pilot;a dentist;a vet|helpers
Why do we have rules at school?|to keep everyone safe and fair|to make people sad;to stop learning;so grown-ups can do what they want|rules
What should you do before you cross a street?|stop and look both ways|run across as fast as you can;close your eyes;hop|rules
At a red light, cars must ___.|stop|go fast;sing;honk|rules
^A rule made for everyone in a town, state or country is called a ___.|law|toy;game;story|rules
Who must follow the law?|everyone|only kids;only grown-ups;nobody|rules
A good rule for the playground is to ___.|take turns|push others;grab all the balls;shout|rules
^If someone breaks a rule, there is a ___.|consequence|prize;party;holiday|rules
Wearing a seat belt is a rule that keeps you ___.|safe|late;hungry;cold|rules
Raising your hand in class helps everyone ___.|get a turn to talk|talk at once;nap;go home|rules
Which is a fair way to share a toy?|take turns|take it and run;hide it;say it is yours|rules
A good citizen follows the rules and ___.|helps others|is rude;takes things;litters|rules
Voting is a fair way for a group to ___.|make a choice|sleep;pay bills;let the oldest person decide|rules
Walking in the hallway at school helps keep everyone ___.|safe|loud;late;hungry|rules
The flag of the United States has ___ stripes.|13|10;50;7|symbols|us-flag,🚩
The flag of the United States has ___ stars.|50|13;48;100|symbols
Each star on the United States flag stands for a ___.|state|president;city;holiday|symbols
^The 13 stripes on the flag stand for the first 13 ___.|colonies|cities;kings;oceans|symbols
The Statue of Liberty is a symbol of ___.|freedom|money;sports;weather|symbols
The bald eagle is a symbol of the ___.|United States|Mexico;Canada;United Kingdom|symbols
The colors of the United States flag are red, white and ___.|blue|green;yellow;black|symbols
The Statue of Liberty holds a ___ in her raised hand.|torch|book;flag;sword|symbols
^A symbol is a picture or thing that stands for an ___.|idea|owner;lunch;address|symbols
A red eight-sided sign on a street corner tells drivers to ___.|stop|go fast;sing;honk|symbols
^A national anthem is a ___ about a country.|song|map;game;rule|symbols
Which one is a United States symbol?|the bald eagle|a kangaroo;a panda;a lion|symbols
The White House is where the President lives and ___.|works|swims;grows corn;plays ball|symbols
^Washington, D.C. is the ___ of the United States.|capital|farm;lake;biggest city|symbols
Which is a need?|food|fancy sneakers;a video game;a toy|needswants
Which is a want?|a new toy|water;a home;warm winter clothes|needswants
Which is a need?|clean water|a swimming pool;a puzzle;a bike|needswants
Which is a want?|a game|a warm coat;water;a home|needswants
People need ___ to stay safe from the weather.|shelter|a game;a bike;a phone|needswants
Food, water, clothes and a home are all ___.|needs|wants;toys;games|needswants
Things we would like to have but can live without are ___.|wants|needs;rules;laws|needswants
A need is something you must have to ___.|live and stay healthy|have fun;look cool;win a game|needswants||Think about food, water and a home. What do they let you do?
Which is a need on a freezing day?|a warm coat|a sun hat;a toy;a game|needswants
Which is a want?|a toy robot|a bed;a coat;a healthy breakfast|needswants
Saving money means keeping some to use ___.|later|never;now only;yesterday|needswants
A community is a group of people who ___.|live, work or play in the same place|live far from everyone;never talk;are all one age|community
Where can you borrow books for free?|a library|a bank;a gas station;a bakery|community
A big place with many people and tall buildings is a ___.|city|farm;pond;hill|community
A town park is a place for everyone to ___.|share and enjoy|own;sell;hide|community
People in a community can help each other by ___.|working together|staying apart;being mean;never sharing|community
^A mayor is the leader of a ___.|town or city|school;state;whole country|community
A principal is the leader of a ___.|school|town;state;country|community
Which is a way to be a good neighbor?|helping with a chore|making loud noise at night;tossing trash;ignoring them|community
What do we call the people who live near you?|neighbors|astronauts;kings;pilots|community
A fire station is where ___ work.|firefighters|doctors;teachers;police officers|community
A post office is where you can ___.|mail a letter|see a movie;borrow a book;buy food|community
A hospital is a place where ___.|sick people get care|people mail letters;books are kept;food is grown|community
A bus or a train helps people ___.|get from place to place|cook;sleep;paint|community
`);

BANK.civ.push(...discRows(2, `
The three branches of the United States government are legislative, executive and ___.|judicial|military;federal;political|branches
Congress makes the laws. It is part of the ___ branch.|legislative|executive;judicial;military|branches
The President leads the ___ branch.|executive|legislative;judicial;military|branches
Courts and judges are part of the ___ branch.|judicial|legislative;executive;military|branches
Which branch decides what laws mean and whether they were broken?|judicial|legislative;executive;military|branches
Which branch carries out and enforces the laws?|executive|legislative;judicial;state|branches
Congress has two parts, the Senate and the ___.|House of Representatives|Supreme Court;Cabinet;White House|branches
How many senators does each state have?|two|one;three;fifty|branches
The highest court in the United States is the ___.|Supreme Court|Senate;Cabinet;Court of Appeals|branches
Each branch can limit the power of the others. This idea is called ___.|checks and balances|majority rule;free trade;taxes|branches
A President can say no to a bill by using a ___.|veto|vote;verdict;visa|branches
A proposed law is called a ___.|bill|ballot;budget;bond|branches
The leader of a state government is a ___.|governor|mayor;state senator;judge|branches
The leader of a city or town is a ___.|mayor|governor;senator;judge|branches
A government in which people choose their leaders by voting is a ___.|democracy|monarchy;empire;colony|branches
In a republic, the people choose ___ to make decisions for them.|representatives|kings;judges only;relatives|branches
Congress meets in the Capitol building in ___.|Washington, D.C.|New York City;Philadelphia, Pennsylvania;Boston|branches
The Constitution is the ___ of the United States.|supreme law of the land|oldest song;first map;flag|constitution
The first words of the Constitution are "We the ___."|People|Kings;States only;Judges|constitution
A change added to the Constitution is called ___.|amendment|invention;election;island|constitution
The first ten amendments are called the ___.|Bill of Rights|Declaration of Independence;Pledge;Preamble|constitution
The Bill of Rights protects the rights of ___.|the people|only the President;only judges;only soldiers|constitution
The Constitution was written in the year ___.|1787|1492;1620;1865|constitution
The Declaration of Independence said the colonies were free from ___ rule.|British|French;Spanish;Mexican|constitution
The Declaration of Independence was adopted in ___.|1776|1492;1812;1865|constitution
The delegates met in ___ to write the Constitution.|Philadelphia|Boston;Washington, D.C.;New York|constitution
A constitution is a set of basic ___ for how a government works.|rules|songs;maps;prices|constitution
The Preamble is the ___ of the Constitution.|introduction|last part;list of states;signature page|constitution
The First Amendment protects freedom of speech, religion, the press, assembly and ___.|petition|travel;money;weather|constitution
Under the Constitution, every state also has ___.|its own state government|no laws;its own money and its own army;no courts|constitution
Power shared between the national government and the state governments is called ___.|federalism|monarchy;trade;taxes|constitution
The Constitution can be changed by ___.|adding an amendment|a coin toss;one person's order;nothing, it never changes|constitution
Which is a responsibility of a citizen?|obeying the laws|ignoring the laws;skipping every rule;breaking promises|rights
Which is a right of people in the United States?|freedom of speech|never paying taxes;a free house;driving at any age|rights
Citizens aged 18 and over have the right to ___.|vote|drive a bus;be a judge;skip taxes|rights
Serving on a jury is a ___ of citizens.|duty|prize;game;hobby|rights
Paying taxes is a ___ of citizens.|responsibility|right to refuse;prize;choice|rights
Taxes pay for things like roads, schools and ___.|fire departments|movie tickets;family vacations;restaurant meals|rights
Which is a way to be a good citizen?|helping clean up a park|littering;ignoring neighbors;breaking rules|rights
A fair trial is a right of people ___ of a crime.|accused|bored;proud;young|rights
Freedom of religion means people may ___.|choose their own beliefs|be punished for their beliefs;be forced to join one religion;follow only the leader's religion|rights
Which is NOT a right of United States citizens?|voting at age 10|freedom of speech;voting at age 18 and over;a fair trial|rights
Freedom of the press means newspapers can ___.|report the news without government control|print only what the government says;never print;sell nothing|rights
A citizen is a person who belongs to a ___.|country|club;band;team|rights
Rights come with ___.|responsibilities|nothing;gifts;holidays|rights
A student who returns a library book on time is showing ___.|responsibility|bravery;luck;speed|rights
Something you can touch and buy, like a shirt, is a ___.|good|service;tax;job|economy
Work done for you, like a haircut, is a ___.|service|good;product;tax|economy
Which one is a service?|a dentist cleaning teeth|a loaf of bread;a toothbrush from the store;a jacket|economy
Which one is a good?|a bicycle|a haircut;a bus ride;a lesson|economy
A person who buys goods and services is a ___.|consumer|producer;banker;farmer|economy
A person or company that makes goods is a ___.|producer|consumer;customer;shopper|economy
Money earned from a job is called ___.|income|tax;debt;a loan|economy
Trading things without using money is called ___.|bartering|banking;taxing;voting|economy
Money that people pay to the government for public services is called ___.|taxes|wages;prices;profits|economy
A place where people keep their money safe is a ___.|bank|market;library;factory|economy
Spending less than you earn lets you ___.|save|owe;lose;trade|economy
Something that is hard to get and that many people want is said to be ___.|scarce|plentiful;free;cheap|economy
A budget is a plan for how to ___ money.|spend and save|lose;hide;print|economy
A factory line where each worker does one job is an example of ___.|division of labor|a budget;scarcity;bartering|economy
Supply is how much of something is ___.|for sale or available|wanted by shoppers at a store;taxed;wasted|supply
Demand is how much people ___ something.|want to buy|sell;make and put on sale;hide|supply
Many people want a toy but there are few of them. The price usually ___.|goes up|goes down;stays zero;disappears|supply
A store has too many apples and few buyers. The price usually ___.|goes down|goes up;triples;stays high forever|supply
When demand goes up and supply stays the same, prices tend to ___.|rise|fall;vanish;stay free|supply
When supply goes up and demand stays the same, prices tend to ___.|fall|rise;double;never change|supply
A frost destroys many orange trees. The supply of oranges ___.|goes down|goes up;stays the same;doubles|supply
More people want umbrellas on a rainy day. The demand ___.|goes up|goes down;stays zero;is gone|supply
A price is the amount of money you pay for ___.|a good or service|a vote;a law;a river|supply
Competition between businesses often leads to ___.|lower prices and better goods|higher prices and fewer choices;no choices;empty stores|supply
A market is any place where buyers and ___ meet.|sellers|judges;voters;firefighters|supply
Very few of a rare stamp exist and many people want one. Its price is ___.|high|low;zero;always the same|supply
A shop has too many winter coats left in spring. It may ___ the price to sell them.|lower|raise;triple;hide|supply
Which would make the price of gas go up?|less gas being supplied|more gas being made;fewer drivers;a new gas well opening nearby|supply
`, '5-6'));
/* ---------- KINDS2: Discover items for the new kinds (sort, match, order) ---------- */
/* A first set per Discover stop: 5 sort items (form 'sort', bins {name: [items]}), 2 match and 1 order. A later content pass adds more.
   Items go at the END of each bank, so a saved review item (q.bk.bi, an index into the bank) still finds the same item.
   genBank (37-bank.js) draws these forms by share (BANKSHARE in 49b-kinds2.js: sort 25%, match 15%, order 10%), so a level keeps about
   half of its questions as choice however many items it has. Level 1 is Kindergarten: aloud items, some with pictures (cp).
   Format of each form: CURRICULUM section 8 and the header of 37-bank.js. */
const DK2 = (id, lv, topic, list) => BANK[id].push(...list.map(it => Object.assign({lv, topic}, lv == 1 ? {aloud: true} : {}, it)));

// ---- Living Things ----
DK2('sci_life', 1, 'living', [
  {form: 'sort', q: 'Sort them: living or not living?', hint: 'Living things grow, eat and breathe. Does it grow?',
    bins: {living: ['dog', 'tree', 'fish'], 'not living': ['ball', 'car']},
    cp: {dog: ['dog', '🐶'], tree: ['tree', '🌳'], fish: ['fish', '🐟'], ball: ['ball', '⚽'], car: ['car', '🚗']}},
  {form: 'sort', q: 'Is it living or not living?', hint: 'Living things grow and need food and water. Does it need food?',
    bins: {living: ['bird', 'flower'], 'not living': ['shoe', 'book', 'spoon']},
    cp: {bird: ['bird', '🐦'], flower: ['flower', '🌸'], shoe: ['shoe', '👟'], book: ['book', '📖'], spoon: ['spoon', '🥄']}},
  {form: 'sort', topic: 'covers', q: 'Sort the animals: fur, feathers or scales?', hint: 'Think about touching it. Is it fluffy, soft and light, or smooth and hard?',
    bins: {fur: ['cat', 'bear'], feathers: ['duck', 'owl'], scales: ['fish', 'snake']},
    cp: {cat: ['cat', '🐱'], bear: ['bear', '🐻'], duck: ['duck', '🦆'], owl: ['owl', '🦉'], fish: ['fish', '🐟'], snake: ['snake', '🐍']}},
  {form: 'sort', topic: 'habitat', q: 'Where does it live: in water or on land?', hint: 'Does it swim in the water all day?',
    bins: {water: ['fish', 'octopus', 'whale'], land: ['horse', 'cow']},
    cp: {fish: ['fish', '🐟'], octopus: ['octopus', '🐙'], whale: ['whale', '🐳'], horse: ['horse', '🐴'], cow: ['cow', '🐄']}},
  {form: 'sort', topic: 'needs', q: 'Sort them: does a plant need it, or not?', hint: 'A plant needs water, light and air to grow.',
    bins: {'plant needs': ['water', 'sunlight', 'air'], 'not needed': ['candy', 'teddy bear']},
    cp: {water: ['water', '💧'], sunlight: ['sun', '☀'], air: ['wind', '💨'], candy: ['candy', '🍬'], 'teddy bear': ['teddy', '🧸']}},
  {form: 'match', topic: 'senses', q: 'Match each sense to the body part: see, hear, smell and taste.', hint: 'Which part of your face do you use?',
    pairs: [['see', 'eyes'], ['hear', 'ears'], ['smell', 'nose'], ['taste', 'mouth']]},
  {form: 'match', topic: 'habitat', q: 'Match each animal to its home: bird, bee and spider.', hint: 'Where does it sleep and keep its babies?',
    pairs: [['bird', 'nest'], ['bee', 'hive'], ['spider', 'web']]},
  {form: 'order', topic: 'babies', q: 'Put them in order: how does a hen grow up?', hint: 'What comes first? A hen lays it.',
    order: ['egg', 'chick', 'hen']},
]);
DK2('sci_life', 2, 'classify', [
  {form: 'sort', q: 'Sort the animals: mammal, bird or reptile?', hint: 'Mammals have hair and feed their babies milk. Birds have feathers. Reptiles have dry scales.',
    bins: {mammal: ['whale', 'bat', 'dog'], bird: ['penguin', 'eagle'], reptile: ['snake']}},
  {form: 'sort', q: 'Sort the animals: mammal, reptile or amphibian?', hint: 'Amphibians start life in water and have smooth, wet skin. Reptiles have dry scales.',
    bins: {mammal: ['dolphin', 'bear'], reptile: ['lizard', 'turtle'], amphibian: ['frog']}},
  {form: 'sort', topic: 'foodchain', q: 'Sort them: producer or consumer?', hint: 'A producer makes its own food from sunlight. A consumer eats other living things.',
    bins: {producer: ['grass', 'oak tree'], consumer: ['rabbit', 'hawk', 'frog']}},
  {form: 'sort', topic: 'foodchain', q: 'What does it eat? Sort them: herbivore, carnivore or omnivore.', hint: 'Herbivores eat plants, carnivores eat meat, omnivores eat both.',
    bins: {herbivore: ['deer', 'cow'], carnivore: ['lion', 'shark'], omnivore: ['bear', 'raccoon']}},
  {form: 'sort', topic: 'plantfn', q: 'Sort them: part of a plant, or not?', hint: 'Think of a sunflower from the ground up.',
    bins: {'plant part': ['root', 'stem', 'leaf'], 'not a plant part': ['wing', 'fin']}},
  {form: 'match', topic: 'adapt', q: 'Match each animal to the body part that helps it live where it lives.', hint: 'Think of where each animal lives and what it needs to do there.',
    pairs: [['duck', 'webbed feet for swimming'], ['giraffe', 'long neck to reach leaves'], ['polar bear', 'thick fur to stay warm']]},
  {form: 'match', topic: 'plantfn', q: 'Match each plant part to its job.', hint: 'Leaves face the sun. Roots are in the soil.',
    pairs: [['roots', 'take in water'], ['leaves', 'make food from sunlight'], ['flower', 'makes seeds']]},
  {form: 'order', topic: 'lifecycle', q: 'Put the life cycle of a butterfly in order.', hint: 'It starts very small, on a leaf.',
    order: ['egg', 'caterpillar', 'chrysalis', 'butterfly']},
]);
DK2('sci_life', 3, 'cells', [
  {form: 'sort', q: 'Which cells have it? Sort the cell parts.', hint: 'Only plant cells need a stiff wall and a part that makes food from sunlight.',
    bins: {'plant cells only': ['cell wall', 'chloroplast'], 'plant and animal cells': ['nucleus', 'cell membrane']}},
  {form: 'sort', topic: 'body', q: 'Sort the organs: digestive system or circulatory system?', hint: 'One system breaks down food. The other moves blood around the body.',
    bins: {digestive: ['stomach', 'small intestine', 'esophagus'], circulatory: ['heart', 'blood vessels']}},
  {form: 'sort', topic: 'traits', q: 'Sort them: inherited trait or learned behavior?', hint: 'An inherited trait comes from your parents. A learned behavior is something you practice.',
    bins: {'inherited trait': ['eye color', 'freckles'], 'learned behavior': ['riding a bike', 'speaking Spanish', 'playing piano']}},
  {form: 'sort', topic: 'photo', q: 'Photosynthesis: what goes in, and what comes out?', hint: 'A plant takes in water, carbon dioxide and light, and gives off a gas we breathe.',
    bins: {'goes in': ['carbon dioxide', 'water', 'sunlight'], 'comes out': ['oxygen', 'sugar']}},
  {form: 'sort', topic: 'ecosystem', q: 'Sort the parts of an ecosystem: living or nonliving?', hint: 'Living parts grow and reproduce, even tiny ones you cannot see.',
    bins: {'living part': ['fungi', 'algae', 'bacteria'], 'nonliving part': ['sunlight', 'water', 'rocks']}},
  {form: 'match', q: 'Match each cell part to its job.', hint: 'Think of the cell as a factory with a boss, a fence and a kitchen.',
    pairs: [['nucleus', 'controls the cell'], ['cell membrane', 'lets things in and out'], ['chloroplast', 'makes food from sunlight']]},
  {form: 'match', topic: 'body', q: 'Match each organ to its job.', hint: 'Which one beats? Which one fills with air?',
    pairs: [['heart', 'pumps blood'], ['lungs', 'take in oxygen'], ['brain', 'controls the body']]},
  {form: 'order', q: 'Put them in order from smallest to largest.', hint: 'Cells make tissues. Tissues make organs.',
    order: ['cell', 'tissue', 'organ', 'organ system']},
]);

// ---- Sky & Earth ----
DK2('sci_earth', 1, 'weather', [
  {form: 'sort', q: 'Sort them: for a rainy day or a snowy day?', hint: 'Snow is cold and white. Rain is wet.',
    bins: {'rainy day': ['umbrella', 'rain cloud'], 'snowy day': ['scarf', 'sled', 'snowman']},
    cp: {umbrella: ['umbrella', '☔'], 'rain cloud': ['rain', '🌧'], scarf: ['scarf', '🧣'], sled: ['sled', '🛷'], snowman: ['snowman', '⛄']}},
  {form: 'sort', topic: 'daynight', q: 'Sort them: do we see it in the day or at night?', hint: 'Which one lights up the day?',
    bins: {day: ['sun', 'rainbow'], night: ['stars']},
    cp: {sun: ['sun', '☀'], rainbow: ['rainbow', '🌈'], stars: ['star', '⭐']}},
  {form: 'sort', topic: 'landwater', q: 'Sort them: land or water?', hint: 'Can you walk on it, or do you need a boat?',
    bins: {land: ['mountain', 'desert', 'hill'], water: ['ocean', 'river']}},
  {form: 'sort', topic: 'seasons', q: 'Sort them: summer or winter?', hint: 'Summer is hot. Winter is cold.',
    bins: {summer: ['swimming', 'beach'], winter: ['snowman', 'sled']},
    cp: {swimming: ['swim', '🏊'], beach: ['beach', '🏖'], snowman: ['snowman', '⛄'], sled: ['sled', '🛷']}},
  {form: 'sort', topic: 'sunmoon', q: 'Sort them: in the sky or on the ground?', hint: 'Look up. What do you see above you?',
    bins: {'in the sky': ['cloud', 'sun', 'moon'], 'on the ground': ['tree', 'house']},
    cp: {cloud: ['cloud', '☁'], sun: ['sun', '☀'], moon: ['moon', '🌙'], tree: ['tree', '🌳'], house: ['house', '🏠']}},
  {form: 'match', q: 'Match the weather to what you wear: rainy, snowy and sunny.', hint: 'What keeps you dry? What keeps you warm?',
    pairs: [['rainy', 'raincoat'], ['snowy', 'mittens'], ['sunny', 'sun hat']]},
  {form: 'match', topic: 'daynight', q: 'Match each one to when you see it: sun, stars and snow.', hint: 'The sun is in the day sky.',
    pairs: [['sun', 'day'], ['stars', 'night'], ['snow', 'winter']]},
  {form: 'order', topic: 'daynight', q: 'Put the day in order.', hint: 'What comes when you wake up?',
    order: ['morning', 'afternoon', 'night']},
]);
DK2('sci_earth', 2, 'planets', [
  {form: 'sort', q: 'Sort the planets: rocky planet or gas giant?', hint: 'The four planets nearest the Sun are rocky. Jupiter and Saturn are huge balls of gas.',
    bins: {'rocky planet': ['Mercury', 'Venus', 'Mars'], 'gas giant': ['Jupiter', 'Saturn']}},
  {form: 'sort', topic: 'resources', q: 'Sort the resources: renewable or not renewable?', hint: 'A renewable resource comes back on its own. The others cannot be made again once used up.',
    bins: {renewable: ['wind', 'sunlight', 'trees'], 'not renewable': ['coal', 'oil']}},
  {form: 'sort', topic: 'rocks', q: 'Sort the rocks: igneous or sedimentary?', hint: 'Igneous rock forms when hot melted rock cools. Sedimentary rock forms from layers pressed together.',
    bins: {igneous: ['granite', 'basalt', 'obsidian'], sedimentary: ['sandstone', 'limestone']}},
  {form: 'sort', topic: 'moonphase', q: 'Sort the facts: the Moon or the Sun?', hint: 'The Sun makes its own light. The Moon goes around Earth.',
    bins: {'the Moon': ['has craters', 'orbits Earth'], 'the Sun': ['is a star', 'gives off its own light']}},
  {form: 'sort', q: 'Sort the planets: inner planet or outer planet?', hint: 'The inner planets are the four closest to the Sun.',
    bins: {'inner planet': ['Earth', 'Mercury'], 'outer planet': ['Neptune', 'Saturn', 'Uranus']}},
  {form: 'match', topic: 'watercycle', q: 'Match each step of the water cycle to what happens.', hint: 'Evaporation goes up. Precipitation comes down.',
    pairs: [['evaporation', 'water turns into vapor'], ['condensation', 'vapor forms clouds'], ['precipitation', 'rain or snow falls']]},
  {form: 'match', topic: 'erosion', q: 'Match each one to the way it wears away land.', hint: 'Think of what each one carries or pushes.',
    pairs: [['wind', 'blows sand away'], ['river', 'carves a canyon'], ['glacier', 'scrapes rock as it moves']]},
  {form: 'order', topic: 'moonphase', q: 'Put the Moon phases in order, starting with the new moon.', hint: 'The lit part grows until the whole Moon shows, then shrinks.',
    order: ['new moon', 'first quarter', 'full moon', 'third quarter']},
]);
DK2('sci_earth', 3, 'rotrev', [
  {form: 'sort', q: 'Sort the facts: rotation or revolution?', hint: 'Rotation is Earth spinning. Revolution is Earth going around the Sun.',
    bins: {rotation: ['causes day and night', 'takes about 24 hours'], revolution: ['makes one year', 'takes about 365 days']}},
  {form: 'sort', topic: 'rockcycle', q: 'Sort the rocks: igneous or metamorphic?', hint: 'Igneous rock cools from magma. Metamorphic rock is changed by heat and pressure.',
    bins: {igneous: ['basalt', 'pumice', 'granite'], metamorphic: ['marble', 'slate']}},
  {form: 'sort', topic: 'atmosphere', q: 'Which layer of the atmosphere is it in?', hint: 'The lowest layer holds the air we breathe and the weather.',
    bins: {troposphere: ['clouds and weather', 'the air we breathe'], stratosphere: ['the ozone layer']}},
  {form: 'sort', topic: 'solarscale', q: 'Sort them: bigger or smaller than Earth?', hint: 'The gas giants and the Sun are huge. Mars is about half as wide as Earth.',
    bins: {'bigger than Earth': ['Jupiter', 'Saturn', 'the Sun'], 'smaller than Earth': ['Mars', 'the Moon', 'Mercury']}},
  {form: 'sort', topic: 'plates', q: 'What causes it? Sort them.', hint: 'Plates move a few centimeters each year. The Moon pulls on the oceans.',
    bins: {'moving plates': ['earthquakes', 'volcanoes', 'mountain ranges'], 'the Moon': ['ocean tides']}},
  {form: 'match', topic: 'plates', q: 'Match each layer of Earth to what it is.', hint: 'The crust is the part we live on.',
    pairs: [['crust', 'thin outer layer'], ['mantle', 'thick layer of hot rock'], ['core', 'center of Earth']]},
  {form: 'match', q: 'Match each word to what it means.', hint: 'Earth does two motions at once: it spins and it travels.',
    pairs: [['rotation', 'spinning on its axis'], ['revolution', 'one trip around the Sun'], ['axis', 'imaginary line through the poles']]},
  {form: 'order', topic: 'solarscale', q: 'Put the planets in order, starting nearest the Sun.', hint: 'Earth is the third planet.',
    order: ['Mercury', 'Venus', 'Earth', 'Mars']},
]);

// ---- Push, Pull & Stuff ----
DK2('sci_phys', 1, 'push', [
  {form: 'sort', q: 'Sort them: push or pull?', hint: 'A push moves a thing away from you. A pull brings it closer.',
    bins: {push: ['kick a ball', 'press a button'], pull: ['pull a wagon', 'tug a rope', 'open a drawer']}},
  {form: 'sort', topic: 'stuff', q: 'Sort them: floats or sinks?', hint: 'Light for its size floats. Heavy for its size sinks.',
    bins: {floats: ['leaf', 'boat', 'rubber duck'], sinks: ['rock', 'key']}},
  {form: 'sort', topic: 'solid', q: 'Sort them: solid or liquid?', hint: 'A solid keeps its shape. A liquid pours.',
    bins: {solid: ['block', 'spoon', 'crayon'], liquid: ['milk', 'juice']}},
  {form: 'sort', topic: 'soundlight', q: 'Sort them: loud or quiet?', hint: 'Which ones would make you cover your ears?',
    bins: {loud: ['drum', 'trumpet', 'fire truck'], quiet: ['butterfly', 'snail']},
    cp: {drum: ['drum', '🥁'], trumpet: ['trumpet', '🎺'], 'fire truck': ['fire-truck', '🚒'], butterfly: ['butterfly', '🦋'], snail: ['snail', '🐌']}},
  {form: 'sort', topic: 'soundlight', q: 'Sort them: gives light or no light?', hint: 'Does it shine in a dark room?',
    bins: {'gives light': ['sun', 'light bulb', 'fire'], 'no light': ['ball', 'book']},
    cp: {sun: ['sun', '☀'], 'light bulb': ['bulb', '💡'], fire: ['fire', '🔥'], ball: ['ball', '⚽'], book: ['book', '📖']}},
  {form: 'match', topic: 'soundlight', q: 'Match each one to its sound: drum, bell and dog.', hint: 'Say the sound out loud.',
    pairs: [['drum', 'bang'], ['bell', 'ring'], ['dog', 'woof']]},
  {form: 'match', topic: 'stuff', q: 'Match each one to how it feels: ice, fire and pillow.', hint: 'Would you want to touch it?',
    pairs: [['ice', 'cold'], ['fire', 'hot'], ['pillow', 'soft']]},
  {form: 'order', topic: 'solid', q: 'Heat it up! Put them in order.', hint: 'Ice melts first.',
    order: ['ice', 'water', 'steam']},
]);
DK2('sci_phys', 2, 'states', [
  {form: 'sort', q: 'Sort them: solid, liquid or gas?', hint: 'A solid keeps its shape, a liquid takes the shape of its cup, a gas spreads out.',
    bins: {solid: ['ice', 'rock'], liquid: ['water', 'milk'], gas: ['steam', 'air']}},
  {form: 'sort', q: 'Is it a solid, a liquid or a gas?', hint: 'Could you pour it? Could you hold it in your hand?',
    bins: {solid: ['wood', 'coin'], liquid: ['juice', 'cooking oil'], gas: ['oxygen']}},
  {form: 'sort', topic: 'circuits', q: 'Sort them: conductor or insulator?', hint: 'Metals let electricity flow. Rubber, plastic and wood block it.',
    bins: {conductor: ['copper wire', 'iron nail'], insulator: ['rubber', 'plastic', 'wood']}},
  {form: 'sort', topic: 'energy', q: 'Sort them: makes light or makes sound?', hint: 'Do you see it or hear it?',
    bins: {'makes light': ['flashlight', 'lamp'], 'makes sound': ['drum', 'bell', 'whistle']}},
  {form: 'sort', topic: 'forces', q: 'Sort them: sticks to a magnet, or not?', hint: 'Magnets pull on things made of iron or steel.',
    bins: {'sticks to a magnet': ['paper clip', 'iron nail'], 'does not stick': ['penny', 'plastic spoon', 'eraser']}},
  {form: 'match', topic: 'machines', q: 'Match each simple machine to an example.', hint: 'Think of how each one moves.',
    pairs: [['lever', 'seesaw'], ['pulley', 'flagpole rope'], ['wheel and axle', 'wagon'], ['inclined plane', 'ramp']]},
  {form: 'match', topic: 'energy', q: 'Match each one to what it does with energy.', hint: 'Follow the energy: where does it come from, and where does it go?',
    pairs: [['battery', 'stores energy'], ['solar panel', 'turns sunlight into electricity'], ['light bulb', 'turns electricity into light']]},
  {form: 'order', q: 'Heat some ice. Put the states in order.', hint: 'Ice melts, then the water boils.',
    order: ['solid', 'liquid', 'gas']},
]);
DK2('sci_phys', 3, 'change', [
  {form: 'sort', q: 'Sort them: physical change or chemical change?', hint: 'A chemical change makes a new substance. A physical change only changes shape or state.',
    bins: {'physical change': ['ice melting', 'paper torn', 'glass breaking'], 'chemical change': ['wood burning', 'iron rusting']}},
  {form: 'sort', q: 'Physical change or chemical change?', hint: 'Is it still the same stuff? Then it is a physical change.',
    bins: {'physical change': ['water boiling', 'chopping wood'], 'chemical change': ['baking a cake', 'an egg cooking', 'milk going sour']}},
  {form: 'sort', topic: 'mixtures', q: 'Sort them: solution or other mixture?', hint: 'In a solution one thing dissolves and you cannot see it anymore.',
    bins: {solution: ['salt water', 'sugar in tea'], 'other mixture': ['trail mix', 'salad', 'sand and water']}},
  {form: 'sort', topic: 'transfer', q: 'How does the heat move? Sort them.', hint: 'Conduction needs touching. Radiation travels through space or air, like sunlight.',
    bins: {conduction: ['a spoon heats up in hot soup', 'a hand warms on a hot mug'], radiation: ['sunlight warms your face', 'heat from a campfire']}},
  {form: 'sort', topic: 'waves', q: 'Sort the facts: sound wave or light wave?', hint: 'Sound needs something to travel through. Light can cross empty space.',
    bins: {'sound wave': ['needs air or water to travel', 'makes an echo'], 'light wave': ['can travel through space', 'makes a rainbow']}},
  {form: 'match', topic: 'mixtures', q: 'Match each word to what it means.', hint: 'In salt water, the salt is the solute.',
    pairs: [['solute', 'what dissolves'], ['solvent', 'what does the dissolving'], ['solution', 'the mixed result']]},
  {form: 'match', topic: 'gravity', q: 'Match each force to what it does.', hint: 'Rub your hands together: that is friction.',
    pairs: [['gravity', 'pulls things toward Earth'], ['friction', 'slows things that rub'], ['magnetism', 'pulls on iron']]},
  {form: 'order', q: 'Put them in order: particles closest together first.', hint: 'In a solid the particles are packed tight.',
    order: ['solid', 'liquid', 'gas']},
]);

// ---- Maps & World ----
DK2('geo_world', 1, 'landforms', [
  {form: 'sort', q: 'Sort them: land or water?', hint: 'Can you walk on it?',
    bins: {land: ['mountain', 'hill', 'desert'], water: ['ocean', 'lake', 'river']}},
  {form: 'sort', topic: 'continents', q: 'Sort them: continent or ocean?', hint: 'Continents are big pieces of land. Oceans are big bodies of salt water.',
    bins: {continent: ['Africa', 'Asia', 'Europe'], ocean: ['Pacific', 'Atlantic']}},
  {form: 'sort', topic: 'oceans', q: 'Is it a continent or an ocean?', hint: 'There are seven continents and five oceans.',
    bins: {continent: ['North America', 'Australia'], ocean: ['Arctic', 'Indian']}},
  {form: 'sort', topic: 'continents', q: 'Sort the places: hot place or cold place?', hint: 'The North and South Poles are icy all year.',
    bins: {'hot place': ['the Sahara', 'rain forest'], 'cold place': ['North Pole', 'Antarctica']}},
  {form: 'sort', q: 'Is it land or water?', hint: 'Water you can swim in. Land you can stand on.',
    bins: {land: ['island', 'beach', 'valley'], water: ['sea', 'pond']}},
  {form: 'match', topic: 'mapwords', q: 'Match each letter on a compass to its direction.', hint: 'Each letter is the start of a word.',
    pairs: [['N', 'north'], ['S', 'south'], ['E', 'east'], ['W', 'west']]},
  {form: 'match', q: 'Match each place to what it is: ocean, lake and mountain.', hint: 'Which one is very tall? Which one is salty and huge?',
    pairs: [['ocean', 'huge salty water'], ['lake', 'water with land all around'], ['mountain', 'very tall land']]},
  {form: 'order', topic: 'mapwords', q: 'Put them in order from smallest to biggest.', hint: 'Your room is inside your house.',
    order: ['my room', 'my house', 'my town', 'my country']},
]);
DK2('geo_world', 2, 'hemi', [
  {form: 'sort', q: 'Sort the countries: Northern or Southern Hemisphere?', hint: 'The equator splits Earth into north and south.',
    bins: {'Northern Hemisphere': ['Canada', 'Russia', 'Mexico'], 'Southern Hemisphere': ['Australia', 'Argentina']}},
  {form: 'sort', topic: 'climate', q: 'Sort the places: hot climate or cold climate?', hint: 'Places near the equator are hot. Places near the poles are cold.',
    bins: {hot: ['the Sahara', 'rain forest', 'savanna'], cold: ['tundra', 'polar region']}},
  {form: 'sort', topic: 'features', q: 'Sort them: landform or body of water?', hint: 'A landform is a shape of the land. A body of water holds water.',
    bins: {landform: ['plateau', 'canyon', 'peninsula'], 'body of water': ['gulf', 'strait']}},
  {form: 'sort', topic: 'key', q: 'Sort the map symbols: natural or made by people?', hint: 'People built some of these. Nature made the others.',
    bins: {natural: ['river', 'mountain'], 'made by people': ['road', 'bridge', 'city']}},
  {form: 'sort', q: 'Sort the countries: Eastern or Western Hemisphere?', hint: 'The Americas are in the Western Hemisphere.',
    bins: {'Eastern Hemisphere': ['China', 'India'], 'Western Hemisphere': ['Brazil', 'Peru', 'Canada']}},
  {form: 'match', topic: 'grid', q: 'Match each map word to what it means.', hint: 'The equator goes around the middle like a belt.',
    pairs: [['equator', 'line around the middle of Earth'], ['prime meridian', 'line that splits east and west'], ['map key', 'tells what the symbols mean']]},
  {form: 'match', topic: 'features', q: 'Match each landform to what it is.', hint: 'Count the sides with water.',
    pairs: [['peninsula', 'land with water on three sides'], ['island', 'land with water all around'], ['delta', 'land at the mouth of a river']]},
  {form: 'order', q: 'Put them in order from biggest to smallest.', hint: 'A country holds many states.',
    order: ['continent', 'country', 'state', 'city']},
]);

// ---- United States ----
DK2('geo_us', 1, 'regions', [
  {form: 'sort', q: 'Sort the states by region: West, Northeast or Southeast.', hint: 'California is on the Pacific coast. Maine is in the far northeast corner.',
    bins: {West: ['California', 'Nevada'], Northeast: ['Maine', 'New York'], Southeast: ['Florida', 'Georgia']}},
  {form: 'sort', topic: 'borders', q: 'Sort the states: borders Canada or borders Mexico?', hint: 'Canada is north of the United States. Mexico is south.',
    bins: {'borders Canada': ['Montana', 'Michigan', 'Maine'], 'borders Mexico': ['Texas', 'Arizona']}},
  {form: 'sort', topic: 'borders', q: 'Sort the states: on the Pacific or on the Atlantic?', hint: 'The Pacific is on the west coast. The Atlantic is on the east coast.',
    bins: {'on the Pacific': ['California', 'Washington'], 'on the Atlantic': ['Florida', 'Maine', 'New Jersey']}},
  {form: 'sort', q: 'Sort the states: Midwest or Southwest?', hint: 'The Southwest is hot and dry, next to Mexico.',
    bins: {Midwest: ['Ohio', 'Iowa', 'Kansas'], Southwest: ['Arizona', 'New Mexico']}},
  {form: 'sort', topic: 'capitals', q: 'Sort the cities: a state capital, or not?', hint: 'The biggest city is not always the capital.',
    bins: {'state capital': ['Austin', 'Boston', 'Denver'], 'not a capital': ['Chicago', 'Dallas']}},
  {form: 'match', topic: 'capitals', q: 'Match each state to its capital.', hint: 'Sacramento is in California.',
    pairs: [['Texas', 'Austin'], ['Florida', 'Tallahassee'], ['New York', 'Albany'], ['California', 'Sacramento']]},
  {form: 'match', topic: 'capitals', q: 'Match each state to its capital city.', hint: 'Atlanta is in the Southeast.',
    pairs: [['Ohio', 'Columbus'], ['Georgia', 'Atlanta'], ['Colorado', 'Denver']]},
  {form: 'order', q: 'Put the states in order from west to east.', hint: 'California is on the Pacific coast.',
    order: ['California', 'Colorado', 'Kansas', 'Ohio']},
]);
DK2('geo_us', 2, 'landmarks', [
  {form: 'sort', q: 'Sort the states: east or west of the Mississippi River?', hint: 'The Mississippi runs from Minnesota down to Louisiana.',
    bins: {'east of the Mississippi': ['Ohio', 'Georgia', 'Virginia'], 'west of the Mississippi': ['Utah', 'Oregon']}},
  {form: 'sort', topic: 'mountains', q: 'Sort them: mountains or rivers?', hint: 'A range is a line of mountains.',
    bins: {mountains: ['Rockies', 'Appalachians', 'Sierra Nevada'], rivers: ['Mississippi', 'Rio Grande']}},
  {form: 'sort', q: 'Sort the landmarks: in the West or in the East?', hint: 'The Grand Canyon is in Arizona.',
    bins: {'in the West': ['Golden Gate Bridge', 'Grand Canyon'], 'in the East': ['Statue of Liberty', 'Liberty Bell', 'White House']}},
  {form: 'sort', topic: 'timezones', q: 'Sort the states by time zone.', hint: 'The east coast is in Eastern Time. The west coast is in Pacific Time.',
    bins: {'Eastern Time': ['New York', 'Georgia'], 'Pacific Time': ['California', 'Washington']}},
  {form: 'sort', topic: 'rivers', q: 'Sort the lakes: a Great Lake, or not?', hint: 'The five Great Lakes are Superior, Michigan, Huron, Erie and Ontario.',
    bins: {'Great Lake': ['Lake Erie', 'Lake Superior', 'Lake Huron'], 'not a Great Lake': ['Lake Tahoe', 'Great Salt Lake']}},
  {form: 'match', q: 'Match each landmark to its state.', hint: 'Mount Rushmore is in the Black Hills.',
    pairs: [['Grand Canyon', 'Arizona'], ['Statue of Liberty', 'New York'], ['Mount Rushmore', 'South Dakota']]},
  {form: 'match', topic: 'rivers', q: 'Match each river to a fact about it.', hint: 'The Rio Grande runs along Texas.',
    pairs: [['Missouri River', 'longest river in the U.S.'], ['Rio Grande', 'part of the border with Mexico'], ['Columbia River', 'flows into the Pacific']]},
  {form: 'order', topic: 'timezones', q: 'Put the time zones in order from west to east.', hint: 'Pacific Time is on the west coast.',
    order: ['Pacific', 'Mountain', 'Central', 'Eastern']},
]);

// ---- Community & Citizens ----
DK2('civ', 1, 'needswants', [
  {form: 'sort', q: 'Sort them: needs or wants?', hint: 'A need is something you must have to live.',
    bins: {needs: ['food', 'water', 'a home'], wants: ['toys', 'candy']}},
  {form: 'sort', q: 'Is it a need or a want?', hint: 'Could you live without it?',
    bins: {needs: ['clothes', 'sleep'], wants: ['video games', 'a pony', 'ice cream']}},
  {form: 'sort', topic: 'helpers', q: 'Sort the helpers: keeps us safe, or keeps us healthy?', hint: 'Some helpers come in an emergency. Some help when you are sick.',
    bins: {'keeps us safe': ['firefighter', 'police officer'], 'keeps us healthy': ['doctor', 'nurse', 'dentist']}},
  {form: 'sort', topic: 'rules', q: 'Sort them: safe or not safe?', hint: 'A safe choice keeps you from getting hurt.',
    bins: {safe: ['wear a helmet', 'look both ways'], 'not safe': ['run into the street', 'touch a hot stove']}},
  {form: 'sort', topic: 'community', q: 'Sort the places: a place to learn, or a place to get well?', hint: 'Where do you go when you are sick?',
    bins: {'to learn': ['school', 'library'], 'to get well': ['hospital', 'clinic']}},
  {form: 'match', topic: 'helpers', q: 'Match each helper to the job: firefighter, mail carrier and farmer.', hint: 'Think of what each helper does all day.',
    pairs: [['firefighter', 'puts out fires'], ['mail carrier', 'brings letters'], ['farmer', 'grows food']]},
  {form: 'match', topic: 'community', q: 'Match each place to what you do there: library, park and store.', hint: 'Where are the books?',
    pairs: [['library', 'borrow books'], ['park', 'play outside'], ['store', 'buy food']]},
  {form: 'order', topic: 'rules', q: 'Crossing the street: put the steps in order.', hint: 'First you stop.',
    order: ['stop at the curb', 'look left and right', 'cross when it is safe']},
]);
DK2('civ', 2, 'economy', [
  {form: 'sort', topic: 'branches', q: 'Sort them: legislative branch or judicial branch?', hint: 'The legislative branch makes laws. The judicial branch decides what laws mean.',
    bins: {legislative: ['Congress', 'the Senate'], judicial: ['the Supreme Court', 'federal judges']}},
  {form: 'sort', topic: 'branches', q: 'Sort them: executive branch or legislative branch?', hint: 'The executive branch carries out the laws and is led by the President.',
    bins: {executive: ['the President', 'the Vice President'], legislative: ['the House of Representatives']}},
  {form: 'sort', q: 'Sort them: goods or services?', hint: 'Goods are things you can hold. Services are jobs people do for you.',
    bins: {goods: ['a bike', 'a loaf of bread', 'shoes'], services: ['a haircut', 'a car wash']}},
  {form: 'sort', topic: 'rights', q: 'Sort them: a right or a duty?', hint: 'A right is a freedom you have. A duty is something citizens are expected to do.',
    bins: {'a right': ['freedom of speech', 'a fair trial', 'freedom of religion'], 'a duty': ['paying taxes', 'obeying laws']}},
  {form: 'sort', topic: 'supply', q: 'What happens to the price? Sort them.', hint: 'When many people want something and there is little of it, the price rises.',
    bins: {'price goes up': ['high demand and low supply', 'a sudden shortage'], 'price goes down': ['low demand and high supply', 'too many left over']}},
  {form: 'match', topic: 'branches', q: 'Match each branch to its job.', hint: 'Legislative sounds like legislate: to make laws.',
    pairs: [['legislative', 'makes laws'], ['executive', 'carries out laws'], ['judicial', 'decides what laws mean']]},
  {form: 'match', q: 'Match each word to what it means.', hint: 'You are a consumer when you buy a snack.',
    pairs: [['producer', 'makes goods or services'], ['consumer', 'buys and uses them'], ['scarcity', 'not enough for everyone']]},
  {form: 'order', topic: 'constitution', q: 'How does a bill become a law? Put the steps in order.', hint: 'Someone has to write it first.',
    order: ['a bill is written', 'Congress votes on it', 'the President signs it', 'it becomes a law']},
]);
/* ---------- KINDS2-E: more Discover items for the new kinds (sort, mark) and why on existing choice items ---------- */
/* Second content pass after d-disc3-kinds.js. Per stop and level: 2 or 3 sort items and 1 or 2 mark items (tap the word or words in a
   sentence), pushed at the END of each bank (a saved review item keeps its bank index; K2.off and the K2OLD tests never draw or see
   them). Level 1 of sci_life, sci_earth, sci_phys, geo_world and civ is Kindergarten to 2nd grade: aloud items, and a picture on each
   sort chip when DISC_PIC (d-disc.js) has one for every item (no new pictures). Topics are the ones the Discover tests know.
   Format of each form: the header of 37-bank.js. KD4WHY gives some existing choice items [text, why] wrong answers (spec 5): a short
   sentence on the likely misconception, shown after a first miss. bankBuild turns the pair back into the plain text, so the draws of an
   item (shuffle, hash, label) do not change; K2.off does not read the why at all. */
const KD4CP = ws => { // a picture for every sort item, from the pictures the K-2 items already use; none when one is missing
  const o = {};
  for (const w of ws) { const k = [w, 'a ' + w, 'an ' + w, 'the ' + w].find(x => DISC_PIC[x]); if (!k) return null; o[w] = DISC_PIC[k]; }
  return o;
};
const KD4 = (id, lv, list, kg) => BANK[id].push(...list.map(it => {
  const x = Object.assign({lv}, kg ? {aloud: true} : {}, it);
  if (kg && x.form == 'sort') { const cp = KD4CP(Object.values(x.bins).flat()); if (cp) x.cp = cp; }
  return x;
}));
const kd4s = (topic, q, hint, bins) => ({form: 'sort', topic, q, hint, bins});
const kd4m = (topic, q, hint, sent, a) => ({form: 'mark', topic, q, hint, sent, a});

// ---- Living Things ----
KD4('sci_life', 1, [
  kd4s('habitat', 'Sort the animals: fly or swim?', 'Does it have wings, or fins?', {fly: ['bird', 'owl', 'butterfly'], swim: ['fish', 'whale']}),
  kd4s('plants', 'Sort them: plant or animal?', 'A plant stays in one place and grows from a seed.', {plant: ['tree', 'daisy', 'sunflower'], animal: ['frog', 'hen']}),
  kd4m('covers', 'Tap the word that tells what covers a bird.', 'Think about a bird you have touched or seen.', 'A bird has soft feathers.', 'feathers'),
], true);
KD4('sci_life', 2, [
  kd4s('classify', 'Count the legs: six legs or eight legs?', 'An insect and a spider have different numbers of legs.', {'six legs': ['ant', 'bee', 'ladybug'], 'eight legs': ['spider', 'scorpion']}),
  kd4s('classify', 'Sort the animals: warm-blooded or cold-blooded?', 'Warm-blooded animals keep their own body heat. Cold-blooded ones warm up in the sun.', {'warm-blooded': ['dog', 'eagle', 'whale'], 'cold-blooded': ['frog', 'snake', 'lizard']}),
  kd4m('foodchain', 'Tap the producer.', 'A producer makes its own food from sunlight.', 'The grass is eaten by the rabbit.', 'grass'),
]);
KD4('sci_life', 3, [
  kd4s('body', 'Sort the parts: skeletal system or nervous system?', 'One system holds the body up. The other sends messages.', {skeletal: ['skull', 'ribs', 'femur'], nervous: ['brain', 'nerves']}),
  kd4s('ecosystem', 'Sort them: producer or decomposer?', 'One makes food from light. The other breaks down what is left.', {producer: ['oak tree', 'grass', 'algae'], decomposer: ['mushroom', 'bacteria']}),
  kd4m('photo', 'Tap the gas that plants give off.', 'Plants take in carbon dioxide and give off a different gas.', 'Plants give off oxygen in the light.', 'oxygen'),
]);

// ---- Sky & Earth ----
KD4('sci_earth', 1, [
  kd4s('weather', 'Sort the weather: wet or not wet?', 'Does anything fall from the sky?', {wet: ['rain', 'snow'], 'not wet': ['sun', 'wind']}),
  kd4s('seasons', 'Sort the clothes: hot day or cold day?', 'What would you wear to stay cool, or to stay warm?', {'hot day': ['shorts', 'sandals'], 'cold day': ['coat', 'mittens', 'scarf']}),
  kd4m('seasons', 'Tap the word that names a season.', 'There are four seasons in a year.', 'We swim at the lake in summer.', 'summer'),
], true);
KD4('sci_earth', 2, [
  kd4s('watercycle', 'Sort the forms of water: ice, liquid or gas?', 'Ice is hard. A liquid pours. A gas is in the air.', {ice: ['snow', 'hail'], liquid: ['rain', 'puddle'], gas: ['water vapor']}),
  kd4s('erosion', 'Sort the changes to land: slow or fast?', 'Some changes take a very long time. Others happen in a moment.', {slow: ['a river digs a canyon', 'wind wears rock smooth'], fast: ['a volcano erupts', 'a landslide', 'an earthquake']}),
  kd4m('moonphase', 'Tap the word for the Moon\'s changing shapes.', 'The Moon looks different from night to night.', 'The Moon goes through phases each month.', 'phases'),
]);
KD4('sci_earth', 3, [
  kd4s('atmosphere', 'Sort them: weather or climate?', 'Weather is what the air is doing now. Climate is the usual pattern.', {weather: ['rainy today', 'windy this morning'], climate: ['dry all year', 'cold winters every year', 'hot summers each year']}),
  kd4s('solarscale', 'Sort them: star, planet or moon?', 'A star makes its own light. A moon goes around a planet.', {star: ['Sun'], planet: ['Earth', 'Mars'], moon: ['Moon', 'Titan']}),
  kd4m('rockcycle', 'Tap the word for melted rock above the ground.', 'Magma is underground. What is it called when it comes out?', 'Hot lava flows from the volcano.', 'lava'),
]);

// ---- Push, Pull & Stuff ----
KD4('sci_phys', 1, [
  kd4s('stuff', 'Sort them: hard or soft?', 'Press on it. Does it give?', {hard: ['rock', 'brick', 'spoon'], soft: ['sponge', 'blanket']}),
  kd4s('stuff', 'Sort them: hot or cold?', 'Would it burn you, or make you shiver?', {hot: ['fire', 'soup'], cold: ['ice', 'snow']}),
  kd4m('soundlight', 'Tap the word that tells how a drum sounds when you hit it hard.', 'A soft tap and a hard hit sound different.', 'A hard hit makes a loud sound.', 'loud'),
], true);
KD4('sci_phys', 2, [
  kd4s('states', 'Sort the changes: heat added or heat taken away?', 'Ice melts when it gets warm. What about the others?', {'heat added': ['ice melting', 'water boiling', 'a puddle drying'], 'heat taken away': ['juice freezing', 'dew forming']}),
  kd4s('machines', 'Sort the simple machines: lever or ramp?', 'A lever turns on a point. A ramp is a slope.', {lever: ['seesaw', 'crowbar'], ramp: ['slide', 'wheelchair ramp', 'loading ramp']}),
  kd4m('circuits', 'Tap the word for a material that blocks electricity.', 'It is the opposite of a conductor.', 'An insulator blocks electricity.', 'insulator'),
]);
KD4('sci_phys', 3, [
  kd4s('gravity', 'Sort the forces: touching or at a distance?', 'Some forces need to touch. Others reach across the air.', {touching: ['pushing a door', 'friction', 'kicking a ball'], 'at a distance': ['gravity', 'a magnet pulling a nail']}),
  kd4s('mixtures', 'Sort them: element or compound?', 'An element has one kind of atom. A compound joins two or more kinds.', {element: ['gold', 'oxygen'], compound: ['water', 'salt', 'carbon dioxide']}),
  kd4m('transfer', 'Tap the way heat moves through a solid.', 'Heat can travel along a metal spoon in hot soup.', 'Heat moves through a metal spoon by conduction.', 'conduction'),
]);

// ---- Maps & World ----
KD4('geo_world', 1, [
  kd4s('landforms', 'Sort them: made by nature or made by people?', 'Was it here before people built things?', {nature: ['mountain', 'river', 'beach'], 'by people': ['road', 'bridge']}),
  kd4s('continents', 'Where do they live: Africa or the Arctic?', 'One place is hot and one is covered in ice.', {Africa: ['giraffe', 'lion', 'zebra'], 'the Arctic': ['polar bear', 'walrus']}),
  kd4m('oceans', 'Tap the word that names the biggest ocean.', 'It is the ocean on the west side of the United States.', 'The Pacific is the biggest ocean.', 'Pacific'),
], true);
KD4('geo_world', 2, [
  kd4s('hemi', 'Sort the lines: latitude or longitude?', 'Latitude lines go around like rings. Longitude lines go from pole to pole.', {latitude: ['equator', 'Arctic Circle'], longitude: ['Prime Meridian']}),
  kd4s('key', 'Sort the map tools: direction or distance?', 'One tells which way. One tells how far.', {direction: ['compass rose', 'north arrow'], distance: ['map scale', 'scale bar']}),
  kd4s('climate', 'Sort the places: tropical or polar?', 'Is it hot all year, or icy all year?', {tropical: ['Amazon rain forest', 'Hawaii', 'Indonesia'], polar: ['Antarctica', 'Greenland']}),
  kd4m('key', 'Tap the word for the tool that shows directions.', 'It has an arrow that points north.', 'A compass shows north, south, east and west.', 'compass'),
]);

// ---- United States ----
KD4('geo_us', 1, [
  kd4s('states', 'Sort the places: a state or a city?', 'A state is big and has many cities inside it.', {state: ['Texas', 'Ohio', 'Maine'], city: ['Denver', 'Boston']}),
  kd4s('borders', 'Sort the states: on a coast or inland?', 'Does the state touch an ocean?', {coast: ['Florida', 'Oregon', 'Maine'], inland: ['Kansas', 'Utah', 'Iowa']}),
  kd4m('capitals', 'Tap the city that is our nation\'s capital.', 'The President works there.', 'Our nation\'s capital is Washington.', 'Washington'),
  kd4m('states', 'Tap the two state names.', 'Look for the words that name states.', 'Ohio and Texas are states.', ['Ohio', 'Texas']),
]);
KD4('geo_us', 2, [
  kd4s('landmarks', 'Sort the places: national park or city?', 'A national park keeps wild land safe.', {'national park': ['Yellowstone', 'Grand Canyon', 'Yosemite'], city: ['Chicago', 'Seattle']}),
  kd4s('timezones', 'Sort the cities: Eastern or Central Time?', 'Central Time is one hour behind Eastern Time.', {Eastern: ['Atlanta', 'Boston', 'Miami'], Central: ['Dallas', 'Chicago']}),
  kd4m('mountains', 'Tap the word that names the old mountains in the East.', 'These mountains have low, round peaks.', 'The Appalachian Mountains are in the East.', 'Appalachian'),
  kd4m('landmarks', 'Tap the word that names the biggest Great Lake.', 'It is the biggest freshwater lake in North America.', 'Lake Superior is the biggest Great Lake.', 'Superior'),
]);

// ---- Community & Citizens ----
KD4('civ', 1, [
  kd4s('symbols', 'Sort them: a US symbol or a toy?', 'A symbol stands for our country.', {'US symbol': ['flag', 'bald eagle', 'Statue of Liberty'], toy: ['doll', 'kite']}),
  kd4s('rules', 'Sort them: kind or unkind?', 'Would it make a friend feel good?', {kind: ['share a toy', 'say thank you', 'help a friend'], unkind: ['push in line', 'take a toy']}),
  kd4m('needswants', 'Tap the one thing we need to live.', 'A need is something we cannot live without.', 'We need water more than candy.', 'water'),
], true);
KD4('civ', 2, [
  kd4s('branches', 'Sort the jobs: President or Congress?', 'One signs and carries out laws. The other writes them.', {President: ['signs a bill', 'leads the military', 'names Cabinet members'], Congress: ['writes bills', 'votes on bills']}),
  kd4s('constitution', 'Sort the jobs: federal or state government?', 'Federal means the whole country. State means one state.', {federal: ['coins money', 'runs the Army', 'declares war'], state: ['gives driver\'s licenses', 'runs state parks']}),
  kd4m('branches', 'Tap the leader of a state.', 'The President leads the country. Who leads a state?', 'A governor leads a state.', 'governor'),
  kd4m('constitution', 'Tap the word for a proposed law.', 'It is not a law yet.', 'A bill is a plan for a new law.', 'bill'),
]);

// ---- why: [text, why] on existing choice items (found by their q and a; an item that is not found is skipped) ----
const KD4WHY = {
  sci_life: [
    ['A bat can fly, but it is a ___ because it has fur and feeds its babies milk.', 'mammal', {bird: 'Flying does not make a bird. Birds have feathers.'}],
    ['A spider is not an insect because it has ___ legs.', 'eight', {six: 'Insects have six legs. A spider has more.'}],
    ['Which animal is a mammal?', 'a whale', {'a shark': 'A shark is a fish. It breathes with gills, not lungs.'}],
    ['In photosynthesis, plants use sunlight, water and ___.', 'carbon dioxide', {oxygen: 'Plants give this gas off. They take in a different one.'}],
  ],
  sci_earth: [
    ['Water changing from a liquid into a gas is called ___.', 'evaporation', {condensation: 'Condensation is gas to liquid. This one is liquid to gas.'}],
    ['Why does the Moon seem to change shape over a month?', 'more or less of its sunlit side faces Earth', {"Earth's shadow covers part of it": "Earth's shadow makes an eclipse. Phases come from the lit side."}],
    ['Which one is closest to Earth?', 'the Moon', {'the Sun': 'It looks big, but it is far away. Something else is closer.'}],
  ],
  sci_phys: [
    ['Which one is NOT matter?', 'light', {air: 'Air is a gas. It has mass and takes up space.'}],
    ['Which would a magnet NOT pick up?', 'a plastic button', {'a nail': 'A nail is iron or steel, so a magnet picks it up.'}],
    ['How does a simple machine, like a ramp or a lever, help us?', 'we can push or pull less hard', {'the load weighs less': 'The load weighs the same. The push gets smaller.'}],
    ['Oil floats on water because it is ___.', 'less dense', {heavier: 'Oil is lighter for its size, so it floats.'}],
    ['Air is a mixture of ___.', 'gases', {'only oxygen': 'Air is mostly nitrogen. Oxygen is only a part.'}],
  ],
  geo_world: [
    ['Land with water on three sides is a ___.', 'peninsula', {island: 'An island has water on every side.'}],
    ['Lines of latitude run ___ around Earth.', 'east and west', {'north and south': 'Latitude lines are rings around the globe.'}],
    ['On a scale where 1 inch equals 10 miles, 3 inches on the map is ___ miles.', '30', {'13': 'Do not add. Multiply 3 inches by 10 miles.'}],
  ],
  geo_us: [
    ['What is the capital of California?', 'Sacramento', {'Los Angeles': 'Los Angeles is the biggest city, but it is not the capital.'}],
    ['What is the capital of Alaska?', 'Juneau', {Anchorage: 'Anchorage is the biggest city, but it is not the capital.'}],
    ['The capital of the United States is ___.', 'Washington, D.C.', {'New York City': 'New York City is big, but it is not our capital.'}],
    ['When it is 3 p.m. in Eastern Time, it is ___ in Pacific Time.', 'noon', {'6 p.m.': 'Going west, clocks go back. Pacific is earlier.'}],
  ],
  civ: [
    ['Which is a need?', 'food', {'fancy sneakers': 'Sneakers are nice, but we can live without fancy ones.'}],
    ['A President can say no to a bill by using a ___.', 'veto', {vote: 'A vote makes a choice. This word says no to a bill.'}],
    ['Congress makes the laws. It is part of the ___ branch.', 'legislative', {executive: 'The executive branch carries out laws. Congress makes them.'}],
  ],
};
let KD4N = 0; // how many existing items got a why (the test counts them)
for (const id in KD4WHY) for (const [q, a, w] of KD4WHY[id]) {
  const it = BANK[id].find(x => (x.form || 'choice') == 'choice' && x.q === q && x.a === a && Array.isArray(x.d) && Object.keys(w).every(k => x.d.includes(k)));
  if (!it) continue;
  it.d = it.d.map(x => w[x] ? [x, w[x]] : x);
  KD4N++;
}

// ---- how often each new form is drawn in Discover (BANKMIX, 49b-kinds2.js): about 45% of a stop's questions, choice the rest ----
for (const id of ['sci_life', 'sci_earth', 'sci_phys', 'geo_world', 'geo_us', 'civ']) {
  BANKMIX[id] = {};
  for (let lv = 1; lv <= (id.startsWith('sci_') ? 3 : 2); lv++) BANKMIX[id][lv] = {sort: .2, mark: .1, order: .06, match: .1};
}
/* ---------- EN-PRAISE: recorded English encouragement (BUILT by tools/en-audio.js: never edit by hand; run node tools/en-audio.js) ----------
   Every fixed praise / try-again / well-done line say() speaks -> [kind, [file per voice]]: the file is audio/en/<file>.ogg (xAI text to
   speech, English, speed 1, Opus 16 kbps mono). voices: [id, f|m] in the order of the files. kind: the grown-up clip kind that
   replaces the line (cheer, oops, done) or "". Keys are esKey(text). 75 lines x 6 voices. */
const EN_AUDIO={dir:"audio/en/",ext:".ogg",voices:[["eve","f"],["iris","f"],["luna","f"],["castor","m"],["lumen","m"],["sirius","m"]],lines:{
"10 in a row!":["cheer",["8f63f58b7d86","ee97b30f292b","7c16449db125","28ee229eabc7","fb8809cfd958","bb7592e58bef"]],
"3 in a row!":["cheer",["581898b89969","079fc0b02d1e","cd31eb825ef6","62652d9026a4","75c96b008d37","be940437db8a"]],
"5 in a row!":["cheer",["3add8142c277","372f4654b69f","d59b64fa90a5","24ad6180dd1c","3d52acbda2a1","8f91a7166208"]],
"8 in a row!":["cheer",["3388ee03f1fc","6efbaa18b6c6","14fb23bbcc41","f94aec69f16a","eacc6dceb39b","dc729aa4d665"]],
"All done!":["",["0dfb94278e1b","8c3d38302681","46a61f2949d8","1c677ccb0fce","e86eb666d087","9336a889585f"]],
"Almost!":["oops",["ea1f0c1f1155","196f7e36bfd5","32ffcbca665d","a554047b8c81","03e185950342","d1fd956c4de4"]],
"Amazing!":["cheer",["9e9b21853562","3b94230a695b","bbb0f123e209","bc1ece4ec890","079777abe27f","7753dd327d3e"]],
"Awesome!":["cheer",["7bf7d2a54dee","b7b903ca195d","c4e476410f9e","9a4a30ac1196","746f0a29e38a","819521b8a21a"]],
"Backflip!":["",["d818a3f5c7d4","97c5929cef52","0a0dd08e20a8","ccb63869b602","7c283597cefc","41ce5791c1f0"]],
"Beautiful!":["",["073ae611e026","a1362a376e83","4818009bc62b","845d7880c085","6a7d56caf3d5","7919e3137efe"]],
"Boom!":["cheer",["43157a7376fb","af65685ff198","2de8db308d5d","b4ad109dfdb5","5b07cf0e4bae","564d3f6f12d7"]],
"Brilliant!":["cheer",["2735c02d9dc1","05e5bc5b6408","58dbeb5b27eb","f41492e27176","578439926fa4","14126fdc9380"]],
"Did it sound the same? Tap “I said it!” or “Try again”.":["",["ea3a23cd83f2","7a6428ef7176","6de3f5f52cd6","988634ed6596","6fc2c27af772","371e31a0fb89"]],
"Did you say it? Tap the thumbs up, or try again!":["",["634c0a526267","783a34561c52","8804ea44ca60","37b18b783083","de4c7b01214d","052bf1ef96d8"]],
"Front flip!":["",["65f5ebfe770e","60fb6922cacd","2d345a80f3c8","75963a8a9a19","5bdaa5c627c8","91e738e813aa"]],
"Good driving!":["done",["c40574fc76e9","142c05080c4a","6635c70d91a2","a3f8d4d891f0","c742797d8221","eaa7b0b4e18e"]],
"Good job!":["done",["c579f81e66e4","fe17192b4341","80f1b7de04a8","49d4716ae668","f4af6844a5ce","f8f964b048ab"]],
"Great job!":["cheer",["c9893f443e6f","b7edf0b4cfdd","fd517209847f","dea4dbebccda","f32702b06e9b","f0dca4538029"]],
"Great work!":["",["52b517e61d59","e6729a23c7de","f3c541e7fa16","eecdaa6017d3","6f85e075d9bf","b3bda8bdf623"]],
"Great!":["cheer",["d7b274e0fee9","d2ee44143d74","ecffb7e7ac86","cc71c40a7c1c","e2a1eaf8b3b9","2bf02d28728a"]],
"High five!":["cheer",["cb77c7c220b5","85e05e744c8e","324d26cb79d4","68281f191cf6","6963894e1ca6","b17f6a9a76eb"]],
"Hmm, look again!":["oops",["5dc2c916023c","1b1ff81bd543","f9e8c5eb1f81","8faffc628214","e6bd9745914c","9e5fa9dda6ee"]],
"I didn’t hear anything. Tap the microphone and try again!":["",["2fda937c5cb6","99390c20bad6","2332775b6245","95caa5101ba8","46416f6a93b8","2c532317f8c9"]],
"Incredible!":["cheer",["b3e17513a946","6a726a3b3871","69446d563aee","efcb11dde71c","99321c559dc0","474f929f4b51"]],
"Keep going!":["",["b3d1a16d0e55","ea9dca18143c","24d74f42ad6c","6987c1ce415f","2b3e48743ac9","78e95832a690"]],
"Let's find your level! Some questions may be tricky. Just do your best!":["",["2df8bd7fff90","06d2243dca72","693c8fd110fb","c5f2e39ded2e","06ac1eb83fa0","cbef3fc55728"]],
"Nailed it!":["cheer",["adae9043b3c6","99dffdcf6343","a1fcbe1ecbc2","730c98970a8e","07e022361934","3926018ef405"]],
"New badge!":["",["58764433ea66","cd69c460bb55","f38e6d460059","a55c684d15c5","3269390e4abf","f48f981e4d7f"]],
"New badges!":["",["76ccc982f85d","e5daca40ce0c","2bb9e4e15598","2d2b3499f8e9","8d92aacacce1","36d2c0d06c64"]],
"New best lap!":["done",["ae27d66da212","89b9540fc9c9","ef39bc8945cc","18a4bd8bf14f","b125ecb3e746","8794084566a8"]],
"New record!":["",["a3b14f98d3d9","432d1ae0d59b","62defa81c633","cd367059fd97","7f11e9132eac","23b603f18798"]],
"Nice!":["cheer",["e37f76ce95eb","bcc7c707fb79","b9310680d0a7","9533724534f2","36ee4fd36217","34b5a8a0c28c"]],
"Oops! Ease off the gas!":["oops",["6ac74438a09d","fb3f8d90dff8","bb99d1a2da4b","c5b5553fefdb","f45091e03598","2c04b0f4011f"]],
"Oops! Try again!":["oops",["d40657accbf2","a323d6011150","fe94fc48784a","c0901f301991","ce542f288957","c9fa44e8d953"]],
"Perfect build! Three stars!":["done",["b87f505c089f","4bd18b4cc66f","12dd0a461c70","a967b9aba711","97a0aa04fa84","c59005934f02"]],
"Perfect!":["done",["2af2a41717ba","38c20e16aa8b","a7db3d25386c","fc505a95b281","dfafe515ec56","dadc8783185f"]],
"So close! Try again!":["oops",["9daa4247ea2b","f46ca373852f","7a69754f6dfa","be65687412e6","e4e1c1089113","11755cc0753f"]],
"Solved!":["done",["269824ff1d2e","990190f4e91b","86fe3a21708e","4225ef578204","aa31b996e1cc","fa31502ce35d"]],
"Splash! Go faster to jump!":["oops",["e5631b5684d8","c4f874110ca9","8739a2531c7f","8808fc4dd25f","d2f54c9d019f","75e9abd433f8"]],
"Super!":["cheer",["34e4c776f354","638cf9d9aed7","ef3f812e6b95","71fff270ce36","73b3f6ea6289","4d1a2fee8772"]],
"That one was tricky, and you stuck with it.":["cheer",["879658001b57","2863c625a70d","a836f35d819f","256bc1b3515b","fc9df5ab7aef","a6c61f1f9522"]],
"The picture matches!":["",["a5e481d13b09","6d6023165c05","77724afe60d3","c2ee9afb01e5","891b1d4f2892","cf27e8b3eb53"]],
"Three stars! Amazing!":["done",["fe3f66505237","899b7a3bc7b4","fc45c8912ede","aaba03ce9fa4","41eece71a739","619c2922870b"]],
"Try again!":["oops",["a31a53cff769","e433420a16b9","e25cd5ab2b9a","be158ed8dabf","36c835c1c6a0","be3316a3450b"]],
"Way to go!":["cheer",["8043d72c5c09","aaa38e6a5d53","04cb8bb337f6","c9cbbaf75c26","a99748ac8ee9","6808e4bfde89"]],
"Woo-hoo!":["cheer",["f8b63fb209c9","66be28f97fc9","67c4352e5aee","764883dcd19f","4d8a8215049d","1f4be3228133"]],
"Wow!":["cheer",["1911b35b9269","07d86f38ee13","b5308cea6217","42fc5b5f6a96","84f5c7ce89c0","9ce10356170a"]],
"Yay!":["cheer",["8af47c162ed9","071c01378e15","fd08a49981fe","2aafbcb947d1","d4a159eee25d","52749cb4c4d5"]],
"Yes!":["cheer",["b0a944d87355","134efc1d1d1b","130f74a1fab9","2d4b61f0ca02","6e4b5c1184da","39f6b2df5b5c"]],
"Yes! That is its shadow.":["",["e0d348caf2b4","7f1088c9fbfa","3ab1d89880c5","a8b1d353ede4","d087ad87c9de","0202ffc6f5db"]],
"Yes! The same shape, turned.":["",["e1ca9c62793f","de87078da44d","fba42bf81c06","4a5f4117def3","0bdfc40b5111","c55c0216a234"]],
"You built it!":["done",["9687ff413219","9c49c5567d1d","3506bf97592d","3620194253e4","e5ecd424078f","e3a9d7ad74e7"]],
"You can do it!":["oops",["f562f9332f52","805b44bbcd61","a9424f12212c","e103a0874d21","de26d4719279","109de7c6504b"]],
"You did it!":["cheer",["6adf7be16ce4","03f998f9b627","76ad4d969fa3","96e11d7eee16","9af0f77927be","fd79fffd5fc9"]],
"You did it! Every row, column and box has every animal.":["",["c3be59d80f19","4502c1f958df","66b22dc4e8bf","06d912989e12","1e0031f25e2a","d0561b2757e1"]],
"You filled the whole shape!":["",["ccd13a373d59","7ae7c2673a99","149476d13503","ca475710ca09","2a3a7a734d14","d52fe49dffc0"]],
"You finished the race! Well done!":["done",["7462611b7aa6","2ea012c58865","3134f43585bc","994c4c630dd4","00de397a638a","631c308d13d6"]],
"You fixed it! Mistakes help us learn.":["cheer",["fa094721b91c","f101af93facc","18147be2909c","c5458e3ab475","62dfa5f94882","d7eae13e8d65"]],
"You found every word!":["",["1abe49447e6c","30a197c0badc","974c0987f00c","b1cf09e6fb19","78e0685376ef","56a89b316dfc"]],
"You got 1 star!":["done",["d7867d06a738","a8e7688eac5e","1ecbbb4412a3","81ad3cfa2189","8bd3a4d9f4ad","ebd9059e9140"]],
"You got 10 stars!":["done",["f88a46c12d48","f2dd06f68699","ce059dda811b","50f864d305b2","01872551f3d8","93ed4945eec1"]],
"You got 2 stars!":["done",["482e8e02d315","4f305a93155d","96fa57c94a38","39efc6b2020c","6ddd30480c44","71cc7fd5e151"]],
"You got 3 stars!":["done",["49e2a880cd2c","ae08d9fce0c0","56e0f38b1d10","9ce7b5142ea2","0c7b783db393","90153cf40a0f"]],
"You got 4 stars!":["done",["b6191c165fbf","b73ba5e64120","cc2596af0532","bcef494b0ca4","09bed4d75d47","a2de7b3f57bf"]],
"You got 5 stars!":["done",["c421f0029425","14f63a6a4074","21e54f5aaa0a","55320af97f00","642b0ae3ac48","ebf72034626d"]],
"You got 6 stars!":["done",["efce63134595","361cb216bce6","f1feaf3aee03","3e1a5771b259","cd257265d25e","26fc6f7ed042"]],
"You got 7 stars!":["done",["7d9962d5a92f","dcc9632b8aef","ede6eb37cbeb","68662a91c871","4dd99259ed33","7a2655e13597"]],
"You got 8 stars!":["done",["77b11a54151c","27f4eb3e3bb4","ef4697b9d1e6","0e5ad9865e43","5cfe80eb3d27","c082f804450c"]],
"You got 9 stars!":["done",["99709b962cb5","ceca6a5cc1b0","8843a9553c18","d4fddddb878b","a93815ba5d48","f72679a2b6fa"]],
"You got it!":["cheer",["da542a1db956","66c117c772ea","7a6a3262e1d3","460677b7c5aa","3b60054ffd6c","5c57f7668af9"]],
"You made it!":["done",["7239659ec5af","0aa03c1f8f4d","1196bd400035","fe48d2f156dd","26ec623cc688","65c7b0d5cf74"]],
"You solved it!":["done",["0c157e981e6d","f15f123356a4","44623861359f","e2fc98df9f1c","f99f5f68089e","896dd2e44875"]],
"You unlocked the next stop!":["done",["12799efae251","fd14d54c364e","83632da7369c","8a54aeebf3d8","17bbbfbf4e9c","74d0961c29bb"]],
"You worked that out!":["cheer",["a1d596dbf79a","d4f1c9327358","1be6a1b46211","7d47339f0594","cc050f2ca91e","75f0c8e2361a"]],
"Your egg hatched!":["",["d1eb8c543fe1","e1b213f3956b","fbd9982eed3f","7dcd97947153","7dc80008220d","6e10cae42b8e"]]}};
/* ---------- ES-AUDIO: recorded Spanish (BUILT by tools/es-audio.js: never edit by hand; run node tools/es-audio.js) ----------
   Every Spanish line the app can say -> [file, voice]: the file is audio/es/<file>.ogg (xAI text to speech, es-MX, speed 0.9,
   Opus 16 kbps mono). Keys are esKey(text) (NFC, trimmed, spaces collapsed). say() in src/js/12-speech.js plays the file; a line
   that is not here (or whose file does not play) uses the tablet's voice. 961 lines: Leo 714, Eve 247. */
const ES_AUDIO={dir:"audio/es/",ext:".ogg",lines:{
"Adiós.":["e95909756add","leo"],
"Ana dice “Mucho gusto”. ¿Qué dice Luis?":["44f41636d869","leo"],
"Ana juega en el parque.":["09db1b3e4956","leo"],
"Ana tiene siete años.":["d432ed3d7805","leo"],
"Aquí está la leche.":["9ae4b8fcb74f","eve"],
"Aquí están. ¿Quieres un helado?":["c6fad0d5a8f8","eve"],
"Aquí tienes agua. ¿Tienes hambre?":["2a760487d832","eve"],
"Buenas noches, Mateo. ¿Estás cansado?":["e39ca1abcf18","eve"],
"Buenos días, Sofía.":["643ac8bbc4ff","eve"],
"Buenos días, maestra.":["27af63498398","eve"],
"De nada.":["31361bf303fb","leo"],
"El carro es nuevo.":["30545133fae9","leo"],
"El conejo es pequeño.":["8bf0d446d7e4","leo"],
"El gato duerme en la cama.":["01bb18fedc42","leo"],
"El gato es negro.":["1268ae1ba351","leo"],
"El gato está en la cama.":["8ffe5d586706","leo"],
"El libro es nuevo.":["d86bd0cec72c","leo"],
"El perro corre en el jardín.":["5024fb7bad47","leo"],
"El perro es grande.":["6c512c9e53b6","leo"],
"El sombrero es amarillo.":["1fb2b077fa65","leo"],
"Ella es Sofía.":["2001de48cb48","leo"],
"Ella es alta.":["fb46f885ca79","leo"],
"Ella es de Perú.":["ed0e7df3d622","leo"],
"Ella está en la cocina.":["ea158bc42818","leo"],
"Ella está enojada.":["560910663047","leo"],
"Ella nada en la playa.":["0b713b542c80","leo"],
"Ella tiene hambre.":["b19e6e42ef59","leo"],
"Es un gato.":["9db525957cd5","leo"],
"Es un libro.":["79a4c6d97091","leo"],
"Es un lápiz.":["2cff592b6e1f","leo"],
"Es una mesa.":["31bf8978b5b8","leo"],
"Estoy bien, gracias.":["1d843092a05e","eve"],
"Estoy bien.":["4daf711242c2","leo"],
"Estoy en el parque con mi perro.":["244ca0f6ea7e","leo"],
"Estoy feliz.":["8d0a59eb1f07","leo"],
"Estoy feliz. Hoy hace sol.":["8ce985e3ac7c","eve"],
"Estoy muy bien, gracias.":["8e270eed3387","leo"],
"Estoy triste.":["5a1bc0028030","leo"],
"Está en el jardín.":["f420adfcb927","leo"],
"Está en la casa.":["a4b61f06fcd0","leo"],
"Está en la cocina.":["39a66713e3f3","leo"],
"Está en la mesa.":["756c29367f35","leo"],
"Gracias.":["787ec6815013","leo"],
"Gracias. Buenas noches, mamá.":["3f3bc005d832","leo"],
"Hasta luego.":["5c0bcc622bcd","leo"],
"Hay un león y un oso.":["c3b6c506756b","leo"],
"Hola, Ana. ¿Cómo estás?":["5dbb09658ca4","eve"],
"Hola, abuela. Estoy cansada. Tengo sed.":["9194ffef2f36","eve"],
"Hola. ¿Cómo te llamas?":["d0c680b2741f","eve"],
"Igualmente.":["8331c0ebaed8","leo"],
"Igualmente. ¿Cómo estás?":["6feb9551630b","leo"],
"La bicicleta es roja.":["47a237a456ec","leo"],
"La camisa es azul.":["f7c8f6d3c8f4","leo"],
"La casa es blanca.":["3f9ccbed7ac3","leo"],
"La leche es blanca.":["7761a8d8f8c0","leo"],
"La maestra lee en clase.":["aa4b7037b88b","leo"],
"La mesa es pequeña.":["8331763df944","leo"],
"La rana es verde.":["171594abb985","leo"],
"La silla es vieja.":["6c0c13764fec","leo"],
"Las botas son negras.":["708619c47830","leo"],
"Las niñas están en la escuela.":["bcc23dd77c65","leo"],
"Lo siento.":["770ad294b4c3","leo"],
"Los niños están felices.":["6204b9a0f5d5","leo"],
"Los niños juegan en el parque.":["4bfe0929f714","leo"],
"Los pájaros cantan en el jardín.":["79b080800007","leo"],
"Los zapatos son rojos.":["c6ef4d220bc8","leo"],
"Mamá dice “¿Quieres un helado?”. ¿Qué dice Luis?":["2d5234d09a45","leo"],
"Me gusta el helado.":["d1070a758e7e","leo"],
"Me gusta el huevo.":["5bfac3af9fe1","leo"],
"Me gusta el pan.":["506c7337931e","leo"],
"Me gusta el plátano.":["d7aed067b2e9","leo"],
"Me gusta el queso.":["c5d70d03aa36","leo"],
"Me gusta la galleta.":["403541718376","leo"],
"Me gusta la leche.":["faede8633554","leo"],
"Me gusta la manzana.":["81fc8b15c5f9","leo"],
"Me gustan las galletas.":["61646304d23e","leo"],
"Me gustan las manzanas.":["4c83b03c22bb","leo"],
"Me gustan las ranas.":["e1cc13dfcd64","leo"],
"Me gustan las uvas.":["ebe865c1f107","leo"],
"Me gustan las vacas.":["9189033a8286","leo"],
"Me gustan los caballos.":["7a768993e0c3","leo"],
"Me gustan los cerdos.":["0a98b1925560","leo"],
"Me gustan los conejos.":["484c7efcb3f7","leo"],
"Me gustan los gatos.":["ba8e8333c32a","leo"],
"Me gustan los helados.":["41823ea67edf","leo"],
"Me gustan los huevos.":["69febb1ca262","leo"],
"Me gustan los leones.":["62460f2f9da5","leo"],
"Me gustan los osos.":["848f75e20fba","leo"],
"Me gustan los panes.":["1805c7b6c77f","leo"],
"Me gustan los patos.":["d62e92b4647f","leo"],
"Me gustan los peces.":["1efb39a71c77","leo"],
"Me gustan los perros.":["b98dbdb1dc69","leo"],
"Me gustan los plátanos.":["4129f0d6c884","leo"],
"Me gustan los pájaros.":["46f6a70abdb6","leo"],
"Me gustan los quesos.":["b749f48cf3c8","leo"],
"Me llamo Ana.":["ec9a97c6a7ee","leo"],
"Me llamo Ana. Mucho gusto.":["b142dd9a61c2","eve"],
"Me llamo Carlos.":["74089c2aa726","leo"],
"Me llamo Luis.":["5c64bf312f8c","leo"],
"Me llamo Luis. ¿Y tú?":["589a66f00a19","leo"],
"Me llamo Sofía.":["0ada1740e51f","leo"],
"Mi abuela duerme en la cama.":["74cbc484c6f3","leo"],
"Mi abuela tiene setenta años.":["fda17e427045","leo"],
"Mi hermana es muy simpática.":["b5a5b2f32499","leo"],
"Mi hermano come en la cocina.":["10bf274f81fb","leo"],
"Mi hermano tiene cinco años.":["1b5856dc8724","leo"],
"Mi libro está en la mochila.":["04d58d976dcb","leo"],
"Mi mamá baila en la sala.":["55bc8247c1f9","leo"],
"Mi mamá es alta.":["80c5be19e15d","leo"],
"Mi mamá es doctora.":["db937b9e5fc7","leo"],
"Mi mamá está tranquila.":["963e3fd843ab","leo"],
"Mi mamá tiene frío.":["d05fba0c0f64","leo"],
"Mi papá es alto.":["a43952da471d","leo"],
"Mi papá lee en la sala.":["af8f153e3c02","leo"],
"Mi perro es grande.":["f23629aedc6b","leo"],
"Mi perro es rápido.":["e4ee50868e0c","leo"],
"Mi perro tiene calor.":["90b534a9f3e1","leo"],
"Mis amigos están en el parque.":["34781a6a5f36","leo"],
"Mis hermanas están tristes.":["57c7b24d7fe5","leo"],
"Mucho gusto.":["2d2df89c64d7","leo"],
"No entiendo.":["0d190fdc9bdd","leo"],
"No me gusta el helado.":["ec489546bd36","leo"],
"No me gusta el huevo.":["f4abae7214eb","leo"],
"No me gusta el pan.":["2f012d871f48","leo"],
"No me gusta el plátano.":["a7891a3aa16c","leo"],
"No me gusta el queso.":["2277ed92eb97","leo"],
"No me gusta la galleta.":["04aaeba53b78","leo"],
"No me gusta la leche.":["548ebc5b3fb6","leo"],
"No me gusta la manzana.":["fb4110bf90f2","leo"],
"No me gustan las galletas.":["efeabe855e86","leo"],
"No me gustan las manzanas.":["3bdc28afd5cc","leo"],
"No me gustan las ranas.":["b7757d2184bf","leo"],
"No me gustan las uvas.":["8e2a22a18e56","leo"],
"No me gustan las vacas.":["89f9e0d05f8f","leo"],
"No me gustan los caballos.":["ab8cc7d13e6f","leo"],
"No me gustan los cerdos.":["34c2b228575d","leo"],
"No me gustan los conejos.":["1f8ff4f1c79e","leo"],
"No me gustan los gatos.":["ffaa6a58d05d","leo"],
"No me gustan los helados.":["422b7a46dab9","leo"],
"No me gustan los huevos.":["07b5152c0bdb","leo"],
"No me gustan los leones.":["868cc2b81ca8","leo"],
"No me gustan los osos.":["12f9af3dd585","leo"],
"No me gustan los panes.":["b1f19018d09a","leo"],
"No me gustan los patos.":["36f962ccaba7","leo"],
"No me gustan los peces.":["b53f1ba5faed","leo"],
"No me gustan los perros.":["1da39869d711","leo"],
"No me gustan los plátanos.":["47439df64ff4","leo"],
"No me gustan los pájaros.":["87be5022ca2b","leo"],
"No me gustan los quesos.":["df0c43f417b8","leo"],
"No, abuelo. ¡Eres muy rápido!":["6d0f72ede257","eve"],
"No, aquí no está.":["1622abe6a77b","leo"],
"No, es pequeño. Corre mucho.":["6e16c270b12e","leo"],
"Nosotros caminamos por la calle.":["6b01cd401668","leo"],
"Quiero manzanas y queso, por favor.":["945900bcbd8b","leo"],
"Son las ocho. ¿Tienes tu mochila?":["e90ff573fb7c","leo"],
"Sí, gracias, mamá.":["47c31f888c77","leo"],
"Sí, leo un libro. ¡Me gusta mucho!":["968c2c6cc419","leo"],
"Sí, mamá. Y tengo sed.":["4f19102dd363","leo"],
"Sí, papá. Mi mochila está aquí.":["14a7903434c4","leo"],
"Sí, tengo un perro. Me gusta mucho.":["7c41e27a049b","leo"],
"Sí. Quiero pan y queso, por favor.":["a5c3713bf8dc","eve"],
"Tengo diez años.":["f984d12b70f4","leo"],
"Tengo nueve años.":["968b51ef30a9","leo"],
"Tengo ocho años.":["772d49b5d90b","leo"],
"Tengo ocho años. ¿Y tú, abuelo?":["a30e8f14d1da","eve"],
"Tengo seis años.":["6b6f20072f4f","leo"],
"Tengo siete años.":["69d786241880","leo"],
"Tú eres Mateo.":["3bffda50b60a","leo"],
"Tú eres amable.":["75852904285e","leo"],
"Tú eres de Colombia.":["a14c069cd422","leo"],
"Tú eres de Texas.":["aa4ed73f21f0","leo"],
"Tú eres muy amable.":["afabc8691860","leo"],
"Tú estás bien.":["e09e5dbfe233","leo"],
"Tú estás en el parque.":["1eae542f6536","leo"],
"Tú estás triste.":["686ef3d9e8e3","leo"],
"Tú tienes calor.":["a10f689aefe0","leo"],
"Tú tienes frío.":["e564ee2e6005","leo"],
"Tú tienes nueve años.":["40a6ce8c1ad3","leo"],
"Yo como en la cocina.":["9e7463ec1068","leo"],
"Yo duermo en mi cama.":["206dd2461ea8","leo"],
"Yo estoy bien.":["01c4b0140cdc","leo"],
"Yo estoy en la escuela.":["b0df323c9f21","leo"],
"Yo estoy feliz.":["59dc94d18f34","leo"],
"Yo juego en el parque.":["fbceee7e0521","leo"],
"Yo leo en la escuela.":["a7b0d595da07","leo"],
"Yo nado en la playa.":["73a68ff13403","leo"],
"Yo quiero helado. Tengo calor.":["30dce4c0066c","leo"],
"Yo soy Lucía.":["2866a896414f","leo"],
"Yo soy de México.":["e8128e745617","leo"],
"Yo soy estudiante.":["7683e6b450d3","leo"],
"Yo soy inteligente.":["21d90771d93a","leo"],
"Yo soy muy inteligente.":["2033d32cc29d","leo"],
"Yo también. Quiero nadar.":["3be64d76f5cd","eve"],
"Yo tengo hambre.":["6cefadf9f11c","leo"],
"Yo tengo ocho años.":["c658b4b4848b","leo"],
"Yo tengo sed.":["8f57adbb0fc8","leo"],
"Yo tengo setenta años. ¡Soy muy viejo!":["8c45298a770b","leo"],
"Yo tengo un gato. Es negro y muy bonito.":["cbaa18df6bc2","eve"],
"abierto":["5feea6d64a2f","leo"],
"abril":["21ba31342fe0","eve"],
"abrir":["9c2f7a086c46","eve"],
"abuela":["dcd9e7087ba1","leo"],
"abuelas":["ebbe99ffcf4f","leo"],
"abuelo":["510883ff8403","leo"],
"abuelos":["1f1ab34db810","leo"],
"aburrido / aburrida":["59a1b4c5a4c8","eve"],
"aburrido, aburrida":["8d24625f4d9b","eve"],
"adiós":["350dcbbc4a9f","leo"],
"agosto":["d672f2c84b77","eve"],
"alto":["059b77bec8a3","leo"],
"amarillo":["fdc10b12d9b5","eve"],
"anillo":["96871e931378","eve"],
"asustado / asustada":["c76c9e1a3c5f","eve"],
"asustado, asustada":["177f1a8dadfa","eve"],
"autobuses":["3df64061fade","leo"],
"aviones":["faf34bd481c1","leo"],
"ayer":["915bb3a992b9","leo"],
"azul":["1af778bff29a","eve"],
"azul oscuro":["d9dee72c0ea6","leo"],
"bailar":["7c48d60b104a","eve"],
"bajo":["f7542ff70109","leo"],
"barco":["04b6dabac6ab","leo"],
"barcos":["5ce8116f3392","leo"],
"baño":["4a0a69fdd4b4","leo"],
"beber":["f022dc1e1437","eve"],
"beige":["687c5bde05aa","leo"],
"bicicleta":["306812f7e2bd","leo"],
"bicicletas":["2b579ea8ca7a","leo"],
"blanco":["10bc2b0dd12c","eve"],
"bolsa":["4d4c2d379e05","eve"],
"bonito":["6cf177a99f33","leo"],
"botas":["59bb446947d8","eve"],
"buenas noches":["22a475847617","leo"],
"buenas tardes":["80cbba6aa912","leo"],
"buenos días":["ee84f3efb8c4","leo"],
"bufanda":["23562700a8df","eve"],
"caballo":["70aa4dca60c9","leo"],
"caballos":["3ea6c8675322","leo"],
"café":["b2aeff401fc5","eve"],
"café oscuro":["c743af3f50d6","leo"],
"calcetines":["d864b445082d","eve"],
"caliente":["c36f3d3fc724","leo"],
"cama":["9d169a5f6d25","leo"],
"camas":["e9383027a5ee","leo"],
"caminar":["4da9339d616d","eve"],
"camiones":["9ba22c85ee06","leo"],
"camisa":["4b426e4a1a37","eve"],
"camisas":["d42a06f7eaab","leo"],
"cansado / cansada":["b17300d1c105","eve"],
"cansado, cansada":["d93bb65f9109","eve"],
"cantar":["e91fe656dc34","eve"],
"cariñoso / cariñosa":["578ee8ea3e9f","eve"],
"cariñoso, cariñosa":["47f99ac72c4f","eve"],
"carro":["c542e0a0b723","leo"],
"carros":["b1d60abe6d9f","leo"],
"casa":["00b81434c862","leo"],
"casas":["4393e362a5a3","leo"],
"catorce":["721d7896563c","eve"],
"celeste":["0b20ed4bf18f","leo"],
"cerdo":["d0dc7fbea36f","leo"],
"cerdos":["026312090724","leo"],
"cerrado":["4d28dcf3627d","leo"],
"cerrar":["cf2a5e4b38c0","eve"],
"chamarra":["7ef73d6a557f","eve"],
"chamarras":["8550d43c0805","leo"],
"cien":["475553f83969","eve"],
"cinco":["dfeba760d042","leo"],
"cincuenta":["78cc0fa42f37","eve"],
"cincuenta y ocho":["ca669b25a3e5","eve"],
"clase":["35a076cc7569","leo"],
"cocina":["74b00c5c3a3c","leo"],
"cocinar":["443f8be7682b","eve"],
"cohetes":["52e30c545f05","leo"],
"comer":["d8a1bbe7b7d2","eve"],
"conejo":["48dae9267793","leo"],
"conejos":["18a122be9711","leo"],
"confundido / confundida":["1aba4b5a000f","eve"],
"confundido, confundida":["325c4febe79e","eve"],
"contento / contenta":["7c9640ac6690","eve"],
"contento, contenta":["2c0157f8ce49","eve"],
"corbata":["dd77ac25b530","eve"],
"correr":["df9772a9b9a8","eve"],
"crayón":["eabcced81ac1","leo"],
"cuaderno":["7c6faeff953b","leo"],
"cuarenta":["e5d1a270c56d","eve"],
"cuarenta y dos":["ff65b02c9f12","eve"],
"cuatro":["b2bab1158fe1","leo"],
"cuchara":["00612b87ab74","leo"],
"de nada":["555950dae601","leo"],
"diciembre":["b829e434d2c8","eve"],
"diecinueve":["7052a306bb6b","eve"],
"dieciocho":["b9dd7cfa7cf9","eve"],
"diecisiete":["2a37254c5eba","eve"],
"dieciséis":["8aad4fad0f91","eve"],
"dientes":["3bd62be9546c","leo"],
"diez":["b6d43de21e29","leo"],
"doce":["da436358b02f","eve"],
"domingo":["4abf467fb685","leo"],
"dormir":["45b8619799e6","eve"],
"dos":["bb78f7312af1","leo"],
"duro":["7fb55e415560","leo"],
"el abuela":["86c7b0bc2626","eve"],
"el abuelo":["38c369281c5b","eve"],
"el aeropuerto":["7386aaee0154","eve"],
"el agua":["ef19252396e2","eve"],
"el anillo":["a1091d78a311","eve"],
"el arco iris":["6a35a85fa339","leo"],
"el arroz":["64ffbad1e749","eve"],
"el autobús":["781d83df345a","leo"],
"el avión":["bd68bd09c1c6","leo"],
"el ballena":["595fbea6358b","leo"],
"el banco":["aea1e2b33591","eve"],
"el barco":["b40d10901892","leo"],
"el baño":["fbf5e501089d","leo"],
"el bebé":["03d6743cfdcd","eve"],
"el bicicleta":["85ab710f3de7","leo"],
"el boca":["793d0aa4324b","leo"],
"el bolsa":["1e6d524108b1","eve"],
"el brazo":["a2ddeafe3f68","leo"],
"el bufanda":["01dd2652b3c5","eve"],
"el caballo":["6cfd1363b8aa","leo"],
"el cacahuate":["547c1bdd6dc4","eve"],
"el cama":["72ace84324bc","leo"],
"el camisa":["21b9a04a2a81","eve"],
"el camión":["c528977006bd","leo"],
"el cara":["9e7d0a6dd5fe","leo"],
"el carro":["9f8b2f546845","leo"],
"el casa":["d7d20deb95fb","leo"],
"el cerdo":["65ef8042a4a0","leo"],
"el chamarra":["8143ef39468e","eve"],
"el charco":["97dd3b6de7fc","leo"],
"el cine":["a2e5b8d70e8b","eve"],
"el cohete":["7506caa26b11","leo"],
"el conejo":["2dd0aba7218d","leo"],
"el corazón":["dbe6afea8a47","leo"],
"el corbata":["0529c3756431","eve"],
"el crayón":["8365dcc7b4db","leo"],
"el cuaderno":["de02ee83245c","leo"],
"el cuchara":["79dbd237a655","leo"],
"el dado":["c20e09ee110c","leo"],
"el desierto":["3ba66b32e0c8","eve"],
"el diente":["505e51fb8a51","leo"],
"el elefante":["b14cee3c4f93","leo"],
"el escoba":["114dade21bd8","leo"],
"el escuela":["c28e51fe71b5","leo"],
"el espejo":["d5b4ade42caa","leo"],
"el familia":["8571f6d0675d","eve"],
"el fresa":["7d361ce69d44","eve"],
"el galleta":["bae7ba44ddfc","eve"],
"el gallina":["2531983864cf","leo"],
"el gato":["05dca3234c33","leo"],
"el globo":["20ead86a12a5","leo"],
"el goma":["3b874e7ad5ac","leo"],
"el gorra":["9ec314c4152b","eve"],
"el helado":["fb963c0dd4a7","eve"],
"el helicóptero":["80553573db12","leo"],
"el hermana":["8f7cce486b9e","eve"],
"el hermano":["d06fec165a76","eve"],
"el hielo":["c13e6e4244d5","leo"],
"el hongo":["6a6925f956f9","eve"],
"el hospital":["7a51dd327a09","eve"],
"el hueso":["1e5407f69d2d","leo"],
"el huevo":["8046630a9de4","eve"],
"el impermeable":["dc67c29d8500","leo"],
"el invierno":["601103da282f","eve"],
"el jabón":["a18a4a561d04","leo"],
"el jardín":["a94c9571167e","leo"],
"el jirafa":["20e0aa1ad6d1","leo"],
"el leche":["fb65dbc47e79","eve"],
"el león":["e604f640a921","leo"],
"el libro":["99c718cb3103","leo"],
"el lámpara":["c69c3e6c2beb","leo"],
"el lápiz":["752967e1146e","leo"],
"el maestra":["46cc4b3b7f81","leo"],
"el maestro":["75da54594b12","leo"],
"el mamá":["490edbe8e3fe","eve"],
"el mano":["78033970b93d","leo"],
"el manzana":["4ee4ec9c828c","eve"],
"el mapa":["49996582d7c0","leo"],
"el mar":["84c61900a694","eve"],
"el mariposa":["c30a60caf5ad","leo"],
"el maíz":["36c541bffda4","eve"],
"el mercado":["f1dee1697c37","eve"],
"el mesa":["9472f15a8420","leo"],
"el mochila":["92b168ed1e82","leo"],
"el moto":["9c55057e79a8","leo"],
"el muñeco de nieve":["a87716ae8b5e","leo"],
"el nariz":["0050ab80990d","leo"],
"el oreja":["1065884acd1f","leo"],
"el osito":["0d1a311c4296","leo"],
"el oso":["180a7734a4dd","leo"],
"el otoño":["c3a647f62fdd","eve"],
"el oveja":["dd2ef56a442a","leo"],
"el pan":["d52a1e72e493","eve"],
"el papalote":["eb8e1b2ef290","leo"],
"el papel":["044471498a4d","leo"],
"el papá":["9b3a5b42ae69","eve"],
"el parque":["56a771240167","eve"],
"el pastel":["13446afbf34b","eve"],
"el pato":["4cf9f2fb7238","leo"],
"el patín":["77b3558604ff","leo"],
"el perro":["0bbd458b6dbb","leo"],
"el pez":["07577c303e37","leo"],
"el pie":["a85570253917","leo"],
"el pierna":["162805ac1e0f","leo"],
"el pincel":["892ae92b0b52","leo"],
"el pizza":["2657d08bacf6","eve"],
"el pluma":["c1d0f1738a5d","leo"],
"el plátano":["42979af9e53e","eve"],
"el puente":["167a015f8356","eve"],
"el puerta":["7ea59522693c","leo"],
"el pájaro":["85a898085e46","leo"],
"el queso":["f12fbdacbc2e","eve"],
"el rana":["c694e9b42f1b","leo"],
"el ratón":["24c2da8a0512","leo"],
"el regla":["41fcf7344640","leo"],
"el reloj":["3f9efa3c2e82","leo"],
"el relámpago":["050650a64a65","leo"],
"el restaurante":["6b66b7786239","eve"],
"el robot":["d8d92b3b4f62","leo"],
"el rompecabezas":["d6dd0bafbfff","leo"],
"el sala":["8f702276bd3b","leo"],
"el sandía":["9e7aa17e0e4a","eve"],
"el silla":["abc1968cf504","leo"],
"el sol":["b40fef1a0d5f","eve"],
"el sombrero":["4e4c782a006c","eve"],
"el tambor":["793d96076177","leo"],
"el taza":["7beaea9aa5de","leo"],
"el termómetro":["27b624c733ca","leo"],
"el tornado":["371a98aca4cc","leo"],
"el tortuga":["950e346d92f1","leo"],
"el tractor":["d161f0d1d836","leo"],
"el tren":["459deed2e87d","leo"],
"el trineo":["849b70d8d454","leo"],
"el vaca":["2c15e8d7d91d","leo"],
"el ventana":["ce1c3d5dc53c","leo"],
"el verano":["22d3f98fe02e","eve"],
"el vestido":["56fe2a36e2d2","eve"],
"el videojuego":["349cb607dfcd","leo"],
"el zanahoria":["2a8ef6b696f5","eve"],
"el zapato":["a791e6f607a0","leo"],
"el árbol":["f9b47cb507c4","eve"],
"emocionado / emocionada":["313e853be8a2","eve"],
"emocionado, emocionada":["dbe71422b7fa","eve"],
"enero":["1a45e28e0fca","eve"],
"enfermo / enferma":["e895ff220f15","eve"],
"enfermo, enferma":["65e336ef309f","eve"],
"enojado / enojada":["2f15cc65d054","eve"],
"enojado, enojada":["781bbc8ac294","eve"],
"eres":["23c7c460fd44","leo"],
"es":["a0aa2505261d","leo"],
"es la una":["3ff8520ba3a9","leo"],
"es la una y media":["e3d20275a2ec","leo"],
"escoba":["b8f7b1f307c8","leo"],
"escribir":["6939d4d9bb27","eve"],
"escuchar":["8b59e7f47937","eve"],
"escuela":["1efd738d522f","leo"],
"escuelas":["30b624c794a6","leo"],
"espejo":["50d001ced8cd","leo"],
"estoy":["54e5d9993a9d","leo"],
"está":["19eb98e1d05d","leo"],
"está nublado":["9b7970f54ad1","leo"],
"están":["76443fbd237c","leo"],
"estás":["5cb94023e9e8","leo"],
"febrero":["f25fb0c16cef","eve"],
"feliz":["8bcf7048df6c","eve"],
"frío":["455cadb4e407","leo"],
"galleta":["16cb5c1269e5","leo"],
"galletas":["8a1939d4b9b4","leo"],
"gato":["a7d1204e65ec","leo"],
"gatos":["1f35ae84c1bc","leo"],
"goma":["af943d6df08f","leo"],
"gomas":["8c1621b1d5be","leo"],
"gorra":["2a19cfdd4019","eve"],
"gracias":["862abda646ce","leo"],
"grande":["2ae84efb0b4a","leo"],
"gris":["e0b8f05aed72","eve"],
"gris oscuro":["95c0cb2cebcd","leo"],
"hace buen tiempo":["b6466bdd1a87","leo"],
"hace calor":["d95cfc66b670","leo"],
"hace fresco":["861eba97217a","leo"],
"hace frío":["88a7f80ea810","leo"],
"hace sol":["c68301d6e72e","leo"],
"hace viento":["55a8689a9afd","leo"],
"hay tormenta":["cfce592224ab","leo"],
"helado":["991c63452b0e","leo"],
"helados":["68a3f275dc3d","leo"],
"hermana":["75bb4e8da360","leo"],
"hermanas":["7c92404bbc8f","leo"],
"hermano":["54f6f062ca4c","leo"],
"hermanos":["482375522928","leo"],
"hola":["ea1ad9f8e7e1","leo"],
"hospitales":["5d6497303719","leo"],
"hoy":["c797e11a7b39","leo"],
"huevo":["a681394affea","leo"],
"huevos":["a9cc0392f30b","leo"],
"jabón":["4ea8249ee8fc","leo"],
"jardines":["54795bcb4e8e","leo"],
"jardín":["66a2488d3a12","leo"],
"jueves":["104f66cbe8cf","leo"],
"jugar":["243a8fe8d128","eve"],
"julio":["191eb5976275","eve"],
"junio":["a5f61cd28d69","eve"],
"la abuela":["e3721139b9df","eve"],
"la abuelo":["9b86c6f667ee","eve"],
"la anillo":["3d7199af2ca8","eve"],
"la arroz":["4ab233e68eda","eve"],
"la autobús":["2e4d22f1f0a1","leo"],
"la avión":["d13614212e42","leo"],
"la ballena":["81729bb87fdf","leo"],
"la barco":["d453ba167daa","leo"],
"la baño":["a1e421d28363","leo"],
"la biblioteca":["c3e39fc6fa7f","eve"],
"la bicicleta":["6710412f3bfa","leo"],
"la boca":["024192e68369","leo"],
"la bolsa":["f07837dfc6e2","eve"],
"la brazo":["e91bff5787b9","leo"],
"la bufanda":["4458fcad8a52","eve"],
"la caballo":["9634344e5e70","leo"],
"la cacahuate":["fcb5cd24f17c","eve"],
"la calle":["a844ed48d58c","eve"],
"la cama":["ec21f6312180","leo"],
"la camisa":["857eb498c268","eve"],
"la camión":["fe41dc207902","leo"],
"la cara":["91d0d33e7f5c","leo"],
"la carro":["597423d48795","leo"],
"la casa":["b9c768a820ef","leo"],
"la cerdo":["bb8bc3652615","leo"],
"la chamarra":["8eac7916a6cf","eve"],
"la clase":["3483c7140c2e","leo"],
"la cocina":["f9703a1ebbea","leo"],
"la cohete":["8eb9535db11f","leo"],
"la concha":["963645cec58d","eve"],
"la conejo":["28e2695e063c","leo"],
"la corazón":["7c2010d9e3a0","leo"],
"la corbata":["89dafa58bc0b","eve"],
"la crayón":["8f379e28ac5c","leo"],
"la cuaderno":["27edf738ebf8","leo"],
"la cuchara":["5081f83eb586","leo"],
"la diente":["6b6df7412e51","leo"],
"la elefante":["c651c3eb611e","leo"],
"la escoba":["925d6723bf49","leo"],
"la escuela":["72f68f090fd5","leo"],
"la espejo":["48431889cd2a","leo"],
"la estrella":["973d1e06299d","eve"],
"la familia":["0804f7a8abc7","eve"],
"la flor":["109b1ac4ba2f","eve"],
"la fresa":["03d1fc7a21be","eve"],
"la galleta":["e84447c96678","eve"],
"la gallina":["4b24da28fabb","leo"],
"la gasolinera":["5d338260eefc","eve"],
"la gato":["b715738ac556","leo"],
"la goma":["b73e00937ed8","leo"],
"la gorra":["4fe13376d4a2","eve"],
"la guitarra":["c2e19412fbfe","leo"],
"la helado":["e2c7e6434a9a","eve"],
"la helicóptero":["031eeea0e68e","leo"],
"la hermana":["9b0cc5b6d36d","eve"],
"la hermano":["96e85170f567","eve"],
"la hoja":["f7b77bd1e8c1","eve"],
"la hueso":["f3f410e7fd31","leo"],
"la huevo":["ad6d588953c6","eve"],
"la iglesia":["fa67223e1209","eve"],
"la isla":["56da5689e1dd","eve"],
"la jabón":["7358746a91a5","leo"],
"la jardín":["1cb8f69a7a11","leo"],
"la jirafa":["378d94c4c91c","leo"],
"la leche":["a6e2a17258fd","eve"],
"la león":["aa3c0c6e71ea","leo"],
"la libro":["9bcfb215a354","leo"],
"la lluvia":["c7377fba5b8e","leo"],
"la luna":["8d1a95767f4f","eve"],
"la lámpara":["00dc3796f1a2","leo"],
"la lápiz":["9097582c3467","leo"],
"la maestra":["2d1401947d6f","leo"],
"la maestro":["d6cc2e9c5924","leo"],
"la mamá":["0dab8dab35b4","eve"],
"la mano":["49d5ac7935fa","leo"],
"la manzana":["ea255d4b9414","eve"],
"la mapa":["8d9185d803ae","leo"],
"la mariposa":["07ec343bb9ba","leo"],
"la maíz":["1775b5070072","eve"],
"la mesa":["cc2a6f81835c","leo"],
"la mochila":["f306eca2bb26","leo"],
"la montaña":["614142946cfb","eve"],
"la moto":["3d3e6d578dc7","leo"],
"la nariz":["fab8e3e14a58","leo"],
"la niebla":["2fc999bca668","leo"],
"la nube":["a31b0fa943e5","eve"],
"la oreja":["a97c6852b791","leo"],
"la oso":["7189b655acbe","leo"],
"la oveja":["35d54fd34a02","leo"],
"la pan":["d79445f9426c","eve"],
"la panadería":["96c53bce33ed","eve"],
"la papel":["d99e23460388","leo"],
"la papá":["b3094c1adf0b","eve"],
"la pastel":["593452671f17","eve"],
"la pato":["07b37a2ca0f5","leo"],
"la pelota":["007ab17549db","leo"],
"la perro":["7e1014a9a876","leo"],
"la pez":["bb91f37cea80","leo"],
"la pie":["55f55fdaadc9","leo"],
"la piedra":["c428b670c082","eve"],
"la pierna":["c62a360fc07b","leo"],
"la pincel":["95be93775937","leo"],
"la pizza":["2d1ac6bc5a94","eve"],
"la piñata":["0982c4e2f139","leo"],
"la playa":["676084579b22","eve"],
"la pluma":["db1170cbb06e","leo"],
"la plátano":["351144407a36","eve"],
"la primavera":["5cbc31cf10e9","eve"],
"la puerta":["1f8f07831d2f","leo"],
"la pájaro":["31167a968d76","leo"],
"la queso":["91537e296c44","eve"],
"la rana":["fbc2a0cab49c","leo"],
"la ratón":["8ba18699cc05","leo"],
"la regla":["f155337de765","leo"],
"la reloj":["bbd4eda6fdb9","leo"],
"la sala":["f2e28618868a","leo"],
"la sandía":["fb640a2a4a38","eve"],
"la silla":["984c9f4b7d1b","leo"],
"la sombrero":["bba1db76d7b8","eve"],
"la taza":["402f5c3c660e","leo"],
"la tienda":["e0baa2ee57e1","eve"],
"la tortuga":["3e7ce713241a","leo"],
"la tractor":["290064e2b184","leo"],
"la tren":["97cafd4e81e1","leo"],
"la trineo":["35651bf0c107","leo"],
"la trompeta":["a594220124df","leo"],
"la vaca":["d4bfad102a86","leo"],
"la ventana":["d2f2fbbfe7f1","leo"],
"la vestido":["fc7222f6aec9","eve"],
"la zanahoria":["0f34fc70938c","eve"],
"las abuelas":["42b4ab3297cb","leo"],
"las bicicletas":["1d10aea10b4d","leo"],
"las botas":["176b34453fe5","eve"],
"las camas":["7e40a8ec4c46","leo"],
"las camisas":["4fdf32fc0195","leo"],
"las casas":["ff7b4342add6","leo"],
"las chamarras":["706aec64acd8","leo"],
"las escuelas":["4331f7b4d738","leo"],
"las galletas":["4958ed7d1781","leo"],
"las gomas":["6d81de7d5322","leo"],
"las hermanas":["a68526b2b59a","leo"],
"las manzanas":["0af135486023","leo"],
"las mesas":["4e375ce026b1","leo"],
"las mochilas":["99f51aee93f2","leo"],
"las narices":["4fc96cf64ada","leo"],
"las orejas":["4f5ce6b51892","leo"],
"las piernas":["f0049aa3e1cc","leo"],
"las playas":["134e499b056b","leo"],
"las puertas":["886ae7f6800a","leo"],
"las ranas":["c3785f70b078","leo"],
"las sillas":["d61636c86bb2","leo"],
"las tiendas":["f455502f245b","leo"],
"las tijeras":["ef2f36d69f0b","leo"],
"las uvas":["6438503d7a7b","eve"],
"las vacas":["34a4df050926","leo"],
"las ventanas":["51ab465939c9","leo"],
"leer":["f5813917c275","eve"],
"lento":["1caf91e40efb","leo"],
"leones":["734e24916c04","leo"],
"libro":["df525605b014","leo"],
"libros":["09cb08530c91","leo"],
"limpio":["7cdeddac3563","leo"],
"llueve":["8ed60ee51fad","leo"],
"los abuelos":["ae7f598cab19","leo"],
"los autobuses":["245a3ded8d33","leo"],
"los aviones":["f8f8fe5fa8a7","leo"],
"los barcos":["dc7f55efec07","leo"],
"los caballos":["d10f314901a5","leo"],
"los calcetines":["ae0f91d40bf1","eve"],
"los camiones":["6e447cde3ae7","leo"],
"los carros":["423eda742d92","leo"],
"los cerdos":["664936a55b10","leo"],
"los cohetes":["df5cd42e8c90","leo"],
"los conejos":["7318e04f65cf","leo"],
"los dientes":["4d8a080b9a63","leo"],
"los gatos":["845278958dd6","leo"],
"los helados":["34c3ecf1ce6e","leo"],
"los hermanos":["fb5ee35b43f1","leo"],
"los hospitales":["51193d57f49b","leo"],
"los huevos":["62abf9ec7ea0","leo"],
"los jardines":["430fa2d8fd19","leo"],
"los lentes de sol":["81ca3946dbea","leo"],
"los leones":["9fe26f579b7c","leo"],
"los libros":["0b76f2db9acd","leo"],
"los lápices":["bb236e5d1d11","leo"],
"los ojos":["8093c129c71c","leo"],
"los osos":["3d7eb28b403b","leo"],
"los panes":["db3a1a9c4032","leo"],
"los pantalones":["d099241f76b9","eve"],
"los papeles":["85b981f1e480","leo"],
"los patos":["f49827816e2c","leo"],
"los peces":["faffc28fecc5","leo"],
"los perros":["9f3b7bfcb704","leo"],
"los plátanos":["e79ddd12edff","leo"],
"los pájaros":["d2b2e8da73eb","leo"],
"los quesos":["7eaf6ff489e2","leo"],
"los sombreros":["7e3fe27ef16b","leo"],
"los trenes":["058db568a2de","leo"],
"los vestidos":["3960d93bd014","leo"],
"los zapatos":["7332be0e8f43","eve"],
"lunes":["515e1e0d252b","leo"],
"lámpara":["15fb8375ffcd","leo"],
"lápices":["ed2eb6ecfa5a","leo"],
"lápiz":["4fd9cc5b9c2f","leo"],
"maestra":["dfc32c2288ec","leo"],
"maestro":["747fe4fa745b","leo"],
"manzana":["68d9bd43ef84","leo"],
"manzanas":["a7759332bf06","leo"],
"mapa":["b3aa58589e22","leo"],
"martes":["bcc01918e4f0","leo"],
"marzo":["33ad1e6bd373","eve"],
"mayo":["269c22b0f544","eve"],
"mañana":["f7b795dc5645","leo"],
"mesa":["74b8123acf79","leo"],
"mesas":["307f75658a7c","leo"],
"mirar":["1b606cf3a933","eve"],
"miércoles":["18d07289c548","leo"],
"mochila":["fe5a0f03eb8b","leo"],
"mochilas":["3c14a67d48ea","leo"],
"morado":["eadafdd421a2","eve"],
"nadar":["ef197d76431f","eve"],
"naranja":["ff166502fee9","eve"],
"narices":["774d53ca4d93","leo"],
"negro":["0fcca76d0ce7","eve"],
"nervioso / nerviosa":["5e699aec6565","eve"],
"nervioso, nerviosa":["dd13e7952891","eve"],
"nieva":["bcfc7de2f92d","leo"],
"no":["3b6ecacb19e9","leo"],
"noventa":["f4f0600a8a46","eve"],
"noventa y nueve":["6cd197d462ec","eve"],
"noviembre":["aaae23a41364","eve"],
"nueve":["9c7dbeae6202","leo"],
"nuevo":["69b3870657ea","leo"],
"ochenta":["5081b7045bc2","eve"],
"ochenta y nueve":["b8b628611801","eve"],
"ocho":["ae33b2d26366","leo"],
"octubre":["0a0a9ddc26e4","eve"],
"once":["3829b10a7924","eve"],
"oreja":["c6086a14923f","leo"],
"orejas":["516003e03b6e","leo"],
"orgulloso / orgullosa":["5714f57e5cf1","eve"],
"orgulloso, orgullosa":["feb974c22922","eve"],
"oso":["c63f822e3c71","leo"],
"osos":["13a777ec238a","leo"],
"pantalones":["3028fe588d0e","eve"],
"papel":["f1805ae8e18e","leo"],
"papeles":["399f0d47c4b0","leo"],
"pato":["d7020de67cdf","leo"],
"patos":["0932a92042a1","leo"],
"peces":["6ee9e423188e","leo"],
"pequeño":["0e41fb9bb478","leo"],
"perro":["c3d0bc7b147b","leo"],
"perros":["01e7112a2250","leo"],
"pierna":["0669cb61645b","leo"],
"piernas":["3b6c97dd3056","leo"],
"pincel":["68024a2f2259","leo"],
"pintar":["3a66a9173224","eve"],
"playa":["7e9447d50d81","leo"],
"playas":["e9dab8036aa7","leo"],
"pluma":["1e489106d7af","leo"],
"plátano":["9f57390333ac","leo"],
"plátanos":["8994219b07cf","leo"],
"por favor":["be80a6d991bc","leo"],
"preocupado / preocupada":["e1c691bd2e3e","eve"],
"preocupado, preocupada":["5d815ec897fc","eve"],
"puerta":["a47cb3173dda","leo"],
"puertas":["1448ebf09210","leo"],
"pájaro":["4f239bbb82e3","leo"],
"pájaros":["c5473612acee","leo"],
"queso":["853c49f90b70","leo"],
"quesos":["0603ff5c1593","leo"],
"quince":["9eac7d6632f5","eve"],
"rana":["024830b13523","leo"],
"ranas":["c147c1af5b09","leo"],
"regla":["ed8339f04822","leo"],
"reloj":["eb11219e3a2e","leo"],
"rojo":["3b3fe89e910d","eve"],
"rosa":["606dc18984ca","eve"],
"rápido":["16c22313718b","leo"],
"sala":["f69a80bed55e","leo"],
"saltar":["aed7535ee43e","eve"],
"seis":["fac074c57d54","leo"],
"septiembre":["fabcd3ccb107","eve"],
"sesenta":["66358824e43f","eve"],
"sesenta y uno":["537582dc6504","eve"],
"setenta":["37e53bf3955a","eve"],
"setenta y cuatro":["de835a2c6293","eve"],
"siete":["8deee4d66581","leo"],
"silla":["6a9f72ef0019","leo"],
"sillas":["5398e84c3224","leo"],
"sombrero":["f0be9654811f","eve"],
"sombreros":["5b08c3394c20","leo"],
"son las cinco":["3bdeae171f89","leo"],
"son las cuatro":["d16f8d895a6d","leo"],
"son las cuatro y cuarto":["b3c0c0d9e007","leo"],
"son las diez":["9d3ae5ffe24f","leo"],
"son las diez y cuarto":["5dc83653ee9d","leo"],
"son las doce":["f0800ede7b55","leo"],
"son las dos":["7b0089c69b01","leo"],
"son las dos y cuarto":["43199c9b494b","leo"],
"son las nueve":["6f48f265b46e","leo"],
"son las ocho":["73b10330b6fb","leo"],
"son las ocho y media":["7d7c0b09ed57","leo"],
"son las once":["57945d9d2500","leo"],
"son las seis":["a4d307be994d","leo"],
"son las seis y media":["833fbe8f1f24","leo"],
"son las siete":["22de01b6de27","leo"],
"son las siete y cuarto":["8fcd39173d83","leo"],
"son las tres":["5974bab9c41b","leo"],
"son las tres y media":["974891a7bcf5","leo"],
"sorprendido / sorprendida":["ca1c6e025271","eve"],
"sorprendido, sorprendida":["3df39a08f429","eve"],
"soy":["e30f74c75c5f","leo"],
"suave":["a8d2eacb4fd9","leo"],
"sucio":["d10bc1d18416","leo"],
"sábado":["73b2c44764f4","leo"],
"sí":["4265a48b422d","leo"],
"taza":["cb7d8cb48fff","leo"],
"tengo hambre":["b93276e43d0c","eve"],
"tengo sed":["1d0853ff0e01","eve"],
"tienda":["efc49ec15ad5","leo"],
"tiendas":["93bdda6688e2","leo"],
"tijeras":["ba4221e1c984","leo"],
"tranquilo / tranquila":["b32b9d28bc2f","eve"],
"tranquilo, tranquila":["70c13b4f5c60","eve"],
"trece":["ecb784cb666d","eve"],
"treinta":["b00a6bf4abfc","eve"],
"treinta y cinco":["9b52b383b33f","eve"],
"trenes":["cf92c4a9b180","leo"],
"tres":["a177d81c1637","leo"],
"triste":["b6fc97460ba1","eve"],
"turquesa":["bc18b1e278d3","leo"],
"tímido / tímida":["d09478a4d65c","eve"],
"tímido, tímida":["9c69e339ff12","eve"],
"un abuelo":["07a34da22eae","leo"],
"un barco":["b617030cc29d","leo"],
"un caballo":["f924e0954127","leo"],
"un carro":["febb3ca43388","leo"],
"un cerdo":["592c2cb2d829","leo"],
"un conejo":["dea0fd7ead74","leo"],
"un gato":["a748b1ddbd80","leo"],
"un helado":["a23b8830dea2","leo"],
"un hermano":["cf695b97c923","leo"],
"un huevo":["061a00d6b875","leo"],
"un libro":["13ed9f6267fc","leo"],
"un oso":["a246da7b4144","leo"],
"un pato":["f0a32ec6426f","leo"],
"un perro":["ce0d4df42b17","leo"],
"un plátano":["699cca7e140c","leo"],
"un pájaro":["b7e896b9ff1e","leo"],
"un queso":["3054ec6e23df","leo"],
"un sombrero":["f07f082d8214","leo"],
"un vestido":["1c11aaf8f0ee","leo"],
"un zapato":["bda168e8c9e6","leo"],
"una abuela":["e9d11c88d9fb","leo"],
"una bicicleta":["758df8c7cebc","leo"],
"una cama":["ddedb12918e8","leo"],
"una camisa":["44b12f3759c5","leo"],
"una casa":["47c99a096ecf","leo"],
"una chamarra":["b0f3faf90091","leo"],
"una escuela":["f4c25ba8acc4","leo"],
"una galleta":["1fb21732669b","leo"],
"una goma":["4540de2efaba","leo"],
"una hermana":["3a94a542ffc4","leo"],
"una manzana":["53116f62498f","leo"],
"una mesa":["d35d84f886b1","leo"],
"una mochila":["aec5d7d44980","leo"],
"una oreja":["aefa2579ac7d","leo"],
"una pierna":["ca4ef7e59a0c","leo"],
"una playa":["c3479743f064","leo"],
"una puerta":["d4076ecab22d","leo"],
"una rana":["ed1cb67689a5","leo"],
"una silla":["323b249cb42f","leo"],
"una tienda":["e140a0a8c121","leo"],
"una vaca":["88e01f486ce9","leo"],
"una ventana":["0bb8e76d0472","leo"],
"uno":["9545000f8347","leo"],
"vaca":["edf406bf6404","leo"],
"vacas":["3502df14f459","leo"],
"valiente":["e7472319b7c5","eve"],
"veinte":["91e7b2411803","eve"],
"veintisiete":["12b69cd0aabe","eve"],
"veintitrés":["46407ff9a0b9","eve"],
"veintiuno":["0ea2e970b0f4","eve"],
"ventana":["a3a876113d29","leo"],
"ventanas":["53a320802931","leo"],
"verde":["783a4a7526a2","eve"],
"verde oscuro":["0e1c2a30c6a8","leo"],
"vestido":["3a52646333fc","eve"],
"vestidos":["278808bc2bf7","leo"],
"viejo":["1408821169e5","leo"],
"viernes":["b170e9ff026d","leo"],
"zapato":["89918ba59bae","leo"],
"zapatos":["24767c7cd54e","eve"],
"¡Adiós, papá! Hasta luego.":["859eac02f17f","leo"],
"¡Aquí está! Está en tu mochila.":["daf5556476fd","eve"],
"¡Gracias, Lucía!":["23ee1ddd77c0","leo"],
"¡Hola, Carlos! ¿Estás en la biblioteca?":["fe2f52952a89","eve"],
"¡Hola, Pablo! ¿Dónde estás?":["327027222178","leo"],
"¡Me gustan los gatos!":["5e6cb20aae92","leo"],
"¡Muy bien! El autobús está en la calle.":["15ba1b77c2f4","leo"],
"¡Qué bonito!":["f7a80bbc56b8","eve"],
"¡Qué calor! Estoy en la playa.":["449a9b6ecdb5","leo"],
"¡Qué grande es el mercado! ¿Qué quieres, Luis?":["a6cce9eb2a6e","eve"],
"¡Sí! Me gusta el helado.":["3c4e5bd80443","eve"],
"¡Yo también quiero jugar!":["78eddda146aa","leo"],
"¿Cuántos años tiene Sofía?":["6fd6aaefe23d","leo"],
"¿Cuántos años tiene el abuelo?":["b770ac1ed5d9","leo"],
"¿Cuántos años tienes, Sofía?":["86856c791ae8","leo"],
"¿Cuántos años tienes?":["9a427dfdfe1b","leo"],
"¿Cómo es el perro de Pablo?":["5ceddf172be4","leo"],
"¿Cómo está Ana?":["d036b3a6695b","leo"],
"¿Cómo está Sofía hoy?":["198dc637df2b","leo"],
"¿Cómo estás hoy?":["fa2380b3d19e","eve"],
"¿Cómo estás?":["439cbaede301","leo"],
"¿Cómo te llamas?":["76437ca76b66","leo"],
"¿De qué color es el gato de Lucía?":["28c1b1ea597c","leo"],
"¿Dónde está Carlos?":["5242d492c8be","leo"],
"¿Dónde está Mateo?":["87a7c153bc0a","leo"],
"¿Dónde está Pablo?":["16e91455ac8c","leo"],
"¿Dónde está el autobús?":["e0fbe1d03be4","leo"],
"¿Dónde está el baño?":["85b57bcab075","leo"],
"¿Dónde está el gato?":["b7f61493bc35","leo"],
"¿Dónde está el lápiz?":["a2623b9d342e","leo"],
"¿Dónde está mi libro?":["cc31547d4462","leo"],
"¿Dónde está mi lápiz?":["6c6c0f71ed7e","leo"],
"¿Dónde están Luis y mamá?":["0de1cf53d820","leo"],
"¿Es grande tu perro?":["391fd880e76c","leo"],
"¿Está en la mesa?":["365f4f1f722c","eve"],
"¿Quién dice “Eres muy rápido”?":["dbdbdbe79aab","leo"],
"¿Quién dice “Leo un libro”?":["54eecb26fc15","leo"],
"¿Quién dice “Me gustan los gatos”?":["8632012dae1e","leo"],
"¿Quién dice “Yo también quiero jugar”?":["4af786972db2","leo"],
"¿Quién dice “¿Cómo estás hoy?”?":["8060da20e6fb","leo"],
"¿Quién dice “¿Cómo te llamas?”?":["4d79518408bb","leo"],
"¿Quién dice “¿Está en la mesa?”?":["e8b000cb57d8","leo"],
"¿Quién dice “¿Tienes hambre?”?":["5751d362adb4","leo"],
"¿Quién dice “¿Tienes tu mochila?”?":["4fd907550d82","leo"],
"¿Qué animal tiene Pablo?":["b0252af6ae6d","leo"],
"¿Qué animales hay en el libro?":["6831eff297b7","eve"],
"¿Qué dice Carlos al final?":["885cf9880416","leo"],
"¿Qué dice Luis al final?":["a9def9aa62eb","leo"],
"¿Qué dice Mateo al final?":["d14b6950df83","leo"],
"¿Qué es esto?":["151e42d396b0","leo"],
"¿Qué hay aquí para Mateo?":["093f558dd461","leo"],
"¿Qué quiere Luis?":["e77c9099a372","leo"],
"¿Qué quiere comer Ana?":["d71bfc3398e8","leo"],
"¿Qué quiere hacer Ana?":["42df17422888","leo"],
"¿Qué tiempo hace hoy?":["3c140eef7b67","leo"],
"¿Qué tiene Mateo?":["92319942caf4","leo"],
"¿Tienes una mascota, Pablo?":["44839895e0f5","eve"],
"Él es Pablo.":["60d2ea48a391","leo"],
"Él es de Chile.":["0029b17ce93c","leo"],
"Él está cansado.":["02fc6175ce56","leo"],
"Él está en la playa.":["41e571ab5ae3","leo"],
"Él salta en el jardín.":["ff902a333e92","leo"],
"Él tiene diez años.":["e8da972049c5","leo"],
"Él tiene sed.":["a377bb5e6cee","leo"]}};
/* ---------- Spanish phrases and first grammar (P2-34, CURRICULUM S-gram) ----------
   ES_GRAM feeds the generators in src/js/34-gen-es.js ("P2-34 phrases and grammar" block). Code reads it only inside functions.
   This file also makes the five skills es_phrase, es_art, es_ser, es_gusta and es_sent (its name sorts before d-es.js, which is fine:
   it needs only SK, which the code files have made by now). Latin American Spanish, NFC, every word is one the child met in a unit.
   phrases  [spanish, english, hint]            level 1 of es_phrase: hear the phrase, pick the English meaning. The hint never holds the meaning
   qa       {t, q, en, ok:[...], h, no:[...]}   level 2: the question (q) and the replies that fit it (ok). Wrong replies are drawn from the
                                                ok lists of OTHER types, never from a type listed in `no` (a reply that could also fit); h = hint
   nouns    [spanish, english, picture, article, plural]   article el | la; the plural is the bare plural word (-s after a vowel, -es after a
                                                consonant). Level 1 of es_art uses only the nouns ending in -o or -a. Every noun has one article
   ser      {1:[...],2:[...],3:[...]}           [subject, person, rest, english]; person 1 yo, 2 tú, 3 él/ella/a noun, 6 they. Level 1 ser, 2 estar,
                                                3 tener. A subject fixes the verb form, so only one form fits
   likes    [article, noun, plural, picture, only]  only 'pl' (grapes: only the plural exists) or 'sg' (milk) or 'an' (an animal: liked in the
                                                plural only, "Me gustan los cerdos"; "Me gusta el cerdo" means "I like pork", R-01s) or ''
   sent     {1:[...],2:[...]}                   [sentence, classes, english]; classes per word: A article, D "mi", B noun that can be the subject,
                                                S pronoun, V verb, J adjective, P preposition, L place noun. The first word is capitalised and the
                                                last carries the dot, so the tiles have one right order (tools/test.js checks every permutation). R-01s: the tiles
                                                show the words in lower case and the dot after the last slot; el / la agree with
                                                their noun, so the order is still one. Level 1 uses ser with traits (alta,
                                                inteligente), never with a feeling, which es_ser 2 teaches with estar */
const ES_GRAM={
 phrases:[
  ['¿Cómo te llamas?','What is your name?','Ask this to find out who a new friend is.'],
  ['Me llamo Sofía.','My name is Sofía.','You say this when you tell someone who you are.'],
  ['¿Cómo estás?','How are you?','A friendly question you ask to find out how a person feels today.'],
  ['Estoy bien.','I am fine.','A good answer when a friend asks about your day.'],
  ['¿Cuántos años tienes?','How old are you?','Listen for the word años.'],
  ['Tengo ocho años.','I am eight years old.','It tells how many birthdays you have had. Listen for the number.'],
  ['¿Dónde está el baño?','Where is the bathroom?','Dónde asks about a place. Listen for the last word: it is a room in a house.'],
  ['Mucho gusto.','Nice to meet you.','You say this when you shake hands with someone new.'],
  ['De nada.','You are welcome.','People say this right after someone says gracias.'],
  ['Lo siento.','I am sorry.','You say this when you bump into someone or make a mistake.'],
  ['Hasta luego.','See you later.','You say this when you leave, because you will see the person again.'],
  ['¿Qué es esto?','What is this?','Point at something you do not know and ask about it. Qué is the question word.'],
  ['No entiendo.','I do not understand.','You say this when someone talks too fast and you feel lost.']],
 qa:[
  {t:'name',q:'¿Cómo te llamas?',en:'What is your name?',ok:['Me llamo Ana.','Me llamo Luis.','Me llamo Sofía.','Me llamo Carlos.'],no:['meet'],
   h:'The question asks for a name. Which reply gives one?'},
  {t:'how',q:'¿Cómo estás?',en:'How are you?',ok:['Estoy bien.','Estoy muy bien, gracias.','Estoy feliz.','Estoy triste.'],no:[],
   h:'The question asks how someone feels. Which reply tells a feeling?'},
  {t:'age',q:'¿Cuántos años tienes?',en:'How old are you?',ok:['Tengo seis años.','Tengo siete años.','Tengo ocho años.','Tengo nueve años.','Tengo diez años.'],no:[],
   h:'The question asks for a number of birthdays. Which reply has a number?'},
  {t:'where',q:'¿Dónde está el gato?',en:'Where is the cat?',ok:['Está en la casa.','Está en la mesa.','Está en la cocina.','Está en el jardín.'],no:[],
   h:'The question asks about a place. Which reply tells a place?'},
  {t:'where',q:'¿Dónde está mi libro?',en:'Where is my book?',ok:['Está en la casa.','Está en la mesa.','Está en la cocina.','Está en el jardín.'],no:[],
   h:'The question asks about a place. Which reply tells a place?'},
  {t:'what',q:'¿Qué es esto?',en:'What is this?',ok:['Es un libro.','Es un gato.','Es una mesa.','Es un lápiz.'],no:[],
   h:'The question asks what a thing is. Which reply names a thing?'},
  {t:'thanks',q:'Gracias.',en:'Thank you.',ok:['De nada.'],no:['meet'],
   h:'Someone is being thankful. What do you say back to be polite?'},
  {t:'meet',q:'Mucho gusto.',en:'Nice to meet you.',ok:['Mucho gusto.','Igualmente.'],no:['bye','name'],
   h:'Two people are meeting for the first time. What does the other person say?'},
  {t:'bye',q:'Hasta luego.',en:'See you later.',ok:['Adiós.','Hasta luego.'],no:['meet'],
   h:'It is time to leave. What does the other person say back?'}],
 nouns:[
  ['perro','dog','🐶','el','perros'],['gato','cat','🐱','el','gatos'],['pato','duck','🦆','el','patos'],['oso','bear','🐻','el','osos'],
  ['conejo','rabbit','🐰','el','conejos'],['cerdo','pig','🐷','el','cerdos'],['caballo','horse','🐴','el','caballos'],
  ['pájaro','bird','🐦','el','pájaros'],['libro','book','📖','el','libros'],['vestido','dress','👗','el','vestidos'],
  ['sombrero','hat','🎩','el','sombreros'],['zapato','shoe','👟','el','zapatos'],['huevo','egg','🥚','el','huevos'],
  ['queso','cheese','🧀','el','quesos'],['helado','ice cream','🍦','el','helados'],['plátano','banana','🍌','el','plátanos'],
  ['barco','ship','🚢','el','barcos'],['carro','car','🚗','el','carros'],['abuelo','grandpa','👴','el','abuelos'],['hermano','brother','👦','el','hermanos'],
  ['casa','house','🏠','la','casas'],['mesa','table','🍽','la','mesas'],['silla','chair','🪑','la','sillas'],['cama','bed','🛏','la','camas'],
  ['puerta','door','🚪','la','puertas'],['ventana','window','🪟','la','ventanas'],['manzana','apple','🍎','la','manzanas'],
  ['galleta','cookie','🍪','la','galletas'],['rana','frog','🐸','la','ranas'],['vaca','cow','🐄','la','vacas'],['mochila','backpack','🎒','la','mochilas'],
  ['camisa','shirt','👕','la','camisas'],['chamarra','jacket','🧥','la','chamarras'],['bicicleta','bicycle','🚲','la','bicicletas'],
  ['escuela','school','🏫','la','escuelas'],['tienda','store','🏪','la','tiendas'],['playa','beach','🏖','la','playas'],
  ['abuela','grandma','👵','la','abuelas'],['hermana','sister','👧','la','hermanas'],['oreja','ear','👂','la','orejas'],['pierna','leg','🦵','la','piernas'],
  ['papel','paper','📄','el','papeles'],['lápiz','pencil','✏','el','lápices'],['goma','eraser','🧽','la','gomas'],['tren','train','🚂','el','trenes'],
  ['avión','airplane','✈','el','aviones'],['camión','truck','🚚','el','camiones'],['autobús','bus','🚌','el','autobuses'],
  ['jardín','garden','🌻','el','jardines'],['hospital','hospital','🏥','el','hospitales'],['león','lion','🦁','el','leones'],
  ['pez','fish','🐟','el','peces'],['nariz','nose','👃','la','narices'],['diente','tooth','🦷','el','dientes'],['cohete','rocket','🚀','el','cohetes']],
 ser:{
  1:[['Yo',1,'Lucía','I am Lucía.'],['Tú',2,'Mateo','You are Mateo.'],['Ella',3,'Sofía','She is Sofía.'],['Él',3,'Pablo','He is Pablo.'],
     ['Yo',1,'de México','I am from Mexico.'],['Tú',2,'de Colombia','You are from Colombia.'],['Ella',3,'de Perú','She is from Peru.'],
     ['Él',3,'de Chile','He is from Chile.'],['Yo',1,'estudiante','I am a student.'],['Tú',2,'muy amable','You are very kind.'],
     ['Yo',1,'muy inteligente','I am very smart.'],['Mi perro',3,'grande','My dog is big.'],['Mi mamá',3,'doctora','My mom is a doctor.'],
     ['Mi papá',3,'alto','My dad is tall.'],['Mi hermana',3,'muy simpática','My sister is very nice.'],['La casa',3,'blanca','The house is white.'],
     ['El gato',3,'negro','The cat is black.'],['Tú',2,'de Texas','You are from Texas.']],
  2:[['Yo',1,'feliz','I am happy.'],['Tú',2,'triste','You are sad.'],['Ella',3,'enojada','She is angry.'],['Él',3,'cansado','He is tired.'],
     ['Yo',1,'bien','I am fine.'],['Tú',2,'bien','You are fine.'],['Mi mamá',3,'tranquila','My mom is calm.'],['Yo',1,'en la escuela','I am at school.'],
     ['Tú',2,'en el parque','You are at the park.'],['Ella',3,'en la cocina','She is in the kitchen.'],['Él',3,'en la playa','He is at the beach.'],
     ['El gato',3,'en la cama','The cat is on the bed.'],['Mi libro',3,'en la mochila','My book is in the backpack.'],
     ['Los niños',6,'felices','The children are happy.'],['Mis amigos',6,'en el parque','My friends are at the park.'],
     ['Las niñas',6,'en la escuela','The girls are at school.'],['Mis hermanas',6,'tristes','My sisters are sad.']],
  3:[['Yo',1,'hambre','I am hungry.'],['Yo',1,'sed','I am thirsty.'],['Tú',2,'frío','You are cold.'],['Tú',2,'calor','You are hot.'],
     ['Ella',3,'hambre','She is hungry.'],['Él',3,'sed','He is thirsty.'],['Mi mamá',3,'frío','My mom is cold.'],['Mi perro',3,'calor','My dog is hot.'],
     ['Yo',1,'ocho años','I am eight years old.'],['Tú',2,'nueve años','You are nine years old.'],['Mi hermano',3,'cinco años','My brother is five years old.'],
     ['Mi abuela',3,'setenta años','My grandma is seventy years old.'],['Ana',3,'siete años','Ana is seven years old.'],['Él',3,'diez años','He is ten years old.']]},
 likes:[
  ['la','manzana','manzanas','🍎',''],['el','plátano','plátanos','🍌',''],['la','galleta','galletas','🍪',''],['el','helado','helados','🍦',''],
  ['el','queso','quesos','🧀',''],['el','huevo','huevos','🥚',''],['el','pan','panes','🍞',''],['la','leche','','🥛','sg'],
  ['el','perro','perros','🐶','an'],['el','gato','gatos','🐱','an'],['el','pájaro','pájaros','🐦','an'],['el','pez','peces','🐟','an'],
  ['la','vaca','vacas','🐄','an'],['el','caballo','caballos','🐴','an'],['el','cerdo','cerdos','🐷','an'],['el','pato','patos','🦆','an'],
  ['el','oso','osos','🐻','an'],['el','conejo','conejos','🐰','an'],['el','león','leones','🦁','an'],['la','rana','ranas','🐸','an'],
  ['las','uvas','uvas','🍇','pl']],
 sent:{
  1:[['El gato es negro.','A B V J','The cat is black.'],['La casa es blanca.','A B V J','The house is white.'],['El perro es grande.','A B V J','The dog is big.'],
     ['La mesa es pequeña.','A B V J','The table is small.'],['Los zapatos son rojos.','A B V J','The shoes are red.'],['Las botas son negras.','A B V J','The boots are black.'],
     ['La camisa es azul.','A B V J','The shirt is blue.'],['El libro es nuevo.','A B V J','The book is new.'],['Mi mamá es alta.','D B V J','My mom is tall.'],
     ['Mi perro es rápido.','D B V J','My dog is fast.'],['Ella es alta.','S V J','She is tall.'],['Yo soy inteligente.','S V J','I am smart.'],
     ['Tú eres amable.','S V J','You are kind.'],['La rana es verde.','A B V J','The frog is green.'],['La bicicleta es roja.','A B V J','The bike is red.'],
     ['El sombrero es amarillo.','A B V J','The hat is yellow.'],['La silla es vieja.','A B V J','The chair is old.'],['El conejo es pequeño.','A B V J','The rabbit is small.'],
     ['El carro es nuevo.','A B V J','The car is new.'],['La leche es blanca.','A B V J','The milk is white.']],
  2:[['Yo como en la cocina.','S V P A L','I eat in the kitchen.'],['Yo duermo en mi cama.','S V P D L','I sleep in my bed.'],
     ['Mi papá lee en la sala.','D B V P A L','My dad reads in the living room.'],['El gato duerme en la cama.','A B V P A L','The cat sleeps on the bed.'],
     ['Ana juega en el parque.','B V P A L','Ana plays in the park.'],['Los niños juegan en el parque.','A B V P A L','The children play in the park.'],
     ['Yo leo en la escuela.','S V P A L','I read at school.'],['El perro corre en el jardín.','A B V P A L','The dog runs in the garden.'],
     ['Ella nada en la playa.','S V P A L','She swims at the beach.'],['Mi hermano come en la cocina.','D B V P A L','My brother eats in the kitchen.'],
     ['Yo juego en el parque.','S V P A L','I play in the park.'],['Nosotros caminamos por la calle.','S V P A L','We walk along the street.'],
     ['Mi mamá baila en la sala.','D B V P A L','My mom dances in the living room.'],['La maestra lee en clase.','A B V P L','The teacher reads in class.'],
     ['Los pájaros cantan en el jardín.','A B V P A L','The birds sing in the garden.'],['Yo nado en la playa.','S V P A L','I swim at the beach.'],
     ['Mi abuela duerme en la cama.','D B V P A L','My grandma sleeps in the bed.'],['Él salta en el jardín.','S V P A L','He jumps in the garden.']]}
};
// the five skills (the units are made by esReg in d-es.js)
Object.assign(SK,{
 es_phrase:{t:'Phrases',e:'🎤',area:'es',max:2,gen:lv=>genEsPhrase(lv)},
 es_art:{t:'El, La, Un, Una',e:'🔤',area:'es',max:2,gen:lv=>genEsArt(lv)},
 es_ser:{t:'Ser, Estar, Tener',e:'🧩',area:'es',max:3,gen:lv=>genEsSer(lv)},
 es_gusta:{t:'Me Gusta',e:'😊',area:'es',max:2,gen:lv=>genEsGusta(lv)},
 es_sent:{t:'Spanish Sentences',e:'🧱',area:'es',max:2,gen:lv=>genEsSent(lv)}});
/* ---------- Spanish mini dialogues (P2-35, CURRICULUM S-story) ----------
   ES_STORY feeds the generators in src/js/34-gen-es.js ("P2-35 mini dialogues" block) and makes the skill es_story (3 levels).
   Code reads it only inside functions. Latin American Spanish, NFC, built from words the child met in the Spanish worlds; the few
   words that are new are listed in `newWords` (tools/test.js checks every word of every line and question against the units, ES_GRAM
   and that list).
   people   name -> picture, for the "who" answers (the name is always shown under the picture too)
   dialogues  [{id, title, lines:[[speaker, text], ...], qs:[...]}]   title: a short English scene name for the panel header
   A question {t, line, en, es, k, a, d}
     t     who | what | where | how | reply
     line  0-based index of the line that holds the answer
     en    the question for level 1 (English);  es  the question for levels 2 and 3 (Spanish; no English next to it)
     a, d  the right answer and 3 to 5 wrong ones, each [spanish, english, picture, key?]. Picture: an emoji from tools/emoji-allow.txt,
           'n:8' (numeral) or 'c:#rrggbb' (colour swatch). Level 1 shows the English, level 2 the picture, level 3 the Spanish.
           key (default: the Spanish with punctuation and the small words en/un/una/el/la/los/las taken off; ' y ' splits it in two)
           is what must appear in the referenced line for the right answer, and in NO line of that kind for a wrong one
     who:  `k` is the exact phrase quoted in the question; `a` is the name of the speaker of `line`, and the other names are not
   Every question has one right answer, found in the line it points to. Hints are made in code and point at the line.
   Audit v195: no wrong answer shows the Hola Plaza picture of a word in the line (🙏 is gracias). */
const ES_STORY={
 newWords:['dice','quién','quiero','quieres','quiere','aquí','también','con','tu','para','tiempo','color','animal','animales','al','final','mascota','hacer'],
 people:{'Ana':'👧','Sofía':'👧','Lucía':'👧','Luis':'👦','Carlos':'👦','Mateo':'👦','Pablo':'👦','Mamá':'👩','Papá':'👨','Abuela':'👵','Abuelo':'👴','La maestra':'👩'},
 dialogues:[
  {id:'hola',title:'Hello, new friend',lines:[
    ['Ana','Hola. ¿Cómo te llamas?'],['Luis','Me llamo Luis. ¿Y tú?'],['Ana','Me llamo Ana. Mucho gusto.'],
    ['Luis','Igualmente. ¿Cómo estás?'],['Ana','Estoy bien, gracias.']],
   qs:[
    {t:'who',line:0,k:'¿Cómo te llamas?',en:'Who says “¿Cómo te llamas?”?',es:'¿Quién dice “¿Cómo te llamas?”?',a:['Ana'],d:['Luis','Sofía','Mateo']},
    {t:'reply',line:3,en:'Ana says it is nice to meet him. What does Luis answer?',es:'Ana dice “Mucho gusto”. ¿Qué dice Luis?',
     a:['Igualmente.','Same to you.','🙂'],d:[['De nada.','You are welcome.','🙏'],['Adiós.','Goodbye.','🚶'],['Lo siento.','I am sorry.','😢'],['Por favor.','Please.','🥺']]},
    {t:'how',line:4,en:'How is Ana?',es:'¿Cómo está Ana?',a:['bien','fine','🙂'],
     d:[['triste','sad','😢'],['enojada','angry','😠'],['asustada','scared','😨'],['cansada','tired','😴']]}]},
  {id:'manana',title:'Good morning',lines:[
    ['La maestra','Buenos días, Sofía.'],['Sofía','Buenos días, maestra.'],['La maestra','¿Cómo estás hoy?'],['Sofía','Estoy feliz. Hoy hace sol.']],
   qs:[
    {t:'how',line:3,en:'How is Sofía today?',es:'¿Cómo está Sofía hoy?',a:['feliz','happy','😊'],
     d:[['triste','sad','😢'],['enojada','angry','😠'],['asustada','scared','😨'],['cansada','tired','😴']]},
    {t:'what',line:3,en:'What is the weather today?',es:'¿Qué tiempo hace hoy?',a:['Hace sol.','It is sunny.','☀'],
     d:[['Llueve.','It is raining.','☔'],['Nieva.','It is snowing.','❄'],['Hace viento.','It is windy.','💨'],['Está nublado.','It is cloudy.','☁']]},
    {t:'who',line:2,k:'¿Cómo estás hoy?',en:'Who says “¿Cómo estás hoy?”?',es:'¿Quién dice “¿Cómo estás hoy?”?',a:['La maestra'],d:['Sofía','Ana','Carlos']}]},
  {id:'mercado',title:'At the market',lines:[
    ['Mamá','¡Qué grande es el mercado! ¿Qué quieres, Luis?'],['Luis','Quiero manzanas y queso, por favor.'],
    ['Mamá','Aquí están. ¿Quieres un helado?'],['Luis','Sí, gracias, mamá.']],
   qs:[
    {t:'where',line:0,en:'Where are Mamá and Luis?',es:'¿Dónde están Luis y mamá?',a:['en el mercado','at the market','🥕','mercado'],
     d:[['en la escuela','at school','🏫'],['en el parque','at the park','🌳'],['en la playa','at the beach','🏖'],['en la tienda','at the store','🏪']]},
    {t:'what',line:1,en:'What does Luis want?',es:'¿Qué quiere Luis?',a:['manzanas y queso','apples and cheese','🍎🧀'],
     d:[['galletas y leche','cookies and milk','🍪🥛'],['pan y huevos','bread and eggs','🍞🥚'],['plátanos y uvas','bananas and grapes','🍌🍇']]},
    {t:'reply',line:3,en:'Mamá asks if he wants some ice cream. What does Luis say?',es:'Mamá dice “¿Quieres un helado?”. ¿Qué dice Luis?',
     a:['Sí, gracias.','Yes, thank you.','👍'],d:[['No, gracias.','No, thank you.','👎'],['Adiós.','Goodbye.','🚶'],['Lo siento.','I am sorry.','😢']]}]},
  {id:'lapiz',title:'The lost pencil',lines:[
    ['Carlos','¿Dónde está mi lápiz?'],['Lucía','¿Está en la mesa?'],['Carlos','No, aquí no está.'],
    ['Lucía','¡Aquí está! Está en tu mochila.'],['Carlos','¡Gracias, Lucía!']],
   qs:[
    {t:'where',line:3,en:'Where is the pencil?',es:'¿Dónde está el lápiz?',a:['en la mochila','in the backpack','🎒','mochila'],
     d:[['en la mesa','on the table','🍽'],['en la silla','on the chair','🪑'],['en la cama','on the bed','🛏'],['en la puerta','at the door','🚪']]},
    {t:'who',line:1,k:'¿Está en la mesa?',en:'Who says “¿Está en la mesa?”?',es:'¿Quién dice “¿Está en la mesa?”?',a:['Lucía'],d:['Carlos','Mateo','Sofía']},
    {t:'reply',line:4,en:'What does Carlos say at the end?',es:'¿Qué dice Carlos al final?',a:['Gracias.','Thank you.','🙏'],
     d:[['Adiós.','Goodbye.','🚶'],['Lo siento.','I am sorry.','😢'],['No entiendo.','I do not understand.','❓'],['Hola.','Hello.','👋']]}]},
  {id:'parque',title:'A phone call from the park',lines:[
    ['Mateo','¡Hola, Pablo! ¿Dónde estás?'],['Pablo','Estoy en el parque con mi perro.'],['Mateo','¿Es grande tu perro?'],
    ['Pablo','No, es pequeño. Corre mucho.'],['Mateo','¡Yo también quiero jugar!']],
   qs:[
    {t:'where',line:1,en:'Where is Pablo?',es:'¿Dónde está Pablo?',a:['en el parque','at the park','🌳','parque'],
     d:[['en la casa','at home','🏠'],['en la escuela','at school','🏫'],['en la playa','at the beach','🏖'],['en la biblioteca','at the library','📚']]},
    {t:'how',line:3,en:'What is Pablo’s dog like?',es:'¿Cómo es el perro de Pablo?',a:['pequeño','small','🐜'],
     d:[['grande','big','🐘'],['lento','slow','🐢'],['viejo','old','👴'],['sucio','dirty','🗑']]},
    {t:'who',line:4,k:'quiero jugar',en:'Who says “Yo también quiero jugar”?',es:'¿Quién dice “Yo también quiero jugar”?',a:['Mateo'],d:['Pablo','Luis','Ana']}]},
  {id:'abuela',title:'At grandma’s house',lines:[
    ['Abuela','Hola, Ana. ¿Cómo estás?'],['Ana','Hola, abuela. Estoy cansada. Tengo sed.'],['Abuela','Aquí tienes agua. ¿Tienes hambre?'],
    ['Ana','Sí. Quiero pan y queso, por favor.']],
   qs:[
    {t:'how',line:1,en:'How is Ana?',es:'¿Cómo está Ana?',a:['cansada','tired','😴'],
     d:[['feliz','happy','😊'],['triste','sad','😢'],['enojada','angry','😠'],['asustada','scared','😨']]},
    {t:'what',line:3,en:'What does Ana want to eat?',es:'¿Qué quiere comer Ana?',a:['pan y queso','bread and cheese','🍞🧀'],
     d:[['galletas y leche','cookies and milk','🍪🥛'],['manzanas y uvas','apples and grapes','🍎🍇'],['huevos y plátanos','eggs and bananas','🥚🍌']]},
    {t:'who',line:2,k:'¿Tienes hambre?',en:'Who says “¿Tienes hambre?”?',es:'¿Quién dice “¿Tienes hambre?”?',a:['Abuela'],d:['Ana','Mamá','Papá']}]},
  {id:'mascotas',title:'Pets',lines:[
    ['Lucía','¿Tienes una mascota, Pablo?'],['Pablo','Sí, tengo un perro. Me gusta mucho.'],
    ['Lucía','Yo tengo un gato. Es negro y muy bonito.'],['Pablo','¡Me gustan los gatos!']],
   qs:[
    {t:'what',line:1,en:'What pet does Pablo have?',es:'¿Qué animal tiene Pablo?',a:['un perro','a dog','🐶','perro'],
     d:[['un gato','a cat','🐱'],['un pez','a fish','🐟'],['un pájaro','a bird','🐦'],['un conejo','a rabbit','🐰']]},
    {t:'what',line:2,en:'What color is Lucía’s cat?',es:'¿De qué color es el gato de Lucía?',a:['negro','black','c:#1c1917'],
     d:[['blanco','white','c:#ffffff'],['rojo','red','c:#ef4444'],['azul','blue','c:#3b82f6'],['verde','green','c:#22c55e']]},
    {t:'who',line:3,k:'Me gustan los gatos',en:'Who says “Me gustan los gatos”?',es:'¿Quién dice “Me gustan los gatos”?',a:['Pablo'],d:['Lucía','Ana','Mateo']}]},
  {id:'playa',title:'A hot day at the beach',lines:[
    ['Mateo','¡Qué calor! Estoy en la playa.'],['Ana','Yo también. Quiero nadar.'],['Mateo','Yo quiero helado. Tengo calor.'],
    ['Ana','¡Sí! Me gusta el helado.']],
   qs:[
    {t:'where',line:0,en:'Where is Mateo?',es:'¿Dónde está Mateo?',a:['en la playa','at the beach','🏖','playa'],
     d:[['en el parque','at the park','🌳'],['en la escuela','at school','🏫'],['en la tienda','at the store','🏪'],['en la casa','at home','🏠']]},
    {t:'what',line:1,en:'What does Ana want to do?',es:'¿Qué quiere hacer Ana?',a:['nadar','to swim','🏊'],
     d:[['correr','to run','🏃'],['dormir','to sleep','🛌'],['bailar','to dance','💃'],['leer','to read','📖']]},
    {t:'how',line:2,en:'How does Mateo feel?',es:'¿Qué tiene Mateo?',a:['Tiene calor.','He is hot.','🥵','tengo calor'],
     d:[['Tiene frío.','He is cold.','🥶','tengo frío'],['Tiene sed.','He is thirsty.','💧','tengo sed'],['Tiene hambre.','He is hungry.','🍕','tengo hambre']]}]},
  {id:'escuela',title:'Off to school',lines:[
    ['Papá','Son las ocho. ¿Tienes tu mochila?'],['Luis','Sí, papá. Mi mochila está aquí.'],
    ['Papá','¡Muy bien! El autobús está en la calle.'],['Luis','¡Adiós, papá! Hasta luego.']],
   qs:[
    {t:'who',line:0,k:'¿Tienes tu mochila?',en:'Who says “¿Tienes tu mochila?”?',es:'¿Quién dice “¿Tienes tu mochila?”?',a:['Papá'],d:['Luis','Mamá','La maestra']},
    {t:'where',line:2,en:'Where is the bus?',es:'¿Dónde está el autobús?',a:['en la calle','in the street','🛣','calle'],
     d:[['en el parque','at the park','🌳'],['en la playa','at the beach','🏖'],['en la escuela','at school','🏫'],['en el jardín','in the garden','🌻']]},
    {t:'reply',line:3,en:'What does Luis say at the end?',es:'¿Qué dice Luis al final?',a:['Hasta luego.','See you later.','🚶'],
     d:[['Buenos días.','Good morning.','🌅'],['Buenas noches.','Good night.','🌙'],['Mucho gusto.','Nice to meet you.','🙂'],['Gracias.','Thank you.','🙏']]}]},
  {id:'anos',title:'How old are you?',lines:[
    ['Abuelo','¿Cuántos años tienes, Sofía?'],['Sofía','Tengo ocho años. ¿Y tú, abuelo?'],
    ['Abuelo','Yo tengo setenta años. ¡Soy muy viejo!'],['Sofía','No, abuelo. ¡Eres muy rápido!']],
   qs:[
    {t:'what',line:1,en:'How old is Sofía?',es:'¿Cuántos años tiene Sofía?',a:['ocho','eight','n:8'],
     d:[['siete','seven','n:7'],['nueve','nine','n:9'],['diez','ten','n:10'],['seis','six','n:6']]},
    {t:'what',line:2,en:'How old is Grandpa?',es:'¿Cuántos años tiene el abuelo?',a:['setenta','seventy','n:70'],
     d:[['sesenta','sixty','n:60'],['ochenta','eighty','n:80'],['cincuenta','fifty','n:50'],['noventa','ninety','n:90']]},
    {t:'who',line:3,k:'Eres muy rápido',en:'Who says “Eres muy rápido”?',es:'¿Quién dice “Eres muy rápido”?',a:['Sofía'],d:['Abuelo','Mamá','Luis']}]},
  {id:'noche',title:'Good night',lines:[
    ['Mamá','Buenas noches, Mateo. ¿Estás cansado?'],['Mateo','Sí, mamá. Y tengo sed.'],['Mamá','Aquí está la leche.'],
    ['Mateo','Gracias. Buenas noches, mamá.']],
   qs:[
    {t:'how',line:1,en:'How does Mateo feel?',es:'¿Qué tiene Mateo?',a:['Tiene sed.','He is thirsty.','💧','tengo sed'],
     d:[['Tiene hambre.','He is hungry.','🍕','tengo hambre'],['Tiene frío.','He is cold.','🥶','tengo frío'],['Tiene calor.','He is hot.','🥵','tengo calor']]},
    {t:'what',line:2,en:'What is here for Mateo?',es:'¿Qué hay aquí para Mateo?',a:['la leche','the milk','🥛','leche'],
     d:[['el pan','the bread','🍞'],['el helado','the ice cream','🍦'],['las galletas','the cookies','🍪'],['el queso','the cheese','🧀']]},
    {t:'reply',line:3,en:'What does Mateo say at the end?',es:'¿Qué dice Mateo al final?',a:['Buenas noches.','Good night.','🌙'],
     d:[['Buenos días.','Good morning.','🌅'],['Hola.','Hello.','👋'],['Lo siento.','I am sorry.','😢']]}]},
  {id:'biblioteca',title:'At the library',lines:[
    ['Sofía','¡Hola, Carlos! ¿Estás en la biblioteca?'],['Carlos','Sí, leo un libro. ¡Me gusta mucho!'],
    ['Sofía','¿Qué animales hay en el libro?'],['Carlos','Hay un león y un oso.'],['Sofía','¡Qué bonito!']],
   qs:[
    {t:'where',line:0,en:'Where is Carlos?',es:'¿Dónde está Carlos?',a:['en la biblioteca','in the library','📚','biblioteca'],
     d:[['en la tienda','at the store','🏪'],['en el cine','at the movies','🎬'],['en el banco','at the bank','🏦'],['en el hospital','at the hospital','🏥']]},
    {t:'what',line:3,en:'Which animals are in the book?',es:'¿Qué animales hay en el libro?',a:['un león y un oso','a lion and a bear','🦁🐻'],
     d:[['un perro y un gato','a dog and a cat','🐶🐱'],['una rana y un pato','a frog and a duck','🐸🦆'],['un caballo y una vaca','a horse and a cow','🐴🐄'],
        ['un pez y un pájaro','a fish and a bird','🐟🐦']]},
    {t:'who',line:1,k:'leo un libro',en:'Who says “Leo un libro”?',es:'¿Quién dice “Leo un libro”?',a:['Carlos'],d:['Sofía','Pablo','Lucía']}]}
 ]
};
// the skill (the generators are in 34-gen-es.js, "P2-35 mini dialogues"); a round is two dialogues, all their questions in order
Object.assign(SK,{
 es_story:{t:'Stories',e:'🎙',area:'es',max:3,gen:lv=>genEsStory(lv),round:lv=>esStoryRound(lv)}});
/* ---------- Spanish unit data (P2-30, CURRICULUM S-frame) ----------
   ES_UNITS is the one place Spanish vocabulary lives. A unit is
     {id, t, e, theme, items:[...], cap?, spell?, l1?, mix?}
   id     skill id without the prefix: unit 'house' is skill 'es_house' (esReg makes the skill when 38-skills.js has none)
   t, e   skill title and emoji;  theme  what the words have in common (for authors and tests)
   cap    1: show the English under each picture (words whose picture alone is not enough, like greetings); or a list of the words
          that get the English (R-01s: weather, where only the temperature pictures need it)
   confuse  R-01s: pairs of words never offered together in one question, because their pictures or meanings overlap (two right
          answers by picture or by ear: hace sol / hace calor). tools/test.js scans every Spanish skill for such pairs
          (audit v195: the storm drawing has rain and a cloud: hay tormenta never with llueve or está nublado)
   spell  1: the unit has level 3 (hear it, spell it); the skill gets max 3; its words must be single a-z/ñáéíóúü words of 12 letters or fewer
   l1     N: level 1 draws only from the first N items (level 2 uses them all), for units whose later items are the harder ones (big numbers, time; RELA-YOUNG: units grown at the end)
   mix    1: the unit is drawn into the es_mix "Big Review" (the first 8 units are; later units are not unless a chunk says so)
   An item is [spanish, english, picture, article, art, say]
   spanish  the bare word, NFC, lowercase (la casa -> 'casa'); level 3 asks for exactly this. A feeling shows both forms
            ('cansado / cansada', said 'cansado, cansada'; R-01s)
   english  the gloss
   picture  emoji from tools/emoji-allow.txt, or 'c:#rrggbb' (colour swatch), 'n:12' (numeral), or 'k:3:30' (analogue clock showing 3:30)
   article  'el' | 'la' | 'los' | 'las' | '' ; shown in front of the word in levels 1 and 2 ('la casa'), and as a clue in level 3.
            Every noun has one, from the first unit on (R-01s: animals, food, body and family too; 'el agua', 'la mano')
   art      optional art name for picFor(art, picture): the drawing when ART has it, else the emoji
   say      optional text to speak when it differs from the shown word
   Code reads ES_UNITS and SPN only inside functions. The level 3 stop is added to the world by id (CURRICULUM 2.3). */
const ES_UNITS=[
 {id:'greet',t:'Hello & Thank You',e:'👋',theme:'Hello and thank you',mix:1,cap:1,items:[
  ['hola','Hello','👋',''],
  ['adiós','Goodbye','🚶',''],
  ['gracias','Thank you','🙏',''],
  ['por favor','Please','🥺',''],
  ['buenos días','Good morning','🌅',''],
  ['buenas noches','Good night','🌙','','moon'],
  ['sí','Yes','👍',''],
  ['no','No','👎','']]},
 {id:'color',t:'Colors',e:'🎨',theme:'Colors',mix:1,items:[
  ['rojo','red','c:#ef4444',''],
  ['azul','blue','c:#3b82f6',''],
  ['verde','green','c:#22c55e',''],
  ['amarillo','yellow','c:#facc15',''],
  ['naranja','orange','c:#f97316',''],
  ['morado','purple','c:#a855f7',''],
  ['rosa','pink','c:#f9a8d4',''],
  ['negro','black','c:#1c1917',''],
  ['blanco','white','c:#ffffff',''],
  ['café','brown','c:#92400e','']]},
 {id:'num',t:'Numbers 1–10',e:'🔟',theme:'Numbers 1 to 10',mix:1,items:[
  ['uno','one','n:1',''],
  ['dos','two','n:2',''],
  ['tres','three','n:3',''],
  ['cuatro','four','n:4',''],
  ['cinco','five','n:5',''],
  ['seis','six','n:6',''],
  ['siete','seven','n:7',''],
  ['ocho','eight','n:8',''],
  ['nueve','nine','n:9',''],
  ['diez','ten','n:10','']]},
 {id:'teen',t:'Numbers 11–20',e:'2️⃣',theme:'Numbers 11 to 20',mix:1,items:[
  ['once','eleven','n:11',''],
  ['doce','twelve','n:12',''],
  ['trece','thirteen','n:13',''],
  ['catorce','fourteen','n:14',''],
  ['quince','fifteen','n:15',''],
  ['dieciséis','sixteen','n:16',''],
  ['diecisiete','seventeen','n:17',''],
  ['dieciocho','eighteen','n:18',''],
  ['diecinueve','nineteen','n:19',''],
  ['veinte','twenty','n:20','']]},
 {id:'animal',t:'Animals',e:'🐶',theme:'Animals',mix:1,l1:12,items:[
  ['perro','dog','🐶','el','dog'],
  ['gato','cat','🐱','el','cat'],
  ['pájaro','bird','🐦','el','bird'],
  ['pez','fish','🐟','el','fish'],
  ['vaca','cow','🐄','la','cow'],
  ['caballo','horse','🐴','el','horse'],
  ['cerdo','pig','🐷','el','pig'],
  ['pato','duck','🦆','el','duck'],
  ['oso','bear','🐻','el','bear'],
  ['conejo','rabbit','🐰','el','rabbit'],
  ['león','lion','🦁','el','lion'],
  ['rana','frog','🐸','la','frog']]},
 {id:'food',t:'Food',e:'🍎',theme:'Food',mix:1,l1:10,items:[
  ['manzana','apple','🍎','la','apple'],
  ['plátano','banana','🍌','el','banana'],
  ['leche','milk','🥛','la','milk'],
  ['pan','bread','🍞','el','bread'],
  ['agua','water','💧','el','water'],
  ['queso','cheese','🧀','el','cheese'],
  ['huevo','egg','🥚','el','egg'],
  ['helado','ice cream','🍦','el','icecream'],
  ['galleta','cookie','🍪','la','cookie'],
  ['uvas','grapes','🍇','las','grapes']]},
 {id:'body',t:'My Body',e:'👃',theme:'The body',mix:1,items:[
  ['ojos','eyes','👀','los'],
  ['nariz','nose','👃','la','nose'],
  ['boca','mouth','👄','la','mouth'],
  ['oreja','ear','👂','la','ear'],
  ['mano','hand','✋','la','hand'],
  ['pie','foot','🦶','el','foot'],
  ['pierna','leg','🦵','la'],
  ['diente','tooth','🦷','el','tooth']]},
 {id:'family',t:'Family',e:'👪',theme:'Family',mix:1,items:[
  ['mamá','mom','👩','la'],
  ['papá','dad','👨','el'],
  ['hermano','brother','👦','el'],
  ['hermana','sister','👧','la'],
  ['abuela','grandma','👵','la'],
  ['abuelo','grandpa','👴','el'],
  ['bebé','baby','👶','el']]},
 {id:'house',t:'House',e:'🏠',theme:'The house',spell:1,items:[
  ['casa','house','🏠','la','house'],
  ['puerta','door','🚪','la','door'],
  ['ventana','window','🪟','la','window'],
  ['mesa','table','🍽','la','table'],
  ['silla','chair','🪑','la','chair'],
  ['cama','bed','🛏','la','bed'],
  ['cocina','kitchen','🍳','la'],
  ['baño','bathroom','🛁','el','tub'],
  ['jardín','garden','🌻','el','sunflower'],
  ['lámpara','lamp','💡','la','lamp'],
  ['sala','living room','🛋','la','sofa']]},
 {id:'clothes',t:'Clothes',e:'👕',theme:'Clothes',spell:1,items:[
  ['camisa','shirt','👕','la','shirt'],
  ['pantalones','pants','👖','los','pants'],
  ['vestido','dress','👗','el','dress'],
  ['zapatos','shoes','👟','los','shoes'],
  ['sombrero','hat','🎩','el','hat'],
  ['chamarra','jacket','🧥','la','coat'],
  ['calcetines','socks','🧦','los','sock'],
  ['gorra','cap','🧢','la','cap'],
  ['botas','boots','👢','las','boots'],
  ['corbata','tie','👔','la','tie']]},
 {id:'school',t:'School',e:'🎒',theme:'School',spell:1,items:[
  ['libro','book','📖','el','book'],
  ['lápiz','pencil','✏','el','pencil'],
  ['mochila','backpack','🎒','la','backpack'],
  ['papel','paper','📄','el','paper'],
  ['maestra','teacher (woman)','👩','la'],
  ['maestro','teacher (man)','👨','el'],
  ['escuela','school','🏫','la','school'],
  ['clase','class','🔔','la','bell'],
  ['tijeras','scissors','✂','las','scissors'],
  ['goma','eraser','🧽','la','eraser']]},
 {id:'feel',t:'Feelings',e:'😊',l1:9,theme:'Feelings (both forms: cansado for a boy, cansada for a girl)',
  confuse:[['feliz','tranquilo / tranquila'],['feliz','emocionado / emocionada']],items:[
  ['feliz','happy','😊',''],
  ['triste','sad','😢',''],
  ['enojado / enojada','angry','😠','','','enojado, enojada'],
  ['cansado / cansada','tired','😴','','','cansado, cansada'],
  ['asustado / asustada','scared','😨','','','asustado, asustada'],
  ['enfermo / enferma','sick','🤒','','','enfermo, enferma'],
  ['emocionado / emocionada','excited','🥳','','','emocionado, emocionada'],
  ['tranquilo / tranquila','calm','😌','','','tranquilo, tranquila'],
  ['sorprendido / sorprendida','surprised','😮','','','sorprendido, sorprendida']]},
 {id:'days',t:'Days of the Week',e:'📅',theme:'Days of the week, today, tomorrow, yesterday',cap:1,items:[
  ['lunes','Monday','📅','','week-mon'],
  ['martes','Tuesday','📅','','week-tue'],
  ['miércoles','Wednesday','📅','','week-wed'],
  ['jueves','Thursday','📅','','week-thu'],
  ['viernes','Friday','📅','','week-fri'],
  ['sábado','Saturday','📅','','week-sat'],
  ['domingo','Sunday','📅','','week-sun'],
  ['hoy','today','📌','','day-today'],
  ['mañana','tomorrow','🌅','','day-tomorrow'],
  ['ayer','yesterday','◀','','day-yesterday']]},
 {id:'months',t:'Months & Seasons',e:'📆',theme:'Months and seasons',cap:1,items:[
  ['enero','January','📆','','month-jan'],
  ['febrero','February','📆','','month-feb'],
  ['marzo','March','📆','','month-mar'],
  ['abril','April','📆','','month-apr'],
  ['mayo','May','📆','','month-may'],
  ['junio','June','📆','','month-jun'],
  ['julio','July','📆','','month-jul'],
  ['agosto','August','📆','','month-aug'],
  ['septiembre','September','📆','','month-sep'],
  ['octubre','October','📆','','month-oct'],
  ['noviembre','November','📆','','month-nov'],
  ['diciembre','December','📆','','month-dec'],
  ['primavera','spring','🌸','la'],
  ['verano','summer','🏖','el'],
  ['otoño','fall','🍂','el'],
  ['invierno','winter','⛄','el','snowman']]},
 {id:'weather',t:'Weather',e:'☀',l1:10,theme:'Weather',cap:['hace calor','hace frío','hace fresco'],
  confuse:[['hace sol','hace calor'],['nieva','hace frío'],['hace fresco','hace viento'],['llueve','hay tormenta'],['está nublado','hay tormenta']],items:[
  ['hace sol','it is sunny','☀','','sun'],
  ['hace calor','it is hot','🥵',''],
  ['hace frío','it is cold','🥶',''],
  ['hace viento','it is windy','💨',''],
  ['llueve','it is raining','☔','','umbrella'],
  ['nieva','it is snowing','❄','','snowflake'],
  ['está nublado','it is cloudy','☁','','cloud'],
  ['hace fresco','it is cool','🍃','','leaf'],
  ['hay tormenta','there is a storm','⚡','','storm'],
  ['arco iris','rainbow','🌈','el','rainbow']]},
 {id:'big',t:'Numbers to 100',e:'💯',theme:'Tens to 100, then any number 21 to 99',l1:8,items:[
  ['treinta','thirty','n:30',''],
  ['cuarenta','forty','n:40',''],
  ['cincuenta','fifty','n:50',''],
  ['sesenta','sixty','n:60',''],
  ['setenta','seventy','n:70',''],
  ['ochenta','eighty','n:80',''],
  ['noventa','ninety','n:90',''],
  ['cien','one hundred','n:100',''],
  ['veintiuno','twenty-one','n:21',''],
  ['veintitrés','twenty-three','n:23',''],
  ['veintisiete','twenty-seven','n:27',''],
  ['treinta y cinco','thirty-five','n:35',''],
  ['cuarenta y dos','forty-two','n:42',''],
  ['cincuenta y ocho','fifty-eight','n:58',''],
  ['sesenta y uno','sixty-one','n:61',''],
  ['setenta y cuatro','seventy-four','n:74',''],
  ['ochenta y nueve','eighty-nine','n:89',''],
  ['noventa y nueve','ninety-nine','n:99','']]},
 {id:'time',t:'Telling Time',e:'⏰',theme:'The time on the hour, half past and quarter past',l1:12,items:[
  ['es la una','1:00','k:1:00',''],
  ['son las dos','2:00','k:2:00',''],
  ['son las tres','3:00','k:3:00',''],
  ['son las cuatro','4:00','k:4:00',''],
  ['son las cinco','5:00','k:5:00',''],
  ['son las seis','6:00','k:6:00',''],
  ['son las siete','7:00','k:7:00',''],
  ['son las ocho','8:00','k:8:00',''],
  ['son las nueve','9:00','k:9:00',''],
  ['son las diez','10:00','k:10:00',''],
  ['son las once','11:00','k:11:00',''],
  ['son las doce','12:00','k:12:00',''],
  ['es la una y media','1:30','k:1:30',''],
  ['son las tres y media','3:30','k:3:30',''],
  ['son las seis y media','6:30','k:6:30',''],
  ['son las ocho y media','8:30','k:8:30',''],
  ['son las dos y cuarto','2:15','k:2:15',''],
  ['son las cuatro y cuarto','4:15','k:4:15',''],
  ['son las siete y cuarto','7:15','k:7:15',''],
  ['son las diez y cuarto','10:15','k:10:15','']]},
 {id:'place',t:'Places in Town',e:'🏙',theme:'Places in town',cap:1,items:[
  ['parque','park','🌳','el','tree'],
  ['tienda','store','🏪','la'],
  ['biblioteca','library','📚','la','books'],
  ['hospital','hospital','🏥','el'],
  ['playa','beach','🏖','la','beach'],
  ['restaurante','restaurant','🍽','el','dish'],
  ['iglesia','church','⛪','la','church'],
  ['mercado','market','🥕','el'],
  ['calle','street','🛣','la','road'],
  ['banco','bank','🏦','el'],
  ['cine','movie theater','🎬','el']]},
 {id:'trans',t:'Transport',e:'🚌',theme:'Ways to travel',confuse:[['camión','autobús']],items:[
  ['carro','car','🚗','el','car'],
  ['autobús','bus','🚌','el','bus'],
  ['tren','train','🚂','el','train'],
  ['avión','airplane','✈','el','plane'],
  ['bicicleta','bicycle','🚲','la','bike'],
  ['barco','ship','🚢','el','ship'],
  ['camión','truck (in Mexico, also a bus)','🚚','el','truck'],
  ['moto','motorcycle','🏍','la','motorcycle'],
  ['helicóptero','helicopter','🚁','el','helicopter'],
  ['cohete','rocket','🚀','el','rocket']]},
 {id:'verb',t:'Action Words',e:'🏃',theme:'Action verbs (infinitives)',cap:1,items:[
  ['correr','to run','🏃',''],
  ['saltar','to jump','🦘',''],
  ['comer','to eat','🍕','','pizza'],
  ['beber','to drink','🥤',''],
  ['dormir','to sleep','🛌',''],
  ['leer','to read','📖','','book'],
  ['escribir','to write','✏','','pencil'],
  ['jugar','to play','🎮','','gamepad'],
  ['cantar','to sing','🎤',''],
  ['bailar','to dance','💃',''],
  ['nadar','to swim','🏊',''],
  ['caminar','to walk','🚶','']]},
 {id:'adj',t:'Opposites',e:'🐘',theme:'Adjectives, masculine singular, as opposite pairs',cap:1,items:[
  ['grande','big','🐘','','elephant'],
  ['pequeño','small','🐜',''],
  ['alto','tall','🦒','','giraffe'],
  ['bajo','short','⬇',''],
  ['rápido','fast','🏎',''],
  ['lento','slow','🐢','','turtle'],
  ['nuevo','new','🆕',''],
  ['viejo','old','👴',''],
  ['caliente','hot','🔥',''],
  ['frío','cold','🧊',''],
  ['bonito','pretty','🌸','','flower'],
  ['limpio','clean','🧼','','soap'],
  ['sucio','dirty','🗑','']]},
];
const SPN={};ES_UNITS.forEach(u=>{SPN[u.id]=u.items}); // old name: unit id -> items (balloons, speed race, learn screen)
ES_UNITS.forEach(esReg);
/* ---------- grammar, levels 1-9 (P2-20, P2-21, CURRICULUM E-gram) ---------- */
/* BANK.gram: bank skill `gram`, items in the format of CURRICULUM section 8 (engine: 37-bank.js). P2-21 adds levels 6-9 to the same bank. Every item has exactly one right answer; wrong answers are the common real mistakes. The bank
   validator compares answers without regard to capitals, so a wrong "missing capital" sentence also differs in its end mark.
   GR(lv, topic, hint, form, rows) turns rows into items; the hint teaches the method and never holds the answer:
     choice/wide rows:  [q, answer, wrong, wrong, (wrong)]        tap rows:  [q, sentence, answer]
   Level sizes: 1: 52, 2: 60, 3: 46, 4: 51, 5: 46, 6: LV6, 7: LV7, 8: LV8, 9: LV9.
   A label is the question plus the answer and must stay under 60 characters, so questions and answers are short. */
const GR=(lv,topic,hint,form,rows)=>rows.map(r=>form=='tap'
  ?{lv,topic,hint,form,q:r[0],sent:r[1],a:r[2],say:r[0]+' '+r[1]}
  :{lv,topic,hint,form,q:r[0],a:r[1],d:r.slice(2)});
BANK.gram=[].concat(
// ---- level 1: capital letters and end marks (grade 1) ----
GR(1,'caps','Check three things: a capital letter to start, capitals for names and the word I, and the right end mark.','wide',[
 ['Which sentence is correct?','The cat sat on the mat.','the cat sat on the mat','The cat sat on the mat?'],
 ['Which sentence is correct?','My dog likes to run.','my dog likes to run','My dog likes to run?'],
 ['Which sentence is correct?','We went to the park.','we went to the park','We went to the park?'],
 ['Which sentence is correct?','I have a red ball.','i have a red ball','I have a red ball?'],
 ['Which sentence is correct?','Dad made soup for dinner.','dad made soup for dinner','Dad made soup for dinner?'],
 ['Which sentence is correct?','The sun is hot today.','the sun is hot today','The sun is hot today?'],
 ['Which sentence is correct?','Mia can ride a bike.','mia can ride a bike','Mia can ride a bike?'],
 ['Which sentence is correct?','Where is my hat?','where is my hat','Where is my hat.'],
 ['Which sentence is correct?','Can we play outside?','can we play outside.','Can we play outside'],
 ['Which sentence is correct?','What is your name?','what is your name','What is your name.'],
 ['Which sentence is correct?','Who is at the door?','who is at the door.','Who is at the door'],
 ['Which sentence is correct?','Do you like apples?','do you like apples','Do you like apples.'],
 ['Which sentence is correct?','We had fun at the beach.','we had fun at the beach','We had fun at the beach?'],
 ['Which sentence is correct?','The bird sings in the tree.','the bird sings in the tree?','The bird sings in the tree'],
 ['Which sentence is correct?','Tom and I play ball.','tom and i play ball','Tom and I play ball?'],
 ['Which sentence is correct?','Today is Monday.','today is Monday','Today is Monday?'],
 ['Which sentence is correct?','Look at that big rainbow!','look at that big rainbow','Look at that big rainbow?'],
 ['Which sentence is correct?','Wow, that was fun!','wow, that was fun','Wow, that was fun?'],
 ['Which sentence is correct?','Our class has a pet fish.','our class has a pet fish','Our class has a pet fish?'],
 ['Which sentence is correct?','Ben has a new puppy.','ben has a new puppy','Ben has a new puppy?']]),
GR(1,'endmarks','A telling sentence ends with a period. A question ends with a question mark. A big feeling ends with an exclamation mark.','choice',[
 ...['The cat is on the mat','I like to read books','We eat lunch at noon','The moon is round','My sister has a kite','Birds can fly','The bus is yellow','Dad cooks dinner']
   .map(s=>['Which end mark? '+s+' ___','.','?','!']),
 ...['Where is my hat','Can you help me','What time is it','Who is that','Is it raining','How old are you','Why is the sky blue','Do you have a pencil']
   .map(s=>['Which end mark? '+s+' ___','?','.','!']),
 ...['Wow, I won the race','Hooray, it is my birthday','Ouch, that is hot','Yay, we are going to the zoo','Look out, a big bee','Oh no, I dropped my snack','Wow, what a big dog','Hooray, the sun is out']
   .map(s=>['Which end mark? '+s+' ___','!','.','?'])]),
GR(1,'caps','Names of people, the days of the week and the word I start with a capital letter. Look for one written small.','tap',[
 ['Tap the word that needs a capital letter.','The girl is mia.','mia'],
 ['Tap the word that needs a capital letter.','My friend ben runs.','ben'],
 ['Tap the word that needs a capital letter.','We go on monday.','monday'],
 ['Tap the word that needs a capital letter.','Today is friday.','friday'],
 ['Tap the word that needs a capital letter.','My cat is luna.','luna'],
 ['Tap the word that needs a capital letter.','Then i went home.','i'],
 ['Tap the word that needs a capital letter.','We saw sam.','sam'],
 ['Tap the word that needs a capital letter.','Her name is ana.','ana']]),
// ---- level 2: nouns, verbs, adjectives (grade 2) ----
(()=>{
  // [sentence, noun, verb, adjective]: each sentence has exactly one of each, and no word is used twice
  // R-01r: sentences of several shapes (at most 4 words to tap), so the noun, verb and adjective each sit in every place and the
  // position of a word never gives the answer: The tiny frog hops. / Happy puppies bark. / I like sweet apples. / Kick the red ball.
  const S=[['The tiny frog hops.','frog','hops','tiny'],['Happy puppies bark.','puppies','bark','Happy'],['She hugs soft kittens.','kittens','hugs','soft'],
    ['They climb tall trees.','trees','climb','tall'],['A sleepy bear yawns.','bear','yawns','sleepy'],['I like sweet apples.','apples','like','sweet'],
    ['Kick the red ball.','ball','Kick','red'],['The cold wind blows.','wind','blows','cold'],['You found pretty shells.','shells','found','pretty'],
    ['Brave firefighters help.','firefighters','help','Brave'],['Lemons taste sour.','Lemons','taste','sour'],['We sing funny songs.','songs','sing','funny'],
    ['Her little sister laughs.','sister','laughs','little'],['They ride big bikes.','bikes','ride','big'],['The busy bee buzzes.','bee','buzzes','busy'],
    ['Shiny fish swim.','fish','swim','Shiny']];
  const HN='A noun names a person, place or thing. Which word names something you could point to?';
  const HV='A verb is an action word. Which word tells what someone or something does?';
  const HA='An adjective describes a noun. Which word tells what kind or how it looks?';
  return [].concat(
    GR(2,'noun',HN,'tap',S.map(s=>['Tap the noun.',s[0],s[1]])),
    GR(2,'verb',HV,'tap',S.map(s=>['Tap the verb.',s[0],s[2]])),
    GR(2,'adjective',HA,'tap',S.map(s=>['Tap the adjective.',s[0],s[3]])),
    GR(2,'noun',HN,'choice',[
      ['Which word is a noun?','tiger','eat','happy'],['Which word is a noun?','window','sing','tiny'],
      ['Which word is a noun?','banana','hop','loud'],['Which word is a noun?','bridge','throw','soft']]),
    GR(2,'verb',HV,'choice',[
      ['Which word is a verb?','sing','table','tall'],['Which word is a verb?','hop','apple','shiny'],
      ['Which word is a verb?','eat','pencil','brave'],['Which word is a verb?','throw','garden','sleepy']]),
    GR(2,'adjective',HA,'choice',[
      ['Which word is an adjective?','happy','farmer','hop'],['Which word is an adjective?','soft','pencil','throw'],
      ['Which word is an adjective?','loud','window','eat'],['Which word is an adjective?','funny','garden','sing']]));
})(),
// ---- level 3: plurals (grades 2-3) ----
(()=>{
  const P=(hint,rows)=>GR(3,'plurals',hint,'choice',rows.map(r=>['One '+r[0]+', two ___.',r[1],...r.slice(2)]));
  return [].concat(
    P('Most words just add s to mean more than one. Say it out loud.',[['cat','cats','cat','cates'],['dog','dogs','dog','doges'],
      ['book','books','book','bookes'],['tree','trees','tree','treees'],['star','stars','star','stares'],['pig','pigs','pig','piges'],
      ['cup','cups','cup','cupes'],['bed','beds','bed','bedes'],['ball','balls','ball','balles'],['duck','ducks','duck','duckes']]),
    P('Words that end in x, s, sh or ch add es. Say each choice out loud and listen.',[['box','boxes','boxs','boxies'],['bus','buses','buss','busies'],
      ['dish','dishes','dishs','dishies'],['watch','watches','watchs','watchies'],['fox','foxes','foxs','foxies'],
      ['glass','glasses','glasss','glassies'],['brush','brushes','brushs','brushies'],['bench','benches','benchs','benchies'],
      ['peach','peaches','peachs','peachies'],['dress','dresses','dresss','dressies']]),
    P('When a word ends in a consonant and y, change the y to i and add es.',[['baby','babies','babys','babyes'],['puppy','puppies','puppys','puppyes'],
      ['berry','berries','berrys','berryes'],['city','cities','citys','cityes'],['fly','flies','flys','flyes'],['story','stories','storys','storyes'],
      ['lady','ladies','ladys','ladyes'],['penny','pennies','pennys','pennyes'],['family','families','familys','familyes']]),
    P('Some words that end in f or fe change to ves. Say each choice out loud.',[['leaf','leaves','leafs','leafes'],['wolf','wolves','wolfs','wolfes'],
      ['shelf','shelves','shelfs','shelfes'],['knife','knives','knifes','knifs'],['loaf','loaves','loafs','loafes'],['calf','calves','calfs','calfes'],
      ['wife','wives','wifes','wifs'],['life','lives','lifes','lifs']]),
    P('Some words change in a special way. Say the sentence out loud: which one sounds right?',[['man','men','mans','mens'],['woman','women','womans','womens'],
      ['foot','feet','foots','feets'],['mouse','mice','mouses','mices'],['child','children','childs','childrens'],['tooth','teeth','tooths','teeths'],
      ['goose','geese','gooses','geeses'],['sheep','sheep','sheeps','sheepes'],['ox','oxen','oxes','oxens']]));
})(),
// ---- level 4: verb tense (grade 3) ----
GR(4,'tense','Words like yesterday and last night mean it already happened. Many past words end in ed. Which verb fits the clue?','choice',[
 ['Yesterday, the dog ___ in the yard.','played','play','will play'],['Last week, we ___ a big cake.','baked','bake','will bake'],
 ['Yesterday, I ___ my teeth.','brushed','brush','will brush'],['Last night, Mom ___ the door.','opened','open','will open'],
 ['Last summer, we ___ at the lake.','camped','camp','will camp'],['Yesterday, the baby ___ at me.','smiled','smile','will smile'],
 ['Last Monday, Ben ___ his bike.','washed','wash','will wash'],['Yesterday, the cat ___ up the tree.','climbed','climb','will climb']]),
GR(4,'tense','Some verbs change in a special way for the past. Read the clue word, then say each choice out loud.','choice',[
 ['Yesterday, we ___ to the zoo.','went','goed','gone'],['Last week, Dad ___ to work early.','went','goed','gone'],
 ['Last night, I ___ a bright star.','saw','seen','seed'],['Yesterday, Mia ___ a deer at the park.','saw','seen','seed'],
 ['Last night, I ___ all my peas.','ate','eated','eaten'],['Yesterday, the goat ___ the grass.','ate','eated','eaten'],
 ['Yesterday, Sam ___ in the big race.','ran','runned','run'],['Last week, the dog ___ away from the bath.','ran','runned','run'],
 ['Last Friday, Dad ___ us to the beach.','took','taked','taken'],['Yesterday, I ___ my lunch to school.','took','taked','taken'],
 ['Last night, Grandpa ___ me a hug.','gave','gived','given'],['Yesterday, we ___ the horse some hay.','gave','gived','given'],
 ['Yesterday, my cousin ___ to my house.','came','comed','come'],['Last week, the mail ___ late.','came','comed','come'],
 ['Yesterday, Mom ___ new shoes.','bought','buyed','boughted'],['Last Sunday, we ___ fresh bread.','bought','buyed','boughted'],
 ['Last night, I ___ about my dream.','thought','thinked','thinking'],['Yesterday, Lily ___ of a good idea.','thought','thinked','thinking'],
 ['Yesterday, I ___ a letter to Gran.','wrote','writed','written'],['Last night, Jo ___ a short story.','wrote','writed','written']]),
GR(4,'tense','Words like every day and each week tell about the present. Which verb fits the clue?','choice',[
 ['Every day, Dad ___ the bus to work.','takes','took','will take'],['Every night, the baby ___ in her crib.','sleeps','slept','will sleep'],
 ['Every day, I ___ my teeth.','brush','brushed','will brush'],['Every morning, we ___ our class song.','sing','sang','will sing'],
 ['Every week, Gran ___ us a card.','sends','sent','will send'],['Each day, the sun ___ in the east.','rises','rose','will rise'],
 ['Each spring, a lot of rain ___ on our roof.','falls','fell','will fall']]),
GR(4,'tense','Words like tomorrow and next week mean it has not happened yet. Which choice looks ahead?','choice',[
 ['Tomorrow, we ___ the zoo.','will visit','visited','have visited'],['Next week, I ___ eight years old.','will be','was','were'],
 ['Tomorrow, we ___ go to the lake.','will','did','were'],['Next month, Dad ___ fix the fence.','will','did','had'],
 ['Next year, I ___ be in third grade.','will','was','did'],['Tomorrow, I ___ my grandma.','will call','called','have called'],
 ['Next Saturday, we ___ a picnic.','will have','had','have had'],['Tonight, the stars ___ shine.','will','did','were']]),
GR(4,'tense','Look for clue words: yesterday and last mean past, right now and every day mean present, tomorrow and next mean future.','wide',[
 ['Which is in the future?','We will plant seeds tomorrow.','We planted seeds yesterday.','We plant seeds every spring.'],
 ['Which is in the future?','The bus will come soon.','The bus came early.','The bus comes every day.'],
 ['Which is in the past?','Mom baked a pie last night.','Mom bakes a pie every Friday.','Mom will bake a pie tomorrow.'],
 ['Which is in the past?','I rode my bike yesterday.','I ride my bike every day.','I will ride my bike later.'],
 ['Which is in the past?','The bird flew away.','The bird flies away.','The bird will fly away.'],
 ['Which is happening now?','The kids are playing right now.','The kids played all day.','The kids will play soon.'],
 ['Which is happening now?','Dad is cooking dinner right now.','Dad cooked dinner last night.','Dad will cook dinner soon.'],
 ['Which is in the future?','Our team will win next time.','Our team won last time.','Our team wins every time.']]),
// ---- level 5: subject-verb agreement and contractions (grade 3) ----
GR(5,'agreement','Look at the subject: is it one thing or more than one? Then say each choice out loud and listen for the one that sounds right.','choice',[
 ['The cats ___ asleep.','are','is','am'],['My shoe ___ under the bed.','is','are','am'],['The apples ___ red.','are','is','am'],
 ['A bird ___ on the fence.','is','are','am'],['Mom and Dad ___ home.','are','is','am'],['The box ___ empty.','is','are','am'],
 ['The children ___ in the gym.','are','is','am'],['The soup ___ hot.','is','are','am'],['I ___ ready for lunch.','am','is','are'],
 ['You ___ my best friend.','are','is','am'],
 ['Last night, the boys ___ at the park.','were','was','is'],['Last night, the moon ___ bright.','was','were','is'],
 ['The dogs ___ barking all night.','were','was','is'],['My sister ___ sick last week.','was','were','is'],
 ['The flowers ___ pretty yesterday.','were','was','is'],['I ___ happy at the party yesterday.','was','were','is'],
 ['Last Monday, we ___ late for school.','were','was','is'],
 ['The girls ___ new bikes.','have','has','having'],['My dog ___ a long tail.','has','have','having'],['We ___ a big garden.','have','has','having'],
 ['She ___ a blue backpack.','has','have','having'],['The twins ___ the same hat.','have','has','having'],
 ['Our teacher ___ a red pen.','has','have','having'],['I ___ two cats.','have','has','having'],
 ['The dogs ___ fast every day.','run','runs','running'],['The bird ___ in the morning.','sings','sing','singing'],
 ['My brothers ___ soccer on Friday.','play','plays','playing'],['The baby ___ a lot.','sleeps','sleep','sleeping'],
 ['Frogs ___ in the pond.','swim','swims','swimming'],['My mom ___ dinner each night.','cooks','cook','cooking'],
 ['The boys ___ to school.','walk','walks','walking'],['A cow ___ grass.','eats','eat','eating']]),
GR(5,'contractions','An apostrophe shows where letters were left out. Say the two words, then squeeze them together.','choice',[
 ['Which is the short way to write "do not"?',"don't",'dont',"do'nt"],['Which is the short way to write "cannot"?',"can't",'cant',"ca'nt"],
 ['Which is the short way to write "it is"?',"it's",'its',"it'is"],['Which is the short way to write "we are"?',"we're",'were',"we'er"],
 ['Which is the short way to write "I am"?',"I'm",'Im',"I'am"],['Which is the short way to write "is not"?',"isn't",'isnt',"is'nt"],
 ['Which is the short way to write "they are"?',"they're",'their',"they'er"],['Which is the short way to write "she is"?',"she's",'shes',"sh'es"],
 ['Which is the short way to write "will not"?',"won't","willn't",'wont'],['Which is the short way to write "did not"?',"didn't",'didnt',"did'nt"],
 ['Which is the short way to write "you are"?',"you're",'your',"you'er"],['Which is the short way to write "let us"?',"let's",'lets',"let'us"],
 ['Which two words make "isn\'t"?','is not','it is','is now'],['Which two words make "we\'re"?','we are','we were','we will']]),
// ---- level 6: pronouns, possessives, confusable words (grade 4) ----
GR(6,'confusable','Say "it is" in the blank. If that makes sense, pick the word with an apostrophe. If not, the blank shows who owns something.','choice',[
 ['The dog wagged ___ tail.','its',"it's","its'"],["___ a sunny day today.","It's",'Its',"Its'"],
 ['The bird fed ___ babies.','its',"it's","its'"],["___ time to go home.","It's",'Its',"Its'"],
 ['The tree lost ___ leaves.','its',"it's","its'"],["I think ___ going to rain.","it's",'its',"its'"],
 ['The cat licked ___ paw.','its',"it's","its'"],["___ my favorite book.","It's",'Its',"Its'"],
 ['The ship left ___ port.','its',"it's","its'"],["Look, ___ snowing!","it's",'its',"its'"]]),
GR(6,'confusable','One word shows a place, one shows that people own something, and one squeezes two words together with an apostrophe. Try each in the blank.','choice',[
 ['Put the books over ___.','there','their',"they're"],['The kids lost ___ hats.','their','there',"they're"],
 ["___ going to the zoo.","They're",'Their','There'],['We sat ___ for an hour.','there','their',"they're"],
 ['The twins love ___ new puppy.','their','there',"they're"],["I think ___ late for school.","they're",'their','there'],
 ['___ are three apples in the bowl.','There','Their',"They're"],['The dogs ate ___ dinner.','their','there',"they're"],
 ["Look, ___ playing in the snow.","they're",'their','there'],['My parents sold ___ old car.','their','there',"they're"],
 ['Is the milk ___ on the table?','there','their',"they're"],['Did you see ___ new house?','their','there',"they're"]]),
GR(6,'confusable','Try "you are" in the blank. If it fits, pick the word with the apostrophe. If not, the blank shows what belongs to you.','choice',[
 ["___ my best friend.","You're",'Your','Youre'],['Is this ___ coat?','your',"you're",'youre'],
 ["I know ___ going to win.","you're",'your','youre'],['Please clean ___ room.','your',"you're",'youre'],
 ["Do you think ___ ready?","you're",'your','youre'],['I like ___ new shoes.','your',"you're",'youre'],
 ["___ welcome to join us.","You're",'Your','Youre'],['Where did you put ___ bag?','your',"you're",'youre']]),
GR(6,'confusable','One word is a number, one means also or more than enough, and one points toward a place or comes before a verb. Try each in the blank.','choice',[
 ['We went ___ the park.','to','too','two'],['I have ___ cats.','two','to','too'],['Can I come ___?','too','to','two'],
 ['It is ___ hot to play outside.','too','to','two'],['She wants ___ read a book.','to','too','two'],
 ['Mom bought ___ loaves of bread.','two','to','too'],['I like pizza, ___.','too','to','two'],['Give the ball ___ me.','to','too','two'],
 ['The soup is ___ cold.','too','to','two'],['There were ___ ducks in the pond.','two','to','too']]),
GR(6,'confusable','Try "who is" or "who has" in the blank. If it fits, pick the word with the apostrophe. If the blank asks about owning, pick the other one.','choice',[
 ['___ coat is this?','Whose',"Who's",'Whos'],["___ coming to my party?","Who's",'Whose','Whos'],
 ['I know ___ book that is.','whose',"who's",'whos'],["___ at the door?","Who's",'Whose','Whos'],
 ['Tell me ___ turn it is.','whose',"who's",'whos'],["___ got the key?","Who's",'Whose','Whos']]),
GR(6,'pronouns','A pronoun takes the place of a noun. Ask: is it a girl, a boy, a thing, or more than one? Does it do the action or receive it?','choice',[
 ['Tom runs fast. ___ wins races.','He','She','It'],['Mia sings well. ___ loves music.','She','He','They'],
 ['The box is big. ___ is heavy.','It','He','They'],['Sam and Eli swim. ___ like water.','They','He','It'],
 ['My sister and I play. ___ have fun.','We','They','She'],['Dad is tall. Mia looks at ___.','him','he','his'],
 ['Mom called. I talked to ___.','her','she','hers'],['The dogs bark. Dad hears ___.','them','they','their'],
 ['Ana is kind. I gave ___ a card.','her','she','hers'],['Ben is my friend. I like ___.','him','he','his'],
 ['Jan and I read. ___ love books.','We','They','Us'],['The cat is soft. I pet ___.','it','he','they']]),
GR(6,'possessives','An apostrophe and s show that one owner has something. When the owners are plural and end in s, the apostrophe goes after the s.','choice',[
 ['Which shows the bike Sam owns?',"Sam's bike",'Sams bike',"Sams' bike"],
 ['Which shows the toy a puppy owns?',"the puppy's toy",'the puppys toy',"the puppys' toy"],
 ['Which shows the hats two girls own?',"the girls' hats","the girl's hats",'the girls hats'],
 ['Which shows the pen a teacher owns?',"the teacher's pen",'the teachers pen',"the teachers' pen"],
 ['Which shows the nest many birds share?',"the birds' nest","the bird's nest",'the birds nest'],
 ['Which shows the tails of three cats?',"the cats' tails","the cat's tails",'the cats tails']]),
// ---- level 7: commas and quotation marks (grade 4-5) ----
GR(7,'commas','When you list three or more things, put a comma after each one except the last, and join the last two with the little word that means plus.','wide',[
 ['Which is correct?','I packed socks, shoes, and a hat.','I packed socks shoes, and a hat.','I packed, socks, shoes, and a hat.'],
 ['Which is correct?','Mia sings, dances, and jumps.','Mia sings dances, and jumps.','Mia sings, dances, and, jumps.'],
 ['Which is correct?','We saw lions, tigers, and bears.','We saw lions tigers, and bears.','We saw, lions, tigers, and bears.'],
 ['Which is correct?','Buy milk, eggs, and bread.','Buy milk eggs, and bread.','Buy milk, eggs, and, bread.'],
 ['Which is correct?','He is tall, kind, and funny.','He is tall kind, and funny.','He is, tall, kind, and funny.'],
 ['Which is correct?','Pack a book, a pen, and a pad.','Pack a book a pen, and a pad.','Pack a book, a pen, and, a pad.'],
 ['Which is correct?','We need paper, glue, and tape.','We need paper glue, and tape.','We need, paper, glue, and tape.'],
 ['Which is correct?','Pat, Sam, and Lee won.','Pat Sam, and Lee won.','Pat, Sam, and, Lee won.']]),
GR(7,'commas','In a date, a comma goes between the day and the year. In a place, a comma goes between the city and the state.','wide',[
 ['Which is correct?','Her birthday is June 4, 2015.','Her birthday is June, 4 2015.','Her birthday is June 4 2015.'],
 ['Which is correct?','We moved on May 9, 2019.','We moved on May, 9 2019.','We moved on May 9 2019.'],
 ['Which is correct?','School began on August 20, 2024.','School began on August, 20 2024.','School began on August 20 2024.'],
 ['Which is correct?','I was born in Austin, Texas.','I was born in Austin Texas.','I was born, in Austin Texas.'],
 ['Which is correct?','We visited Denver, Colorado.','We visited Denver Colorado.','We visited, Denver Colorado.'],
 ['Which is correct?','She lives in Reno, Nevada.','She lives in Reno Nevada.','She lives, in Reno Nevada.'],
 ['Which is correct?','Dad was born on March 3, 1980.','Dad was born on March, 3 1980.','Dad was born on March 3 1980.'],
 ['Which is correct?','We left on July 1, 2022.','We left on July, 1 2022.','We left on July 1 2022.']]),
GR(7,'commas','Use a comma to set off a name when you speak to someone, and after a starting word that is not part of the main idea.','wide',[
 ['Which is correct?','Yes, I can come.','Yes I can come.','Yes I, can come.'],
 ['Which is correct?','No, thank you.','No thank you.','No thank, you.'],
 ['Which is correct?','Mia, please sit down.','Mia please sit down.','Mia please, sit down.'],
 ['Which is correct?','Well, it is time to go.','Well it is time to go.','Well it is time, to go.'],
 ['Which is correct?','First, wash your hands.','First wash your hands.','First wash, your hands.'],
 ['Which is correct?','Dad, can we go now?','Dad can we go now?','Dad can, we go now?'],
 ['Which is correct?','Thank you, Grandma.','Thank you Grandma.','Thank, you Grandma.'],
 ['Which is correct?','Next, add the eggs.','Next add the eggs.','Next add, the eggs.'],
 ['Which is correct?','Oh, I forgot my hat.','Oh I forgot my hat.','Oh I forgot, my hat.']]),
GR(7,'commas','When a little joining word links two whole sentences, put a comma before it. A comma alone cannot do the joining.','wide',[
 ['Which is correct?','We were tired, so we slept.','We were tired so, we slept.','We were, tired so we slept.'],
 ['Which is correct?','It rained, but we played.','It rained but, we played.','It, rained but we played.'],
 ['Which is correct?','I like cats, and Mia likes dogs.','I like cats and, Mia likes dogs.','I like, cats and Mia likes dogs.'],
 ['Which is correct?','Dad cooked, and I set the table.','Dad cooked and, I set the table.','Dad, cooked and I set the table.'],
 ['Which is correct?','The sun set, so we went home.','The sun set so, we went home.','The sun, set so we went home.']]),
GR(7,'quotes','Spoken words go inside quotation marks. A comma separates the speaker from the words, and the end mark sits inside the closing marks.','wide',[
 ['Which is correct?','Mia said, "I am hungry."','Mia said, "I am hungry".','Mia said "I am hungry."','Mia said, I am hungry.'],
 ['Which is correct?','Dad asked, "Are you ready?"','Dad asked, "Are you ready"?','Dad asked "Are you ready?"','Dad asked, Are you ready?'],
 ['Which is correct?','Ben yelled, "Look out!"','Ben yelled, "Look out"!','Ben yelled "Look out!"','Ben yelled, Look out!'],
 ['Which is correct?','"I like pie," said Jo.','"I like pie." said Jo.','"I like pie", said Jo.','I like pie, said Jo.'],
 ['Which is correct?','"Come in," said Mom.','"Come in". said Mom.','"Come in" said Mom.'],
 ['Which is correct?','Ana said, "It is late."','Ana said, "It is late".','Ana said "It is late."'],
 ['Which is correct?','The teacher said, "Sit down."','The teacher said, "Sit down".','The teacher said "Sit down."'],
 ['Which is correct?','"Where is it?" asked Tia.','"Where is it", asked Tia.','"Where is it?", asked Tia.'],
 ['Which is correct?','Sam whispered, "Be quiet."','Sam whispered, "Be quiet".','Sam whispered "Be quiet."'],
 ['Which is correct?','Liv asked, "Can I help?"','Liv asked, "Can I help"?','Liv asked "Can I help?"'],
 ['Which is correct?','"Run!" yelled Kim.','"Run" yelled Kim.','"Run!," yelled Kim.']]),
// ---- level 8: more parts of speech and perfect tenses (grade 5) ----
GR(8,'adverbs','An adverb tells how, when or where an action happens. Many end in -ly. Find the word that describes the action.','tap',[
 ['Tap the adverb.','The dog barked loudly.','loudly'],['Tap the adverb.','She sings softly.','softly'],
 ['Tap the adverb.','He ran quickly.','quickly'],['Tap the adverb.','We walked slowly.','slowly'],
 ['Tap the adverb.','Kids play outside.','outside'],['Tap the adverb.','He spoke kindly.','kindly'],
 ['Tap the adverb.','The cat sleeps quietly.','quietly'],['Tap the adverb.','Mom drives carefully.','carefully'],
 ['Tap the adverb.','He jumped happily.','happily']]),
GR(8,'adverbs','Does the blank tell how the action is done? A word that describes an action usually ends in -ly.','choice',[
 ['The turtle moves ___.','slowly','slow','slowness'],['He spoke ___ to the baby.','softly','soft','softness'],
 ['She ran ___ to school.','quickly','quick','quickness'],['The band played ___.','loudly','loud','loudness'],
 ['Please walk ___.','carefully','careful','care'],['We waited ___ for the bus.','patiently','patient','patience']]),
GR(8,'prepositions','A preposition shows where something is or when it happens, and it comes before a noun. Ask: where, or when?','tap',[
 ['Tap the preposition.','Cats sleep under beds.','under'],['Tap the preposition.','Birds fly over us.','over'],
 ['Tap the preposition.','Sit beside me.','beside'],['Tap the preposition.','Hide behind trees.','behind'],
 ['Tap the preposition.','Frogs sit on logs.','on'],['Tap the preposition.','Fish swim in ponds.','in'],
 ['Tap the preposition.','Dogs run through mud.','through'],['Tap the preposition.','We eat after school.','after']]),
GR(8,'conjunctions','A conjunction is a small joining word. It links two words, two phrases, even two sentences.','tap',[
 ['Tap the conjunction.','Cats and dogs play.','and'],['Tap the conjunction.','Pick tea or milk.','or'],
 ['Tap the conjunction.','Tired but happy.','but'],['Tap the conjunction.','Small yet strong.','yet']]),
GR(8,'interjections','An interjection shows a sudden feeling such as surprise or pain. It often comes first, with a comma or a mark after it.','tap',[
 ['Tap the interjection.','Wow, so big!','Wow'],['Tap the interjection.','Ouch, that hurts!','Ouch'],
 ['Tap the interjection.','Hooray, we won!','Hooray'],['Tap the interjection.','Yikes, a snake!','Yikes'],
 ['Tap the interjection.','Oops, I spilled.','Oops']]),
GR(8,'wordtypes','Ask what job the word does: telling how, showing where, joining ideas, or showing a sudden feeling.','wide',[
 ['What kind of word is "gently"?','adverb','adjective','preposition'],['What kind of word is "under"?','preposition','verb','conjunction'],
 ['What kind of word is "beside"?','preposition','interjection','noun'],['What kind of word is "because"?','conjunction','preposition','adverb'],
 ['What kind of word is "but"?','conjunction','interjection','adverb'],['What kind of word is "wow"?','interjection','conjunction','adjective'],
 ['What kind of word is "ouch"?','interjection','noun','adverb'],['What kind of word is "carefully"?','adverb','adjective','verb'],
 ['What kind of word is "across"?','preposition','conjunction','verb'],['What kind of word is "or"?','conjunction','preposition','interjection'],
 ['What kind of word is "between"?','preposition','verb','noun']]),
GR(8,'perfect','A helper word plus a special form of the verb tells about something finished earlier. Check the clue: already, twice, since, before.','choice',[
 ['Mia ___ her lunch already.','has eaten','has ate','have eaten'],['We ___ our homework twice.','have done','have did','has done'],
 ['The bird ___ away before we came.','had flown','had flew','has flown'],['I ___ this movie two times.','have seen','have saw','has seen'],
 ['Dad ___ the car already.','has washed','have washed','has wash'],['They ___ to the zoo three times.','have gone','have went','has gone'],
 ['By noon, she ___ her work.','had finished','has finish','had finish'],['The kids ___ their toys away.','have put','has put','have putted'],
 ['Sam ___ his shoes before he left.','had tied','has tied','had tie'],['The sun ___ before we woke up.','had risen','had rose','has risen'],
 ['Mom ___ three books this week.','has read','has readed','have read'],['We ___ our bikes since morning.','have ridden','have rode','has ridden'],
 ['She ___ the same song twice.','has sung','has sang','have sung'],['The class ___ the test.','has taken','has took','have taken']]),
// ---- level 9: sentence craft (grade 6) ----
GR(9,'sentences','A complete sentence names who or what and tells what happens, and it makes sense alone. If it leaves you waiting, it is not finished.','wide',[
 ['Which is a complete sentence?','The dog barked loudly.','The dog in the yard.','Barking loudly at night.'],
 ['Which is a complete sentence?','Birds sing every morning.','Singing every morning.','Birds in the tall tree.'],
 ['Which is a complete sentence?','Mia found a coin.','Found a shiny coin.','A coin in her pocket.'],
 ['Which is a complete sentence?','We ate lunch.','After we ate lunch.','Eating lunch outside.'],
 ['Which is a complete sentence?','Rain fell all day.','Falling all day.','Because rain fell all day.'],
 ['Which is a complete sentence?','The baby laughed.','The laughing baby.','When the baby laughed.'],
 ['Which is a complete sentence?','Dad fixed the sink.','Fixing the sink.','The sink in the kitchen.'],
 ['Which is a complete sentence?','The bus stopped.','The bus at the corner.','Stopping at the corner.'],
 ['Which is a complete sentence?','Kids play outside.','Playing outside.','Kids in the yard.']]),
GR(9,'sentences','A fragment is missing a subject, a verb or a finished thought. Read each one alone: which one leaves you waiting for more?','wide',[
 ['Which is a fragment?','Under the old bridge.','Ducks live under bridges.','The bridge is old.'],
 ['Which is a fragment?','Because it was late.','It was late.','We went home.'],
 ['Which is a fragment?','Running down the hill.','She ran down the hill.','The hill is steep.'],
 ['Which is a fragment?','My best friend Sam.','Sam is my best friend.','Sam lives nearby.'],
 ['Which is a fragment?','After the movie ended.','The movie ended.','We left after it.'],
 ['Which is a fragment?','When the bell rings.','The bell rings.','Class ends soon.'],
 ['Which is a fragment?','Hoping for snow.','We hope for snow.','Snow is fun.']]),
GR(9,'sentences','A run-on jams two sentences together. Fix it with a comma plus a joining word, or split it in two. A comma alone is not enough.','wide',[
 ['Fix it: We ran we hid.','We ran, and we hid.','We ran we, hid.','We ran, we hid.'],
 ['Fix it: It is hot I swim.','It is hot, so I swim.','It is hot, I swim.','It is hot I, swim.'],
 ['Fix it: Mom sang I danced.','Mom sang, and I danced.','Mom sang, I danced.','Mom sang I, danced.'],
 ['Fix it: Dogs bark cats hiss.','Dogs bark, and cats hiss.','Dogs bark, cats hiss.','Dogs, bark cats hiss.'],
 ['Fix it: We won we cheered.','We won, so we cheered.','We won, we cheered.','We won we, cheered.'],
 ['Fix it: Ben fell he cried.','Ben fell, and he cried.','Ben fell, he cried.','Ben, fell he cried.'],
 ['Fix it: It snowed we sledded.','It snowed, so we sledded.','It snowed, we sledded.','It, snowed we sledded.'],
 ['Fix it: I am tired I nap.','I am tired, so I nap.','I am tired, I nap.','I am, tired I nap.']]),
GR(9,'combining','Joining two short sentences with a joining word makes one smooth sentence. If both parts have their own subject and verb, use a comma first.','wide',[
 ['Combine: Tim ran. Tim fell.','Tim ran and fell.','Tim ran fell and.','Tim and ran fell.'],
 ['Combine: I am sad. I am hungry.','I am sad and hungry.','I am sad and I hungry.','I am and sad hungry.'],
 ['Combine: Mia sings. Mia plays.','Mia sings and plays.','Mia and sings plays.','Mia sings plays and.'],
 ['Join: I am cold. I shiver.','I am cold, so I shiver.','I am cold so, I shiver.','I am cold, I shiver.'],
 ['Join: It rained. We played.','It rained, but we played.','It rained but, we played.','It rained, we played.'],
 ['Join: I was late. I ran.','I was late, so I ran.','I was late so, I ran.','I was late, I ran.'],
 ['Join: Al is tall. Jo is not.','Al is tall, but Jo is not.','Al is tall but, Jo is not.','Al is tall, Jo is not.']]),
GR(9,'pronoun case','Say the sentence with only one person in it. Pick the form for the one doing the action, or the form for the one it happens to.','choice',[
 ['Tom and ___ went to the park.','I','me','mine'],['Mom gave Ben and ___ a snack.','me','I','mine'],
 ['Jo and ___ built a fort.','I','me','mine'],['The prize went to Ana and ___.','me','I','mine'],
 ['Dad took Meg and ___ to the zoo.','me','I','mine'],['Sara and ___ won the game.','I','me','mine'],
 ['Tia and ___ sang a song.','he','him','his'],['The teacher helped Jan and ___.','her','she','hers'],
 ['___ and I ate lunch.','She','Her','Hers'],['Sit with Tom and ___.','him','he','his'],
 ['___ kids love recess.','We','Us','Them'],['Mom picked ___ kids up.','us','we','they']]),
GR(9,'who or whom','One word does the action and one receives it. Replace the blank with he or him, then pick the matching word.','choice',[
 ['___ ate the last cookie?','Who','Whom','Whose'],['To ___ did you give it?','whom','who','whose'],
 ['___ is calling you?','Who','Whom','Whose'],['With ___ did you go?','whom','who','whose'],
 ['___ wants some pizza?','Who','Whom','Whose'],['For ___ is this gift?','whom','who','whose']]),
GR(9,'clear pronouns','A pronoun must point to one clear noun. If it could mean two people, or nothing at all, say the name again.','wide',[
 ['Which is clear?','Tim said to Ben, "I was late."','Tim told Ben he was late.','He told Ben he was late.'],
 ['Which is clear?','Mia told Ann that Ann won.','Mia told Ann she won.','She told Ann she won.'],
 ['Which is clear?','Pam hugged Kay, and Kay smiled.','Pam hugged Kay, and she smiled.','She hugged Kay, and she smiled.'],
 ['Which is clear?','Ben called Sam, and Ben was late.','Ben called Sam, and he was late.','He called Sam, and he was late.'],
 ['Which is clear?','Mom told Gran that Mom was ill.','Mom told Gran she was ill.','She told Gran she was ill.'],
 ['Which is clear?','Al saw Ed, and Ed waved.','Al saw Ed, and he waved.','He saw Ed, and he waved.'],
 ['Which is clear?','The book says owls hunt at night.','They say owls hunt at night.','In the book, they say owls hunt.'],
 ['Which is clear?','The sign says to keep off.','It says to keep off.','They say to keep off.']])
);

// ---- KINDS2 (docs/KINDS2-SPEC.md 3): sort and mark items, appended at the END so saved review items (q.bk.bi) keep their item ----
// genBank draws them by share (49b-kinds2.js BANKMIX, BANKSHARE): sort 40% at level 2 and 8, 50% at level 4; mark 25% at 5, 6 and 7.
// The level 2 tap items above (Tap the noun / verb / adjective) are mark questions now (BANKF.tap); these add more.
BANK.gram.push(...[].concat((()=>{
  // level 2: the words of the level 2 sentences, two sentences a question; a sentence's noun, verb and adjective come from its tap items
  const S={};
  for(const it of BANK.gram)if(it.lv==2&&it.form=='tap')(S[it.sent]=S[it.sent]||{sent:it.sent})[it.topic]=it.a.toLowerCase();
  const rows=Object.values(S).filter(r=>r.noun&&r.verb&&r.adjective),out=[];
  for(let i=0;i+1<rows.length;i+=2){const a=rows[i],b=rows[i+1],one=i%4?'adjective':'verb';
    // WORDS-READ W8: the two source sentences are shown and read (hugs alone could be a noun)
    out.push({lv:2,topic:'parts of speech',form:'sort',q:'Sort the words: noun, verb or adjective?',sents:[a.sent,b.sent],
      say:'Sort the words: noun, verb or adjective? '+a.sent+' '+b.sent,
      hint:'A noun names a person, place or thing. A verb is an action. An adjective describes a noun.',
      bins:{noun:[a.noun,b.noun],verb:one=='verb'?[a.verb]:[a.verb,b.verb],adjective:one=='adjective'?[a.adjective]:[a.adjective,b.adjective]}})}
  return out})(),
[
  {past:['jumped','ate'],now:['jumps','eats'],future:['will jump']},
  {past:['played','swam'],now:['plays'],future:['will play','will swim']},
  {past:['walked','was walking'],now:['walks','is walking'],future:['will walk']},
  {past:['baked','sang'],now:['bakes','sings'],future:['will bake','will sing']},
  {past:['wrote','went'],now:['writes','goes'],future:['will write']},
  {past:['laughed','came'],now:['laughs','comes'],future:['will laugh','will come']},
].map(bins=>({lv:4,topic:'tense',form:'sort',q:'Sort the verbs: past, now or future?',bins,
  hint:'Past verbs often end in -ed or change their spelling. Future verbs use will. Now verbs tell what happens today.'})),
[
  {adverb:['quickly','softly'],preposition:['beneath','between','toward']},
  {adverb:['slowly','bravely','proudly'],preposition:['across','during']},
  {adverb:['happily','loudly','carefully'],conjunction:['because','although']},
  {preposition:['among','beside'],conjunction:['and','but','because']},
  {conjunction:['or','unless','although'],adverb:['gently','neatly']},
].map(bins=>({lv:8,topic:'wordtypes',form:'sort',q:'Sort the words: '+Object.keys(bins).join(' or ')+'?',bins,
  hint:'An adverb tells how, when or where. A preposition comes before a noun and shows where or when. A conjunction joins ideas.'})),
GR(5,'agreement','Find the subject. Is it one or more than one? The verb has to match it.','tap',[
  ['Tap the verb that does not match its subject.','The dogs barks at the mail truck.','barks'],
  ['Tap the verb that does not match its subject.','My sister play the piano.','play'],
  ['Tap the verb that does not match its subject.','The birds sings every morning.','sings'],
  ['Tap the verb that does not match its subject.','He are my best friend.','are'],
  ['Tap the verb that does not match its subject.','The kittens is very small.','is'],
  ['Tap the verb that does not match its subject.','Tom and Ana walks to school.','walks'],
  ['Tap the verb that does not match its subject.','The cake taste sweet.','taste'],
  ['Tap the verb that does not match its subject.','We was at the park all day.','was']]),
GR(6,'confusable','Say the sentence out loud. Try "they are", "it is", "you are" or "who is" in place of a word that sounds the same.','tap',[
  ['Tap the word that is used the wrong way.','Their going to the zoo today.','Their'],
  ['Tap the word that is used the wrong way.',"The dog wagged it's tail.","it's"],
  ['Tap the word that is used the wrong way.','Your the fastest runner in class.','Your'],
  ['Tap the word that is used the wrong way.','I left my coat over their.','their'],
  ['Tap the word that is used the wrong way.','We ate to many cookies.','to'],
  ['Tap the word that is used the wrong way.','Whose going to the party?','Whose']]),
GR(7,'commas','A comma goes after yes or oh no, after a name you are talking to, and before so when it joins two sentences.','tap',[
  ['Tap the word that needs a comma after it.','Yes I would like some milk.','Yes'],
  ['Tap the word that needs a comma after it.','Ben can you help me?','Ben'],
  ['Tap the word that needs a comma after it.','We were tired so we went home.','tired'],
  ['Tap the word that needs a comma after it.','Wow I lost my hat!','Wow'],
  ['Tap the word that needs a comma after it.','Mom I finished my homework.','Mom']]),
[['I packed socks shirts and shoes.',['socks','shirts']],['We saw cows pigs and goats.',['cows','pigs']],
  ['Bring a pencil a ruler and glue.',['pencil','ruler']]].map(([sent,a])=>({lv:7,topic:'commas',sent,a,
  q:'Tap every word that needs a comma after it.',say:'Tap every word that needs a comma after it. '+sent,
  hint:LEARN_W1?LW1.comma:'In a list of three or more things, put a comma after each one except the last.'})) // LEARN-FIX-1: say that this app uses the comma before "and"
).map(it=>it.form=='tap'||it.sent?Object.assign(it,{form:'mark'}):it));
/* ---------- kid-safe text: the blocklist (R-01r) ---------- */
/* Read by ksBad() in src/js/20-words.js, at run time only. Every entry is the ksHash (cyrb53, base 36) of one lower-case word, so the
   list itself is never readable or displayed anywhere: not in the app, not in the repo, not in a test log. To add a word, hash it with
   ksHash('word') in a Node session that loaded the code (never write the word into a file in this repo), then add the hash here.
   w: words that must never appear in anything a child sees or hears: slurs (ethnic, racial, homophobic, ableist), profanity, sexual and
      private body words, in their common inflected forms. Checked on every whole word (any case).
   s: pieces that are offensive inside any longer word; sl lists their lengths. Checked on every substring of those lengths.
   c: words an authored passage or answer may need (a science text about blood, a plant shoot) but that code never offers as a
      wrong choice it makes or draws: toilet and rude body words, drugs and alcohol, violence, unkind names (ksBad(text, true)).
   tools/test.js "reading review fixes R-01r" generates 20,000 questions per reading level and fails on any hit. */
var KIDSAFE = {
  w: '106r7itickk 10p6jl9uqw1 112bj1hct37 117xot3dw34 11b1s8ucqyd 11bur09nrb8 124cr574n74 12oicjyf6g8 12s99szs1ke 12t7ucwkuup 136h5mtpwuh 13ck7hqpa3x 13s1k50w9e 141ynvi7i4q 145pqvup0mz 146a72hedzx 146hafai2pm 146wu35qxj8 14gbsja04ld 14mz4vj66te 14ndfterygr 15qhdcl66ql 166kye9ntvq 16allq3unxs 16guocmzaja 16xmqfxze3k 179e9om5l18 18gc51diqz9 18l69yy60mx 1acfafgn751 1aj488857gv 1b2lwv5eg0y 1bs6qvigxo2 1bymdul9lyv 1dl5cr83ro3 1dnvwwfln9n 1dpqfqkz0mw 1dvfi2cft7k 1dylxaaq2bw 1e0r4vlx587 1figyixqy64 1gkgsb63gii 1h1bacv4lp3 1hk4d7gv6ls 1i59lhb4cz0 1ig9qug4872 1ip27wbhlw9 1j252clh9kb 1j4cjrxpbv 1jaucgp1o85 1kgd7klxrr8 1l6o5ebsqo7 1m7pfd8r5zu 1mvk3ss0qf8 1nd90z9zb3h 1ntllclsdhj 1nw285y8gkv 1nx19e3etij 1paph74w6ql 1ppg2jdvffa 1pr4610zgsn 1prn5t2acxz 1pt93awyaux 1pum35w2w1u 1qlsa38xu4t 1qtghq3ewim 1qw9yya4rbw 1qxdn7wo2vb 1r03trdtwmg 1rdfv9dh50w 1rm4h0etyqu 1rsh6iefdc4 1sc6ilenm2r 1stcheg892i 1tiejo7900f 1u0s7jtq881 1ur91vivg40 1v0ws67p0rh 1v1ay3o2s0d 1vhsxinweh9 1w5a7k6wa67 1w7j4jspwmd 1wfwjzc6ntk 1wr5i3a22a 1wtjuzfpddk 1x4be8vl6n8 1xyqhs569k1 1y96kffli5o 1zuvedn6bh3 203f4cis43s 20liiwtxh8p 215kji7zyad 21f97jcn91r 21m2kayp8h4 22e7u64cj4n 22qsnq8he4l 22vp50owv4y 23nutyzoewq 23sri1w9frr 23xcox936xz 249vx7bsgam 24hlw2zwd50 25f4j2kjv9d 25gch0qp5r9 25s73v2genm 2621nw90yge 26omkup90d 26swj232i95 276hiht3dl5 27n4mfx6ard 2965bfst6km 2974rs2qyq2 29krqq48gq9 29rqlezqkjp 2a7r3f7pe83 2an9oh2fhrj 2b3pf1xuld2 2bfho0lj1lc 2cf1i5yq0dm 2chipyvz955 2ecu3i3vb1l 2ee9ciyusof 2eypc49hohs 2f76wtvgk8c 2fzi7l67cul 2hrkiu26jk 2wk0mcnck 3t8nmnl2bo 4i42cpk0oq 516py8b7ai 5j1i1dlpy 5u12nhsf9i 61bwtvncft 6e5dcbhnyt 6i80rdzjvy 6nk3yk2ogk 6p5z66zvox 6vbo9yzxyw 8028prd64b 87jna99put 8b9yksh67z 8d8lhzbuf9 8etyf2yh3l 8kietdcp6d 8repyvji2g 9qcyhgkohp 9zy0f9ln7d a65nk374br ajhjh2iw8t bcq7rgsvq6 biiueyy2q8 bj15255zkb bmdblc8csd bnovoukey5 bpg6w03wpw cbu5fx1ptp cc31stapha d3esfpdx4f d73tjl5mjq dbgwt0tup4 dkebjtdhd6 dpduq1zzsd dtynun9xge ecoq9ir6mz eivvf1uaii eotlyw2iov fg97xf8ydg fyx0eo7uzl g68s6r4hz6 gdkhhmlhos gf9je1ghl6 gtfktyd0of hq4sj0ly6b j7897ce66g j97tw51zx9 jrfheh6b3d jsvtjsi7ha jxl1levyv6 jz9hmt64bl kbvrrpg6in keln6bv3fc kowxeolftt ktdy0yozki ktib8huldj kwspx68jy8 l2tqv6dg0e lkif9zpg6a lq9td5v77 lufgdtek6e mebazdja3p n64ygusm59 nfbfdvsr9d niyzzy487q o26wh2jrbz odwcrgc5sr ooq01t69to pwewbkmo6h pwgrswrf7h qbymt02s7l qhok1luba5 qpwdl2exuf qy8l26i3k qyjcempilt r3o6q0oimm rkupphiupk rp2zjk7qnh s355jkllb3 s9kkwtvcwe snqq9d1cae soe6bnaddz t7anx8yn7j tke2fk5yjv ufca41bzcw uh73lrnzfh vb8w2axj50 vh24w4ziow vj8caog8v1 vpxk1omdi3 vrx61869hs vx6iat0hp5 w3g2hkyjfd wbuobv51cn wfb1igeg4v wie01nl74 wifubnew8x wtu5u2bdfj x60zp7javb yhr0050u11 yi3elfnzcm yu7ia21spl z0db2tdhcv z54obeiw0a z8e4cdlrtk zc1v48wbyu zfhy7d586c',
  s: '106r7itickk 1m7pfd8r5zu 1nd90z9zb3h 1stcheg892i 1z2u8h6o51e 61bwtvncft ez9fuo8te9 hq4sj0ly6b jz9hmt64bl kbvrrpg6in kwspx68jy8 wfb1igeg4v z54obeiw0a',
  sl: [4, 5, 6],
  c: '11kmio7d8gw 11qp68gzzfa 12rgrfs9kpt 12rv9lu843s 13a7ljqe3o2 13ny3zpg2w7 1470nk5ngx3 15kwo9xclzg 15s7yys7m6w 17m9jsm8ubm 187lj16sh7c 18l9l2kq7py 194xjpvhmd0 197fsgnzrcu 19ewgev9s2t 1bvyo8oc83y 1ctr3mdb073 1dm4uwtifh1 1du7r8yvt2a 1dy7vh448wa 1ewze7q3l86 1g5k3joib25 1gzs4j7sqjx 1hbp1lhfmq7 1hebgci48en 1hjqyyg9to2 1ivhj9rcmas 1kbuektt4ra 1lat6o1mdas 1ma0tx314h9 1n0jzsn55uq 1ngwvgeiay5 1o0sgu25nvh 1ort7vn3xqt 1ou3su4fvf9 1p4bnutks3d 1pshx928a6d 1rnfexpaou2 1roqr2vp8is 1ryd9yord2k 1s6fzyrkahe 1setgzrlheo 1snhh2z2d98 1t674okw47d 1uvm3w3p5go 1uxyvfjbqqq 1x6xvkcl5q3 1yvz0eiii3p 20ams9of6b3 20jt37n7lfr 20uy53idtjs 212z10vv81l 21lx2lnmsgi 2236gfv7htz 22g1dt6929t 23svvyabaub 23uki0p2d27 242ao01amzg 24srgi59seb 25p2b4rrast 25yenng04uj 26fmn0fdxc7 26oqxep3ie0 26qvouhanc9 2am9fjfw0c5 2bepi7thtfu 2brignffbyh 2cefqb5an6y 2cobdpf9388 2dbce9i3x5l 2dilc1ydpbw 2dkgzpq7ee9 2dww5zp351c 2e43l277s11 2edjwfrqz5i 2eqi62cr3ht 2owlsucp5p 3w31ipioat 6e431mcova 6usklab6yl 779iuugyqg 8bikngbws1 8kff20bi6n 8ua0vni0lj 91be3k1a80 9vnaidxpr0 b742ogfnm8 d6w9sywb5i dhaj2di9f4 e1hsht7cx1 fmehxju47w gvt7d0r09x hdl9dz2sxf hp879rz3ig j23q890949 jy79idp34x ldugwfzvf1 mc13be9fu3 mfsh4sr0lg nkoqfkcehe nv4z0xf22t q3c3h2xehm qsekii4s3f rhyme8jqnz rzdma6hbi3 s1i8f4nbc9 sx9fop32ab t0uucscw3d t7ge0o8v4 t7q5vxa8yz tpt9olukl1 ugyqf8yqd3 vdcnfylgmm yrifr3jom9',
};
/* LETTER-SOUNDS: the owner-approved letter sounds (2026-12-04), audio/letters/; t: the words (never shown). BUILT by tools/letter-audio.js: never edit by hand */
const EN_LETTER={dir:"audio/letters/",ext:".ogg",voice:"luna",f:{
A:"a-b4fd51d523",B:"b-7e86e4ef31",C:"c-1fb7d45ce8",D:"d-ca97606893",E:"e-86a0dc2309",F:"f-14b9e2d53d",G:"g-fe7ee77206",H:"h-14f041ad4c",I:"i-4e2696b6ac",J:"j-69ef835f4b",K:"k-10fd385a8c",L:"l-d635eaac62",M:"m-ba33854981",N:"n-8026804691",O:"o-3ade41326a",P:"p-e5a283e424",Q:"q-ea8a6c270a",R:"r-014511516e",S:"s-a45bdd3825",T:"t-ba7d788f19",U:"u-1b09196497",V:"v-4545fa2112",W:"w-54f3d3e7b6",X:"x-474edfd03d",Y:"y-79f2c9a112",Z:"z-26c9ef8b0c"},
t:{
A:"The letter A says aaa.",
B:"The letter B says buh.",
C:"The letter C says kuh.",
D:"The letter D says duh.",
E:"The letter E says eh.",
F:"The letter F says ffff, like in fish, fan and fox.",
G:"The letter G says guh.",
H:"The letter H says hhh.",
I:"The letter I says ih.",
J:"The letter J says juh.",
K:"The letter K says kuh.",
L:"The letter L says lll, like in leg.",
M:"The letter M says mmm.",
N:"The letter N says nnn.",
O:"The letter O says o, like in octopus.",
P:"The letter P says puh.",
Q:"The letter Q says kwuh.",
R:"The letter R says rrr.",
S:"The letter S says sss.",
T:"The letter T says tuh.",
U:"The letter U says uh.",
V:"The letter V says vuh.",
W:"The letter W says wuh.",
X:"The letter X says the sound at the end of fox and six.",
Y:"The letter Y says yuh.",
Z:"The letter Z says zzz."}};
/* P6-05: the licence text shown in Grown-ups > About Whistlestop. Same words as LICENSES/OFL-Andika.txt from its "SIL OPEN FONT LICENSE" line on
   (tools/test.js "release 1.0 P6-05" checks they match). */
const OFL_TEXT = "SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007\n-----------------------------------------------------------\n\nPREAMBLE\nThe goals of the Open Font License (OFL) are to stimulate worldwide\ndevelopment of collaborative font projects, to support the font creation\nefforts of academic and linguistic communities, and to provide a free and\nopen framework in which fonts may be shared and improved in partnership\nwith others.\n\nThe OFL allows the licensed fonts to be used, studied, modified and\nredistributed freely as long as they are not sold by themselves. The\nfonts, including any derivative works, can be bundled, embedded,\nredistributed and/or sold with any software provided that any reserved\nnames are not used by derivative works. The fonts and derivatives,\nhowever, cannot be released under any other type of license. The\nrequirement for fonts to remain under this license does not apply\nto any document created using the fonts or their derivatives.\n\nDEFINITIONS\n\"Font Software\" refers to the set of files released by the Copyright\nHolder(s) under this license and clearly marked as such. This may\ninclude source files, build scripts and documentation.\n\n\"Reserved Font Name\" refers to any names specified as such after the\ncopyright statement(s).\n\n\"Original Version\" refers to the collection of Font Software components as\ndistributed by the Copyright Holder(s).\n\n\"Modified Version\" refers to any derivative made by adding to, deleting,\nor substituting -- in part or in whole -- any of the components of the\nOriginal Version, by changing formats or by porting the Font Software to a\nnew environment.\n\n\"Author\" refers to any designer, engineer, programmer, technical\nwriter or other person who contributed to the Font Software.\n\nPERMISSION & CONDITIONS\nPermission is hereby granted, free of charge, to any person obtaining\na copy of the Font Software, to use, study, copy, merge, embed, modify,\nredistribute, and sell modified and unmodified copies of the Font\nSoftware, subject to the following conditions:\n\n1) Neither the Font Software nor any of its individual components,\nin Original or Modified Versions, may be sold by itself.\n\n2) Original or Modified Versions of the Font Software may be bundled,\nredistributed and/or sold with any software, provided that each copy\ncontains the above copyright notice and this license. These can be\nincluded either as stand-alone text files, human-readable headers or\nin the appropriate machine-readable metadata fields within text or\nbinary files as long as those fields can be easily viewed by the user.\n\n3) No Modified Version of the Font Software may use the Reserved Font\nName(s) unless explicit written permission is granted by the corresponding\nCopyright Holder. This restriction only applies to the primary font name as\npresented to the users.\n\n4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font\nSoftware shall not be used to promote, endorse or advertise any\nModified Version, except to acknowledge the contribution(s) of the\nCopyright Holder(s) and the Author(s) or with their explicit written\npermission.\n\n5) The Font Software, modified or unmodified, in part or in whole,\nmust be distributed entirely under this license, and must not be\ndistributed under any other license. The requirement for fonts to\nremain under this license does not apply to any document created\nusing the Font Software.\n\nTERMINATION\nThis license becomes null and void if any of the above conditions are\nnot met.\n\nDISCLAIMER\nTHE FONT SOFTWARE IS PROVIDED \"AS IS\", WITHOUT WARRANTY OF ANY KIND,\nEXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF\nMERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT\nOF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE\nCOPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,\nINCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL\nDAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING\nFROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM\nOTHER DEALINGS IN THE FONT SOFTWARE.";
/* Map scenes (P4-09, DESIGN_SYSTEM 7): the props, themes and the world -> theme table that SCN (src/js/43-scenes.js) draws from.
   Data only, read inside functions (A11).

   SCN_P: a prop is "hw hh|shape;shape;..." on its own grid: the ground point is 0,0, the drawing stands up into negative y,
   hw = half its width and hh = its height (for placement). A shape is "tone [opacity] kind numbers... [@deg]":
     tone   one letter + optional digit for an --ill-* token (DESIGN_SYSTEM 6.5 hues: r o y g c b v p n t s m e w k;
            1 highlight, none base, 2 shade, 3 deep), or a word for an --sc-* scene token (sand, green-2 ...)
     kind   c cx cy r | e cx cy rx ry | r x y w h rx | p d... (fill) | l w d... (round stroke; "w/a,b" adds a dash)
            | o w cx cy rx ry (ellipse outline; "w/a,b" adds a dash); @deg rotates an e or o about its centre
   Light from the top left: shade shape first, the base moved up-left over it, then a highlight. Ground shadows are ink at .1.
   SCN_V: variants that swap one hue for another (tree in autumn orange, a blue-roof house ...).
   SCN_T: a theme: sky [top, horizon] and ground [base, ledge] scene tokens, sun 'sun' | 'moon', cl clouds, st stars,
     hz horizon ridges back to front [kind q|l|b|a, unit width, heights, tone, hang from the top, move up], lm landmarks, pr props
     (cycled down the sides), sm small companions set in front of some props, tx ground texture [[kind tuft|dot|spark|bub|dash, tone]], pp a papel picado garland (tones),
     rays light shafts from the top (under water).
     job (G-PROPS) the prop that shows the world's job done: one stands beside each learned lesson stop (planks, shells, fuel ...).
   SCN_W: every world id -> theme, or [theme, overrides]. */
var SCN_P = {
  tree: '18 56|k .1 e 1 0 16 3.5;n2 r -3.5 -22 7 22 2;n r -3.5 -22 4.5 22 2;g2 c 1 -33 17;g c -1.5 -35.5 14;g1 .7 c -7 -41 4.5',
  pine: '16 60|k .1 e 0 0 13 3;n2 r -2.5 -11 5 11 1.5;g2 p M0 -58L11 -36H6L16 -11H-16L-6 -36H-11Z;g p M0 -58L-11 -36H-6L-16 -11H2Z' +
    ';g1 .6 l 2 M-2 -51L-7 -40M-6 -30L-12 -17',
  bush: '20 24|k .1 e 0 0 19 3.5;g2 p M-18 0C-21 -10 -12 -17 -6 -14C-3 -22 9 -22 11 -13C18 -14 21 -5 18 0Z' +
    ';g p M-17 -2C-19 -10 -12 -16 -7 -13C-4 -20 7 -20 9 -12C13 -13 16 -7 13 -2Z;g1 .7 e -8 -12 4 2.5 @-20',
  flowers: '10 20|g2 l 1.6 M-6 0V-9M0 0V-13M6 0V-8;p c -6 -11 3.6;y c 0 -15 3.9;v1 c 6 -10 3.3;w .85 c -6 -11 1.3;o c 0 -15 1.5;w .85 c 6 -10 1.2',
  tulip: '9 30|g2 l 2 M0 0V-18;g p M0 -3Q-10 -8 -9 -18Q-2 -13 0 -3Z;r2 p M-7 -29L-3.5 -25L0 -29L3.5 -25L7 -29Q8 -16 0 -16Q-8 -16 -7 -29Z' +
    ';r p M-7 -29L-3.5 -25L0 -29L1.5 -26Q2 -18 -0.5 -17Q-7.5 -17 -7 -29Z;r1 .7 l 1.6 M-4.5 -24Q-5 -20 -3 -18.5',
  sunflower: '18 72|k .1 e 0 0 12 3;g2 r -1.6 -50 3.2 50 1.6;g p M0 -18Q-12 -22 -15 -31Q-4 -29 0 -18Z;g2 p M0 -26Q12 -28 14 -37Q4 -35 0 -26Z' +
    ';y2 e 0 -56 16 6.5;y2 e 0 -56 16 6.5 @45;y2 e 0 -56 16 6.5 @90;y2 e 0 -56 16 6.5 @135;y e -1 -57 13 5 @22;y e -1 -57 13 5 @112' +
    ';n2 c 0 -56 7;n c -1 -57 5.5;n1 .6 c -3 -59 1.8',
  rock: '14 16|k .1 e 0 0 14 3;e2 p M-13 0C-14 -9 -6 -14 1 -13C8 -12 14 -7 13 0Z;e p M-12 -2C-13 -9 -6 -12.5 0 -12C5 -11.5 9 -8 8 -2Z' +
    ';e1 .8 e -6 -8.5 3.5 2 @-20',
  mushroom: '12 22|k .1 e 0 0 10 2.5;m2 r -4 -12 8 12 3;m r -4 -12 6 12 3;r2 p M-12 -10C-12 -25 12 -25 12 -10Z' +
    ';r p M-12 -11C-12 -23 7 -25 9 -12Z;w c -5 -17 2.2;w c 3 -19 1.7;w c 7 -13 1.3',
  house: '20 42|k .1 e 0 0 20 3.5;m2 r -15 -23 30 23;m r -15 -23 23 23;r2 p M-19 -21L0 -40L19 -21Z;r p M-19 -21L0 -40L3 -37L-13 -21Z' +
    ';e2 r 7 -40 5 9;n2 r -4 -13 8 13 2;b1 r -12 -18 6 6 1;b1 r 7 -18 5 6 1;w .5 r -12 -18 2.5 2.5 1',
  topiary: '12 44|k .1 e 0 0 11 2.5;n2 r -8 -10 16 10 2;n r -8 -10 12 10 2;n2 r -1.5 -16 3 7;g2 c 0 -26 11;g c -1.5 -27.5 9;g1 .7 c -5 -32 3' +
    ';g2 p M0 -44L6 -36H-6Z;g p M0 -44L-6 -36H1Z',
  lolli: '14 52|k .1 e 0 0 9 2.5;w2 r -1.6 -38 3.2 38 1.6;w r -1.6 -38 2 38 1;p2 c 0 -40 13;p c -1.5 -41.5 11' +
    ';w .85 l 2.6 M-1.5 -41.5m-1 0a1.6 1.6 0 1 1 3.2 0a4.2 4.2 0 1 1 -7.6 0a6.8 6.8 0 1 1 12.4 0;w .6 c -7 -46 2.4',
  cane: '10 48|k .1 e 0 0 8 2.5;w2 l 7.5 M3.5 0V-31A7 7 0 0 0 -10.5 -31;w l 6 M2 0V-31A7 7 0 0 0 -12 -31' +
    ';r l 6/4.5,4.5 M2 0V-31A7 7 0 0 0 -12 -31;w .8 l 1.4 M0.8 -3V-28',
  gum: '12 20|k .1 e 0 0 12 2.5;p2 p M-11 0C-12 -19 12 -19 11 0Z;p p M-11 -1.5C-12 -16 7 -17.5 7.5 -2Z;w .7 e -5 -10 2.6 1.6 @-35' +
    ';w .8 c 1 -7 .9;w .8 c -6 -4 .8;w .8 c 4 -12 .8',
  cupcake: '13 34|k .1 e 0 0 11 2.5;p2 p M-10 -12L-7 0H7L10 -12Z;p p M-10 -12L-7 -1H2L3 -12Z;m2 c 0 -16 11;m c -2 -18 9' +
    ';m c 0 -26 6;r c 1 -32 3.4;r1 .7 c 0 -33 1.1;w .7 c -6 -21 2',
  clocktower: '20 88|k .1 e 0 0 18 3.5;e2 r -12 -66 24 66;e r -12 -66 17 66;w .35 r -10 -64 3 62 1.5;r2 p M-15 -64L0 -86L15 -64Z' +
    ';r p M-15 -64L0 -86L2 -64Z;y2 c 0 -48 10;w c 0 -48 8;k2 l 1.8 M0 -48V-54M0 -48H4.5;b1 r -3 -32 6 9 3;n3 r -4.5 -14 9 14 4.5',
  lamp: '7 48|k .1 e 0 0 7 2;k2 r -1.6 -42 3.2 42 1.2;k2 r -5 -47 10 6 2.5;y1 .45 c 0 -38 7;y c 0 -39 3.6;w .8 c -1 -40 1.2',
  coral: '15 34|k .1 e 0 0 13 2.5;p2 l 5 M0 0V-12L-8 -22V-31M0 -12L7 -21V-32M-8 -22L-13 -17V-23M7 -21L12 -16V-23' +
    ';p l 3.4 M-1 -1V-12L-9 -22V-31M-1 -12L6 -21V-32M-9 -22L-14 -17V-23M6 -21L11 -16V-23;p1 .8 c -9 -31 1.8;p1 .8 c 6 -32 1.8',
  fan: '15 30|k .1 e 0 0 12 2.5;v2 p M-1 0L-14 -16C-16 -30 14 -32 14 -16Z;v p M-1 -1L-14 -17C-15 -28 8 -31 9 -18Z' +
    ';v1 .7 l 1.2 M-1 -2L-9 -24M-1 -2L-1 -28M-1 -2L7 -24',
  weed: '9 42|g2 l 4.5 M0 0C-7 -10 6 -18 0 -28C-4 -34 3 -38 1 -42;g l 2.8 M-1 0C-8 -10 5 -18 -1 -28C-5 -34 2 -38 0 -42' +
    ';g2 l 3.5 M5 0C1 -8 10 -14 6 -22;g l 2.2 M4.5 0C.5 -8 9.5 -14 5.5 -22',
  fish: '16 34|o2 e 0 -24 10 7;o p M8 -24L17 -30V-18Z;o e -1.5 -25.5 8 5;o1 .7 e -3 -28 3.2 1.4 @-10;k c -5 -25 1.5;w c -5.5 -25.5 .5',
  shell: '10 14|k .1 e 0 0 10 2;p2 p M-9 0C-10 -15 10 -15 9 0Z;p1 p M-8 -1.5C-9 -13 5 -14 5.5 -2Z;p2 l 1 M0 -1V-11M-4 -1L-6 -9M4 -1L5.5 -9',
  star: '11 22|k .1 e 0 0 10 2;o2 p M0 -22L2.7 -14.7L10.5 -14.4L4.4 -9.6L6.5 -2.1L0 -6.4L-6.5 -2.1L-4.4 -9.6L-10.5 -14.4L-2.7 -14.7Z' +
    ';o p M-1 -21L1.2 -15.1L7.6 -14.8L2.6 -10.8L4.3 -4.7L-1 -8.2L-6.3 -4.7L-4.6 -10.8L-9.6 -14.8L-3.2 -15.1Z;o1 .8 c -2 -14 1.6',
  planet: '20 40|o2 c 0 -22 12;o c -2 -24 10;o1 .6 c -6 -28 3.4;o2 .5 e 3 -18 4 2;y o 2.6 0 -22 20 5.5 @-16;y1 .7 l 1.4 M-17 -21Q-14 -27 -8 -29',
  rocket: '16 62|k .1 e 0 0 10 2.5;r2 p M-8 -22L-15 -8V-4L-7 -10Z;r2 p M8 -22L15 -8V-4L7 -10Z;w2 p M-9 -10C-11 -34 -4 -50 0 -58C4 -50 11 -34 9 -10Z' +
    ';w p M-9 -10C-11 -34 -4 -50 0 -58C2 -50 4 -34 3 -10Z;r p M-5.5 -49C-3 -54 -1.5 -56.5 0 -58C1.5 -56.5 3 -54 5.5 -49Z;b2 c 0 -34 5.5;b1 c -.8 -34.8 3.8' +
    ';o p M-5 -9L0 3L5 -9Z;y p M-2.5 -9L0 -2L2.5 -9Z',
  crater: '16 10|e2 e 0 -3 15 5;e3 .45 e 1 -2.5 10 3;e1 .7 l 1.4 M-12 -5A12 4 0 0 1 4 -7.5',
  spark: '8 26|y p M0 -26Q1 -19 7 -18Q1 -17 0 -10Q-1 -17 -7 -18Q-1 -19 0 -26Z;w .7 c -.5 -19 1.3',
  palm: '24 62|k .1 e 2 0 14 3;n2 l 6.5 M0 0C2 -20 -2 -38 4 -50;n l 3.6 M-1.2 0C.8 -20 -3.2 -38 2.8 -50' +
    ';g2 p M4 -50C14 -60 26 -54 28 -42C20 -50 12 -50 4 -50Z;g2 p M4 -50C-6 -58 -18 -54 -22 -44C-12 -50 -4 -50 4 -50Z' +
    ';g p M4 -50C-2 -64 -14 -66 -22 -62C-10 -58 -2 -54 4 -50Z;g p M4 -50C8 -64 20 -68 26 -62C16 -60 8 -56 4 -50Z;n3 c 1.5 -47.5 2.6;n3 c 6 -47 2.4',
  chest: '16 26|k .1 e 0 0 16 3;n2 r -14 -15 28 15 2;n r -14 -15 22 15 2;n2 p M-15 -15C-15 -26 15 -26 15 -15Z' +
    ';n1 p M-15 -15C-15 -25 9 -26 9.5 -15Z;y2 r -15 -16 30 3;y r -2.5 -18 5 7 1.5;y1 .8 c -10 -21 1.6',
  ship: '28 54|n2 p M-26 -8L-19 0H19L26 -8Z;n p M-26 -8L-19 -1.5H12L15 -8Z;n3 r -1.2 -50 2.4 42;w2 p M2 -46Q16 -32 20 -14H2Z' +
    ';w p M-1 -46Q-14 -32 -19 -14H-1Z;r p M1 -50L12 -46.5L1 -43Z;w .5 l 1.2 M-22 -5H8',
  mountain: '30 58|k .1 e 0 0 28 4;e2 p M-30 0L-3 -56L30 0Z;e p M-30 0L-3 -56L-1 -40L-6 0Z;w2 p M-3 -56L7 -36L2 -38L-2 -34L-6 -38L-12 -38Z' +
    ';w p M-3 -56L-1 -39L-6 -38L-12 -38Z',
  flag: '9 32|k .1 e 0 0 6 2;e3 r -1.1 -31 2.2 31 1;r p M1.1 -30L14 -25.5L1.1 -21Z;r2 p M1.1 -25.5L14 -25.5L1.1 -21Z',
  gear: '18 36|k .1 e 0 0 14 3;b2 o 8/5.5,5.5 0 -18 14 14;b2 c 0 -18 14;b c -1.5 -19.5 12;b3 c 0 -18 4.5;b1 .7 l 2 M-9 -24A10 10 0 0 1 -3 -29',
  crate: '14 26|k .1 e 0 0 14 3;t2 r -12 -22 24 22 2;t r -12 -22 18 22 2;t3 .6 l 1.4 M-12 -11H12M-6 -22V0M2 -22V0;t1 .8 l 1.6 M-10 -20H4',
  factory: '30 70|k .1 e 0 0 30 4;r2 r 13 -58 9 30;r r 13 -58 6.5 30;w2 c 21 -64 5.5;w c 25 -72 7;w c 19 -66 4;e2 r -28 -30 56 30' +
    ';e r -28 -30 44 30;b2 p M-28 -30L-18 -40V-30L-8 -40V-30L2 -40V-30L12 -40V-30L22 -40V-30Z;y1 r -22 -23 8 8 1;y1 r -9 -23 8 8 1;n2 r 6 -14 9 14 2',
  cactus: '14 46|k .1 e 0 0 11 2.5;g2 l 6.5 M-5 -20H-10V-31;g2 l 6.5 M5 -14H10V-25;g2 r -5.5 -42 11 42 5.5;g r -5.5 -42 8 42 4' +
    ';g l 3.6 M-6 -21H-10.5V-31M6 -15H9.5V-25;g1 .7 l 1.6 M-2.5 -37V-8;p c 0 -43 3',
  pyramid: '32 46|k .1 e 0 0 32 4;t2 p M0 -44L32 0H5Z;t p M0 -44L5 0H-32Z;t3 .45 l 1.2 M-22 -14H2.5M-12 -28H3.5;t1 .7 l 1.6 M-2 -40L-26 -4',
  dune: '26 14|t p M-26 0C-14 -16 6 -16 26 0Z;t2 p M-2 -12C8 -12 16 -7 26 0H6Z;t1 .7 l 1.4 M-18 -5C-12 -10 -6 -12 -2 -12',
  volcano: '36 66|k .1 e 0 0 34 4;n2 p M-34 0L-10 -48H10L34 0Z;n p M-34 0L-10 -48H-1L-6 0Z' +
    ';r p M-10 -48H10L7 -44L4 -38L1 -43L-3 -35L-6 -44Z;o l 3 M3 -44L7 -30;y .8 l 1.4 M-7 -47H6;e1 .8 c -2 -56 6;e1 .8 c 6 -63 8;w .6 c -4 -58 2.6',
  crystal: '14 36|k .1 e 0 0 13 2.5;v2 p M-3 0V-24L3 -34L9 -24V0Z;v1 p M-3 0V-24L3 -34V0Z;c2 p M-13 0V-12L-9 -19L-5 -12V0Z' +
    ';c1 p M-13 0V-12L-9 -19V0Z;w .8 l 1.4 M0 -24V-8',
  isle: '24 46|n2 p M-22 -16C-16 -2 -6 4 2 6C6 -2 16 -6 22 -16Z;n p M-21 -16C-15 -4 -6 1 0 2C2 -6 6 -12 8 -16Z;g2 e 0 -16 24 5;g e -2 -17 21 3.8' +
    ';b2 r -6 -40 12 22;b r -6 -40 8 22;b3 p M-8 -40L0 -48L8 -40Z;y1 r -3 -34 3.5 4.5;y1 r -3 -27 3.5 4.5',
  balloon: '12 50|r2 c 0 -36 12;r c -1.5 -37.5 10.5;y l 2.2 M0 -48Q-6 -36 0 -24M-6 -46Q-12 -36 -6 -26;w .6 e -6 -41 2.4 3.6;k2 .5 l .9 M-9 -29L-4 -18M9 -29L4 -18' +
    ';n r -4.5 -18 9 7 2',
  cloud: '24 22|w2 p M-22 0C-26 -8 -16 -14 -10 -10C-8 -20 6 -20 8 -11C14 -15 24 -9 20 0Z;w p M-21 -2C-24 -9 -15 -13 -10 -10.5C-8 -18.5 5 -18.5 6.5 -11C11 -14 18 -9 16 -2Z',
  galaxy: '22 36|v1 .5 e 0 -18 21 8 @-15;w .9 l 2 M0 -18m-2 0a3 2 -15 1 1 5 -1a8 4 -15 1 1 -13 2a14 6 -15 1 1 24 -4;y c 0 -18 3.6;w .8 c -.8 -18.8 1.4',
  umbrella: '19 46|k .1 e 0 0 10 2.5;w2 l 2.2 M2 0L-1 -36;r2 p M-19 -34C-15 -50 15 -51 19 -37Z;r p M-19 -34C-15 -48 1 -51 6 -41Z' +
    ';w p M-9 -36C-8 -45 -3 -49 0 -49C-1 -45 -2 -41 -3 -37Z;w .6 l 1.4 M-15 -38C-13 -43 -10 -46 -6 -48',
  bucket: '12 26|k .1 e 0 0 10 2.5;b2 p M-8 -14L-6 0H6L8 -14Z;b p M-8 -14L-6 0H2L3 -14Z;b1 r -9 -16 18 3 1.5;k2 .6 l 1.2 M-8 -15C-8 -24 8 -24 8 -15' +
    ';y2 l 2.4 M11 0L4 -20;y p M3 -27L8.5 -25.5L6 -18.5L1.5 -20Z',
  pencils: '13 42|k .1 e 0 0 12 2.5;y l 4.5 M-4 -18L-7 -34;r l 4.5 M1 -18V-38;g l 4.5 M5 -18L9 -32;t1 c -7.2 -35.5 2.3;t1 c 1 -39.5 2.3;t1 c 9.3 -33.5 2.3' +
    ';b2 r -10 -19 20 19 2;b r -10 -19 15 19 2;b1 .7 r -8 -17 3 15 1.5',
  books: '16 28|k .1 e 0 0 16 3;r2 r -14 -8 28 8 1.5;r r -14 -8 23 8 1.5;b2 r -12 -16 25 8 1.5;b r -12 -16 20 8 1.5;g2 r -13 -24 24 8 1.5' +
    ';g r -13 -24 19 8 1.5;m p M9 -7h4v6h-4zM8.5 -15h3.5v6h-3.5zM6.5 -23h3.5v6h-3.5z;w .5 l 1.2 M-11 -21H2',
  tower: '15 66|k .1 e 0 0 14 3;e2 r -10 -46 20 46;e r -10 -46 14 46;e2 r -12 -52 24 7 1;e r -12 -52 18 7 1;v2 p M-13 -52L0 -66L13 -52Z' +
    ';v p M-13 -52L0 -66L2 -52Z;k2 r -2.5 -36 5 9 2.5;n3 r -4 -14 8 14 4',
  castle: '34 74|k .1 e 0 0 34 4;e2 r -20 -30 40 30;e r -20 -30 32 30;n3 p M-6 0V-12A6 6 0 0 1 6 -12V0Z;e2 r -32 -50 16 50;e r -32 -50 12 50' +
    ';e2 r 16 -50 16 50;e r 16 -50 12 50;v2 p M-34 -50L-24 -66L-14 -50Z;v p M-34 -50L-24 -66L-23 -50Z;v2 p M14 -50L24 -66L34 -50Z' +
    ';v p M14 -50L24 -66L25 -50Z;r p M24 -66V-74L31 -71L24 -68Z;k2 r -26 -38 4 7 2;k2 r 22 -38 4 7 2',
  fountain: '22 38|k .1 e 0 0 21 3.5;e2 p M-20 -10H20L16 0H-16Z;e p M-20 -10H12L10 0H-16Z;c1 e 0 -10 18 3.4;e r -3 -26 6 16 1.5' +
    ';c .9 l 2.4 M0 -27C-6 -38 -13 -32 -15 -12M0 -27C6 -38 13 -32 15 -12;c1 c 0 -29 4;w .8 c -1 -30 1.4',
  pinata: '16 58|n3 l 1.2 M0 -58V-44;o2 p M0 -45L3.5 -36.9L12.4 -36L5.7 -30.1L7.6 -21.5L0 -26L-7.6 -21.5L-5.7 -30.1L-12.4 -36L-3.5 -36.9Z' +
    ';o p M-1 -44L1.9 -37L9.5 -36.4L3.8 -31.5L5.5 -24.1L-1 -28L-7.5 -24.1L-5.8 -31.5L-11.5 -36.4L-3.9 -37Z;p c 0 -32 3.4' +
    ';p l 2 M-6 -23L-9 -10M0 -26V-12M6 -23L9 -11;c l 2 M-3 -25L-4 -14M3 -25L4 -13',
  pballoons: '12 52|k2 .5 l .9 M0 0L-6 -30M0 0L1 -36M0 0L7 -28;r c -6 -34 6.5;y c 1 -41 6.5;c c 7 -32 6.5;w .6 c -8 -36 1.8;w .6 c -1 -43 1.8;w .6 c 5 -34 1.8',
  trophy: '16 46|k .1 e 0 0 12 2.5;n2 r -10 -8 20 8 2;n r -10 -8 15 8 2;y2 r -3 -18 6 10;y2 l 3 M-10 -38C-18 -38 -16 -26 -7 -26M10 -38C18 -38 16 -26 7 -26' +
    ';y2 p M-11 -44H11C11 -28 6 -20 0 -20C-6 -20 -11 -28 -11 -44Z;y p M-11 -44H5C5 -29 2 -21 0 -20.5C-6 -21 -11 -28 -11 -44Z;y1 .8 l 2 M-7 -40C-7 -33 -5 -28 -3 -26',
  snowman: '14 42|k .1 e 0 0 12 2.5;w2 c 0 -11 11;w c -1.5 -12.5 9;w2 c 0 -29 8;w c -1 -30 6.6;k c -3 -31 1.1;k c 2 -31 1.1;o p M0 -28.5L6 -27.5L0 -26.5Z' +
    ';r l 3 M-6 -22H6;n2 l 1.4 M-9 -15L-16 -21M9 -15L15 -22',
  rainbow: '28 32|r l 4 M-24 0A24 24 0 0 1 24 0;o l 4 M-20 0A20 20 0 0 1 20 0;y l 4 M-16 0A16 16 0 0 1 16 0;g l 4 M-12 0A12 12 0 0 1 12 0' +
    ';b l 4 M-8 0A8 8 0 0 1 8 0;w c -24 -1 5;w c -18 1 4;w c 21 -1 5;w c 26 1 4',
  building: '14 58|k .1 e 0 0 14 3;b2 r -12 -54 24 54;b r -12 -54 17 54;e2 r -1 -60 2 6;b1 p M-9 -50h4v5h-4zM-1 -50h4v5h-4zM-9 -40h4v5h-4zM-1 -40h4v5h-4z' +
    'M-9 -30h4v5h-4zM-1 -30h4v5h-4zM-9 -20h4v5h-4zM-1 -20h4v5h-4z;n3 r -3 -9 6 9 1.5',
  traffic: '7 46|k .1 e 0 0 6 2;k2 r -1.5 -30 3 30 1;k r -6 -46 12 20 3;r c 0 -41 2.6;y .45 c 0 -36 2.6;g .45 c 0 -31 2.6;w .4 c -.8 -41.8 .9',
  sign: '15 38|k .1 e 0 0 10 2.5;n2 r -2 -34 4 34 1.5;n p M-14 -31H8L12 -27L8 -23H-14Z;n2 p M14 -19H-6L-10 -15L-6 -11H14Z;n1 .8 l 1.4 M-12 -29H6',
  flask: '13 32|k .1 e 0 0 11 2.5;e1 r -3.5 -30 7 12 1;c1 p M-3.5 -19L-11 -3C-12 0 -11 1 -9 1H9C11 1 12 0 11 -3L3.5 -19Z' +
    ';g p M-7.6 -10H7.6L11 -3C12 0 11 1 9 1H-9C-11 1 -12 0 -11 -3Z;g2 p M3 -10H7.6L11 -3C12 0 11 1 9 1H6Z;w c -3 -6 1.6;w c 2 -3 1.1;w .7 l 1.6 M-5 -16L-9 -6',
  bulb: '12 38|y1 .4 c 0 -26 15;y c 0 -26 11;y1 c -1.5 -27.5 8;e2 r -5 -15 10 8 2;e3 l 1.2 M-5 -12H5;y2 l 1.4 M-3 -21L-1 -27L1 -21L3 -27;w .8 c -5 -31 2.6',
  dome: '28 62|k .1 e 0 0 28 4;e2 r -20 -24 40 24;e r -20 -24 32 24;w2 p M-22 -24C-22 -52 22 -52 22 -24Z;w p M-22 -24C-22 -50 4 -52 8 -26Z' +
    ';b3 p M-3 -48C-1 -48.5 2 -48 3 -47.5V-24H-3Z;e2 l 4.5 M2 -40L22 -56;n3 r -4 -14 8 14 4;w .7 l 1.6 M-17 -28C-17 -38 -12 -44 -6 -46',
  tele: '16 44|k .1 e 0 0 12 2.5;k2 l 1.6 M0 -20L-9 0M0 -20L9 0M0 -20V0;b2 l 9 M-11 -26L12 -38;b l 5.5 M-12 -27.5L7 -37.5;c1 c 12.5 -38.5 3.4',
  kite: '12 50|k2 .6 l 1 M2 -20C-4 -12 6 -8 0 0;p c -1 -9 1.8;y c 2 -4 1.8;r2 p M0 -50L11 -36L2 -18L-10 -34Z;r p M0 -50L2 -34.5L2 -18L-10 -34Z;y l 1 M0 -50L2 -18M-10 -34L11 -36',
  maracas: '14 34|r2 l 2.6 M-4 0L-8 -16;g2 l 2.6 M5 0L9 -16;r e -9.5 -22 6 8 @-15;g e 10.5 -22 6 8 @15;y l 1.6 M-14 -24L-6 -18M6 -18L14 -24;w .6 c -11 -26 1.6;w .6 c 9 -26 1.6',
  // G-PROPS (v187): the job done at a learned lesson stop (SCN_T job; SCN.draw places one beside the stop)
  planks: '16 20|k .1 e 0 0 16 3;n2 p M-15 0V-6H14V0ZM-13 -6.5V-12.5H16V-6.5ZM-14 -13V-19H12V-13Z;n p M-15 -1V-6H10V-1ZM-13 -7.5V-12.5H12V-7.5ZM-14 -14V-19H8V-14Z;t1 .7 l 1.4 M-13 -4.5H6M-11 -11H9M-12 -17.5H4',
  shells: '15 25|k .1 e 0 0 14 3;p2 p M-7 -11H-3L3 -17C3 -24 -13 -24 -13 -17ZM3 -11H7L14 -18C14 -26 -4 -26 -4 -18Z;p1 p M-7.5 -12H-4L1.5 -17.5C1.5 -23 -12.5 -23.5 -13 -17.5ZM2.5 -12H6L12 -18.5C12 -25 -3.5 -25.5 -4 -18.5Z;p2 .7 l 1 M-5 -11L-10 -19M-5 -11V-21.5M-5 -11L0 -19M5 -11L0 -21M5 -11V-23.5M5 -11L10 -21;n2 p M-14 -12L-11 0H11L14 -12Z;n p M-14 -12L-11 -1H6L8.5 -12Z;n3 .45 l 1.2 M-12.5 -8H12.5M-11.5 -4H11.5',
  fuel: '11 30|k .1 e 0 0 11 2.5;e2 r -4 -29 8 6 1.5;r2 r -10 -24 20 24 3;r r -10 -24 16 23 3;y p M2 -20L-4 -11H0L-2 -4L5 -14H1Z;r1 .7 l 1.6 M-7 -20V-6',
  apples: '15 24|k .1 e 0 0 15 3;r2 p M-12 -13a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0M-1 -14a5.5 5.5 0 1 0 11 0a5.5 5.5 0 1 0 -11 0;r p M-11.8 -13.8a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0M-0.8 -14.8a4.5 4.5 0 1 0 9 0a4.5 4.5 0 1 0 -9 0;t2 r -14 -12 28 12 2;t r -14 -12 23 11 2;t2 .6 l 1.2 M-12 -6H8;w .6 c -9 -16 1.3',
  bricks: '16 16|k .1 e 0 0 16 3;r2 p M-15 0V-7H-5V0ZM-4 0V-7H6V0ZM7 0V-7H16V0ZM-10 -8V-15H0V-8ZM1 -8V-15H11V-8Z;r p M-15 -1V-7H-6.5V-1ZM-4 -1V-7H4.5V-1ZM7 -1V-7H14.5V-1ZM-10 -9V-15H-1.5V-9ZM1 -9V-15H9.5V-9Z;r1 .7 l 1.2 M-13.5 -5.5H-9M-2.5 -5.5H2M8.5 -5.5H13M-8.5 -13.5H-4M2.5 -13.5H7',
  jar: '11 28|k .1 e 0 0 11 2.5;c1 .55 r -10 -23 20 23 5;p p M-7.4 -6a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M-2.2 -14a3.2 3.2 0 1 0 6.4 0a3.2 3.2 0 1 0 -6.4 0;y p M0.1 -7a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0M-7.5 -15a3 3 0 1 0 6 0a3 3 0 1 0 -6 0;v r -8 -28 16 5 2;w .7 l 1.6 M-7 -19V-6',
  gems: '16 26|k .1 e 0 0 16 3;v p M-10 -15L-6 -24L-2 -15Z;c p M-3 -15L2.5 -26L8 -15Z;w .6 l 1.2 M-6.5 -21L-7 -16M1.5 -22.5L.5 -16;e2 p M-15 -16L-11 -4H11L15 -16Z;e p M-15 -16L-11 -5H6L9 -16Z;w .7 l 1.4 M-12 -13L-10 -7;k2 p M-11 -2.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0M5 -2.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0',
  parcel: '16 24|k .1 e 0 0 15 3;t p M-13 0V-18H9V0Z;t2 p M9 0V-18L15 -22V-4Z;t1 p M-13 -18L-7 -22H15L9 -18Z;r l 2.4 M-2 0V-18L4 -22;r p M4 -22C-1 -28 -5 -24 4 -22C13 -24 9 -28 4 -22Z',
  logs: '14 25|k .1 e 0 0 14 3;n2 p M-13 -6.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M0 -6.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0M-6.5 -17.5a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0;t1 p M-11.9 -7.3a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0M1.1 -7.3a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0M-5.4 -18.3a4.6 4.6 0 1 0 9.2 0a4.6 4.6 0 1 0 -9.2 0;n2 .5 p M-8.8 -7.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0M4.2 -7.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0M-2.3 -18.3a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0'
};
var SCN_V = {
  treeO: ['tree', 'g', 'o'], treeP: ['tree', 'g', 'p'], treeY: ['tree', 'g', 'y'], houseB: ['house', 'r', 'b'], houseG: ['house', 'r', 'g'],
  gumG: ['gum', 'p', 'g'], gumC: ['gum', 'p', 'c'], gumY: ['gum', 'p', 'y'], lolliC: ['lolli', 'p', 'c'], lolliV: ['lolli', 'p', 'v'],
  coralO: ['coral', 'p', 'o'], fanC: ['fan', 'v', 'c'], fishB: ['fish', 'o', 'y'], crystalP: ['crystal', 'v', 'p'], crystalB: ['crystal', 'v', 'b'],
  buildingO: ['building', 'b', 'o'], buildingG: ['building', 'b', 'g'], balloonB: ['balloon', 'r', 'b'], balloonG: ['balloon', 'r', 'g'],
  planetC: ['planet', 'o', 'c'], planetP: ['planet', 'o', 'p'], umbrellaB: ['umbrella', 'r', 'b'], tulipY: ['tulip', 'r', 'y'],
  tulipV: ['tulip', 'r', 'v'], flagB: ['flag', 'r', 'b'], gearO: ['gear', 'b', 'o'], starY: ['star', 'o', 'y'], kiteB: ['kite', 'r', 'b'],
  crateB: ['crate', 't', 'n'], towerB: ['tower', 'v', 'b']
};
var SCN_T = {
  town: { job: 'bricks', sm: ['bush', 'flowers'], sky: ['sky', 'sky-1'], g: ['green', 'green-2'], sun: 'sun', cl: 2, hz: [['q', 120, [26, 16, 22], 'g1 .45'], ['q', 170, [12, 18], 'green']],
    lm: ['house', 'houseB'], pr: ['tree', 'houseB', 'bush', 'flowers', 'house', 'treeY'], tx: [['tuft', 'g2']] },
  garden: { job: 'planks', sm: ['flowers', 'bush'], sky: ['sky', 'sky-1'], g: ['green', 'green-2'], sun: 'sun', cl: 1, hz: [['a', 70, [16, 22, 12], 'g1 .5'], ['q', 160, [10, 16], 'green']],
    lm: ['topiary', 'tulip'], pr: ['tulip', 'bush', 'topiary', 'tulipY', 'flowers', 'tulipV'], tx: [['tuft', 'g2'], ['dot', 'p1']] },
  meadow: { job: 'apples', sm: ['flowers', 'bush'], sky: ['sky', 'sky-1'], g: ['green', 'green-2'], sun: 'sun', cl: 2, hz: [['q', 110, [30, 18, 26], 'g1 .45'], ['q', 150, [14, 22, 10], 'green']],
    lm: ['sunflower', 'tree'], pr: ['tree', 'flowers', 'bush', 'sunflower', 'tulip', 'treeY'], tx: [['tuft', 'g2'], ['dot', 'y']] },
  candy: { job: 'jar', sm: ['gum', 'gumC'], sky: ['candy', 'candy-1'], g: ['pink', 'pink-2'], sun: 'sun', cl: 2, hz: [['a', 60, [18, 26, 14], 'p1 .7'], ['q', 140, [12, 18], 'pink']],
    lm: ['lolli', 'cane'], pr: ['lolli', 'gumG', 'cane', 'cupcake', 'lolliC', 'gumY', 'lolliV', 'gum'], tx: [['dash', 'c'], ['dash', 'y']] },
  clock: { job: 'parcel', sm: ['bush', 'flowers'], sky: ['sky', 'sky-1'], g: ['sun', 'sun-2'], sun: 'sun', cl: 2, hz: [['b', 46, [26, 38, 20, 32], 'e1 .55'], ['q', 160, [10, 14], 'sun']],
    lm: ['clocktower', 'tree'], pr: ['tree', 'lamp', 'bush', 'house', 'flowers', 'treeO'], tx: [['dot', 't1']] },
  reef: { job: 'shells', sm: ['shell', 'rock'], sky: ['sea-1', 'sea'], g: ['sea', 'sea-2'], rays: 1, hz: [['a', 80, [14, 20, 10], 'c1 .6'], ['q', 150, [8, 12], 'sea']],
    lm: ['coral', 'fan'], pr: ['coral', 'weed', 'fish', 'shell', 'fanC', 'coralO', 'fishB', 'star'], tx: [['bub', 'w']] },
  space: { job: 'fuel', sm: ['crater'], sky: ['night', 'night-1'], g: ['lilac', 'lilac-2'], sun: 'moon', st: 12, hz: [['a', 90, [10, 16, 8], 'v1 .7'], ['q', 170, [8, 12], 'lilac']],
    lm: ['rocket', 'planet'], pr: ['planet', 'crater', 'spark', 'planetC', 'rocket', 'crater'], tx: [['spark', 'y1']] },
  bay: { job: 'shells', sm: ['shell', 'rock'], sky: ['sky', 'sky-1'], g: ['sand', 'sand-2'], sun: 'sun', cl: 2, hz: [['q', 70, [2, 3], 'c1 .8', 0, -22], ['q', 180, [8, 12], 'sand']],
    lm: ['ship', 'palm'], pr: ['palm', 'chest', 'shell', 'rock', 'star', 'umbrellaB'], tx: [['dot', 't2']] },
  mountain: { job: 'logs', sm: ['rock', 'bush'], sky: ['sky', 'sky-1'], g: ['green', 'green-2'], sun: 'sun', cl: 2, hz: [['l', 90, [44, 30, 52, 36], 'e1 .7'], ['q', 140, [14, 20], 'green']],
    lm: ['mountain', 'pine'], pr: ['pine', 'rock', 'mountain', 'pine', 'bush', 'flagB'], tx: [['tuft', 'g2']] },
  forest: { job: 'logs', sm: ['mushroom', 'bush'], sky: ['sky', 'sky-1'], g: ['mint', 'mint-2'], sun: 'sun', cl: 1, hz: [['l', 26, [26, 34, 22, 30], 'g1 .55'], ['q', 150, [12, 18], 'mint']],
    lm: ['tree', 'mushroom'], pr: ['pine', 'tree', 'mushroom', 'bush', 'treeY', 'rock'], tx: [['tuft', 'g2']] },
  factory: { job: 'parcel', sm: ['crate'], sky: ['sky', 'sky-1'], g: ['stone', 'stone-2'], sun: 'sun', cl: 2, hz: [['b', 40, [30, 44, 22, 36], 'b1 .4'], ['q', 170, [8, 12], 'stone']],
    lm: ['factory', 'gear'], pr: ['gear', 'crate', 'lamp', 'gearO', 'crateB', 'bush'], tx: [['dot', 'e1']] },
  desert: { job: 'bricks', sm: ['rock'], sky: ['dusk', 'dusk-1'], g: ['sand', 'sand-2'], sun: 'sun', hz: [['q', 160, [22, 30, 16], 't1 .8'], ['q', 200, [10, 16], 'sand']],
    lm: ['pyramid', 'cactus'], pr: ['cactus', 'rock', 'dune', 'cactus', 'dune', 'pyramid'], tx: [['dot', 't2']] },
  volcano: { job: 'gems', sm: ['rock'], sky: ['dusk', 'dusk-1'], g: ['peach', 'peach-2'], sun: 'sun', cl: 1, hz: [['l', 110, [36, 22, 44], 'n1 .3'], ['q', 160, [10, 14], 'peach']],
    lm: ['volcano', 'flask'], pr: ['rock', 'flask', 'crystal', 'volcano', 'rock', 'crystalP'], tx: [['dot', 'n1']] },
  caves: { job: 'gems', sm: ['rock', 'crystalP'], sky: ['lilac-2', 'lilac'], g: ['lilac', 'lilac-2'], hz: [['l', 34, [-18, -28, -12, -24], 'v1 .55', 1], ['q', 160, [10, 14], 'lilac']],
    lm: ['crystal', 'crystalB'], pr: ['crystal', 'rock', 'crystalB', 'mushroom', 'crystalP', 'rock'], tx: [['spark', 'w']] },
  skycity: { job: 'parcel', sm: ['cloud'], sky: ['sky', 'sky-1'], g: ['sky-1', 'sky'], sun: 'sun', hz: [['a', 70, [16, 24, 12], 'w'], ['a', 90, [10, 14], 'sky-1']],
    lm: ['isle', 'balloon'], pr: ['cloud', 'balloon', 'isle', 'kite', 'balloonB', 'balloonG', 'kiteB'], tx: [['dot', 'w']] },
  galaxy: { job: 'fuel', sm: ['spark'], sky: ['night', 'night-1'], g: ['blue', 'blue-2'], sun: 'moon', st: 14, hz: [['a', 100, [12, 8, 16], 'b1 .6'], ['q', 170, [8, 12], 'blue']],
    lm: ['galaxy', 'planetP'], pr: ['planet', 'galaxy', 'spark', 'planetC', 'crater', 'planetP'], tx: [['spark', 'y1']] },
  beach: { job: 'shells', sm: ['shell', 'starY'], sky: ['sky', 'sky-1'], g: ['sand', 'sand-2'], sun: 'sun', cl: 2, hz: [['q', 70, [2, 3], 'c1 .8', 0, -22], ['q', 180, [8, 12], 'sand']],
    lm: ['umbrella', 'bucket'], pr: ['bucket', 'shell', 'star', 'umbrellaB', 'palm', 'starY'], tx: [['dot', 't2']] },
  workshop: { job: 'planks', sm: ['books'], sky: ['dusk', 'dusk-1'], g: ['sand', 'sand-2'], sun: 'sun', cl: 1, hz: [['b', 24, [14, 16], 'n1 .5'], ['q', 180, [8, 10], 'sand']],
    lm: ['pencils', 'books'], pr: ['crate', 'books', 'pencils', 'gearO', 'lamp', 'crateB'], tx: [['dot', 'n1']] },
  library: { job: 'parcel', sm: ['books'], sky: ['candy', 'candy-1'], g: ['rose', 'rose-2'], sun: 'sun', cl: 1, hz: [['b', 22, [30, 24], 'e1 .6'], ['q', 170, [8, 12], 'rose']],
    lm: ['tower', 'books'], pr: ['books', 'lamp', 'towerB', 'bush', 'flag', 'books'], tx: [['dot', 'r1']] },
  island: { job: 'planks', sm: ['shell', 'rock'], sky: ['sky', 'sky-1'], g: ['sand', 'sand-2'], sun: 'sun', cl: 2, hz: [['q', 260, [2, 18, 3], 'c1 .8', 0, -22], ['q', 180, [8, 12], 'sand']],
    lm: ['palm', 'chest'], pr: ['palm', 'shell', 'rock', 'bush', 'star', 'palm'], tx: [['dot', 't2']] },
  legend: { job: 'gems', sm: ['spark'], sky: ['lilac-2', 'lilac'], g: ['lilac', 'lilac-2'], sun: 'moon', st: 6, hz: [['l', 120, [30, 20, 40], 'v1 .5'], ['q', 160, [10, 14], 'lilac']],
    lm: ['castle', 'crystal'], pr: ['tower', 'crystal', 'flagB', 'spark', 'flask', 'crystalP'], tx: [['spark', 'w']] },
  plaza: { job: 'parcel', sm: ['flowers'], sky: ['sky', 'sky-1'], g: ['peach', 'peach-2'], sun: 'sun', pp: ['p', 'y', 'c', 'g'], hz: [['b', 52, [28, 20, 34], 'o1 .45'], ['q', 180, [8, 10], 'peach']],
    lm: ['fountain', 'cactus'], pr: ['cactus', 'lamp', 'umbrella', 'flowers', 'pballoons', 'tree'], tx: [['dot', 'o1']] },
  fiesta: { job: 'jar', sm: ['flowers'], sky: ['dusk', 'dusk-1'], g: ['sun', 'sun-2'], sun: 'sun', pp: ['r', 'c', 'y', 'v'], hz: [['q', 70, [2, 3], 'c1 .8', 0, -22], ['q', 180, [8, 12], 'sun']],
    lm: ['pinata', 'palm'], pr: ['pballoons', 'maracas', 'palm', 'flowers', 'cactus', 'pinata'], tx: [['dash', 'p'], ['dash', 'c']] },
  repaso: { job: 'parcel', sm: ['spark'], sky: ['sky', 'sky-1'], g: ['blue', 'blue-2'], sun: 'sun', cl: 2, pp: ['y', 'b', 'r'], hz: [['a', 90, [14, 20], 'b1 .5'], ['q', 170, [8, 12], 'blue']],
    lm: ['trophy', 'flag'], pr: ['flag', 'pballoons', 'spark', 'flagB', 'trophy', 'starY'], tx: [['spark', 'y']] },
  tiempo: { job: 'apples', sm: ['flowers'], sky: ['sky', 'sky-1'], g: ['green', 'green-2'], sun: 'sun', cl: 2, hz: [['q', 130, [24, 16], 'g1 .45'], ['q', 160, [10, 16], 'green']],
    lm: ['rainbow', 'snowman'], pr: ['treeP', 'umbrellaB', 'tree', 'snowman', 'treeO', 'flowers'], tx: [['tuft', 'g2']] },
  city: { job: 'bricks', sm: ['bush'], sky: ['sky', 'sky-1'], g: ['stone', 'stone-2'], sun: 'sun', cl: 2, hz: [['b', 34, [40, 26, 54, 32, 46], 'b1 .4'], ['q', 180, [8, 10], 'stone']],
    lm: ['building', 'buildingO'], pr: ['buildingO', 'tree', 'lamp', 'traffic', 'buildingG', 'bush'], tx: [['dot', 'e1']] },
  nature: { job: 'apples', sm: ['mushroom', 'flowers'], sky: ['sky', 'sky-1'], g: ['mint', 'mint-2'], sun: 'sun', cl: 2, hz: [['l', 30, [24, 32, 20], 'g1 .55'], ['q', 150, [12, 18], 'mint']],
    lm: ['sign', 'pine'], pr: ['pine', 'mushroom', 'tree', 'flowers', 'rock', 'bush'], tx: [['tuft', 'g2']] },
  lab: { job: 'fuel', sm: ['flask'], sky: ['sky', 'sky-1'], g: ['sea', 'sea-2'], sun: 'sun', cl: 1, hz: [['b', 60, [24, 36], 'b1 .4'], ['q', 170, [8, 12], 'sea']],
    lm: ['flask', 'bulb'], pr: ['flask', 'bulb', 'gear', 'books', 'flask', 'tele'], tx: [['bub', 'c1']] },
  observatory: { job: 'fuel', sm: ['spark'], sky: ['night', 'night-1'], g: ['lilac', 'lilac-2'], sun: 'moon', st: 14, hz: [['q', 160, [26, 14, 30], 'v1 .6'], ['q', 170, [8, 12], 'lilac']],
    lm: ['dome', 'tele'], pr: ['tele', 'planet', 'spark', 'rock', 'planetC', 'spark'], tx: [['spark', 'y1']] }
};
var SCN_W = {
  m_tiny: 'town', m_shape: 'garden', m_meadow: 'meadow', m_candy: 'candy', m_clock: 'clock', m_reef: 'reef', m_space: 'space', m_bay: 'bay',
  m_mult: 'mountain', m_frac: 'forest', m_factory: 'factory', m_desert: 'desert', m_volcano: 'volcano', m_caves: 'caves', m_sky: 'skycity',
  m_galaxy: 'galaxy',
  r_abc: 'beach', r_meadow: ['meadow', { lm: ['sunflower', 'tulip'] }], r_candy: ['candy', { lm: ['cane', 'cupcake'] }],
  r_reef: ['reef', { lm: ['fan', 'weed'] }], r_space: ['space', { lm: ['planet', 'rocket'] }], r_workshop: 'workshop',
  r_summit: ['mountain', { lm: ['mountain', 'flag'], pr: ['pine', 'flag', 'rock', 'pine', 'mountain', 'bush'] }], r_library: 'library',
  r_island: 'island', r_legend: 'legend',
  e_plaza: 'plaza', e_fiesta: 'fiesta', e_repaso: 'repaso', e_casa: ['town', { lm: ['houseG', 'tree'], pr: ['houseG', 'flowers', 'tree', 'house', 'bush', 'treeP'] }],
  e_tiempo: 'tiempo', e_ciudad: 'city', e_frases: 'library', e_cuentos: 'repaso',
  d_nature: 'nature', d_lab: 'lab', d_cosmos: 'observatory'
};
/* ---------- spelling words (P2-19, CURRICULUM E-spell) ---------- */
/* SPELL_WORDS[lv] is one string per level, one word per line as `word|sentence`. The sentence holds the word exactly once (a capital
   letter at the start is fine); the app shows it with the word blanked out and speaks word, sentence, word.
   Homophones (their/there, knight/night ...) have sentences that only one of them fits. Words are a-z only, 12 letters at most,
   and pass the BAD filter (tools/test.js checks all of this). Level 1 has 40 words, levels 2 to 7 have 60.
   No days or months (R-01r): they need a capital, and the keyboard spells in small letters. */
const SPELL_WORDS={
1:`cat|The cat sat on the mat.
bed|I go to bed at night.
pig|The pig rolled in the mud.
hot|The soup is too hot to eat.
sun|The sun is up in the sky.
dog|My dog likes to run and play.
hat|She put a hat on her head.
cup|Please fill my cup with milk.
bus|We ride the bus to school.
fox|A red fox ran into the woods.
bug|I found a little bug on a leaf.
hen|The hen sat on her egg.
box|The toy is in the big box.
map|We looked at the map to find the park.
pen|Write your name with a pen.
van|Dad drove the van to the shop.
bag|Put your lunch in the bag.
rat|A rat ran under the barn.
nut|The squirrel ate a nut.
egg|She cracked the egg into a bowl.
tub|The baby splashed in the tub.
mug|He drank cocoa from a warm mug.
net|The fish swam into the net.
jam|I like jam on my toast.
lip|He bit his lip.
fin|The shark has a big fin.
log|A frog sat on the log.
mop|Please use the mop on the floor.
top|The ball is on the top shelf.
pot|Mom cooked soup in a pot.
red|My kite is red.
wet|The dog got wet in the rain.
yes|Can I have more? Yes, you can!
run|I can run very fast.
sit|Please sit down on the rug.
hop|The bunny will hop away.
dig|We dig a hole in the sand.
fan|A fan keeps us cool.
lid|Put the lid on the jar.
gum|Do not stick gum under the desk.`,
2:`ship|The ship sailed across the sea.
chat|We like to chat after lunch.
thin|The paper is very thin.
frog|The frog jumped into the pond.
duck|A duck swam on the lake.
bell|The school bell rang.
grass|The cows eat the green grass.
dress|She wore a red dress.
chip|I dropped a chip of wood.
shop|We went to the shop for bread.
fish|The fish swam in the bowl.
that|Look at that big dog.
this|This is my favorite book.
when|Tell me when you are ready.
with|Come and play with me.
crab|The crab walked on the sand.
drum|He beat the drum loudly.
flag|The flag waves in the wind.
step|Take one step forward.
clap|Clap your hands to the beat.
swim|I learned to swim last summer.
stop|Stop at the red light.
plan|We made a plan for the picnic.
trip|We took a trip to the zoo.
snap|I heard a twig snap.
skip|The girls skip rope at recess.
spot|The cat has a white spot.
clock|The clock on the wall says six.
truck|A big truck carried the sand.
sock|I lost one sock in the wash.
kick|Kick the ball to me.
neck|A giraffe has a long neck.
back|Put the book back on the shelf.
pack|Pack your bag for the trip.
rock|He found a smooth rock.
tick|I can hear the clock tick.
doll|She hugged her soft doll.
hill|We rolled down the hill.
mill|The old mill is by the river.
fill|Fill the glass with water.
well|I do not feel well today.
toss|Toss the ball to your friend.
moss|Green moss grows on the log.
miss|I miss my grandma.
fuss|The baby began to fuss.
glad|I am glad you came.
slip|Do not slip on the wet floor.
brush|Brush your teeth twice a day.
splash|The kids splash in the puddle.
chest|The pirate hid gold in a chest.
shell|I found a shell on the beach.
cloth|Wipe the table with a cloth.
film|We watched a film at school.
tent|We slept in a tent.
nest|A bird built a nest in the tree.
milk|I drink milk with my dinner.
gift|She gave me a gift.
sand|The sand is warm and soft.
lamp|Turn on the lamp to read.
jump|Can you jump over the rope?`,
3:`cake|We ate cake at the party.
kite|The kite flew high in the sky.
bike|I ride my bike to the park.
home|It is time to go home.
rose|A red rose grew by the gate.
bone|The dog buried a bone.
nose|A clown has a red nose.
game|Let us play a game.
five|I have five fingers on my hand.
nine|The clock struck nine.
plane|The plane flew over the town.
snake|A snake slid through the grass.
smile|Her smile is big and bright.
wave|Wave goodbye to Grandpa.
slide|We took turns on the slide.
stone|He skipped a stone on the lake.
rain|The rain tapped on the window.
boat|We rowed the boat to the shore.
tree|A bird sat in the tree.
train|The train rolled into the station.
snail|A snail moves very slowly.
road|The road winds up the hill.
soap|Wash your hands with soap.
moon|The moon shines at night.
book|I read a book before bed.
boot|He lost a boot in the snow.
cheese|I like cheese on my pizza.
tooth|My loose tooth fell out.
mail|The mail came early today.
seed|Plant a seed in the dirt.
leaf|A leaf floated down the stream.
feet|My feet are cold.
sheep|The sheep ate grass on the farm.
goat|The goat climbed the rocks.
coat|Wear your coat outside.
team|Our team won the game.
meat|We cooked meat on the grill.
beach|We built castles at the beach.
paint|Paint a picture of the sea.
wait|Please wait for me.
play|The children play at recess.
day|It was a sunny day.
gray|The sky turned gray.
light|Turn on the light.
night|The stars come out at night.
right|Turn right at the corner.
jumped|The cat jumped on the sofa.
helped|She helped me carry the bags.
walked|We walked to the park.
played|They played ball all afternoon.
looked|He looked out the window.
painted|We painted the fence white.
jumping|The frog is jumping in the pond.
playing|The kids are playing outside.
singing|Birds are singing in the morning.
asking|She is asking a question.
reading|I am reading a funny story.
tube|Squeeze the tube of paste.
pine|A pine tree smells fresh.
cold|The water in the lake is cold.`,
4:`first|I was first in line.
girl|The girl waved at us.
bird|A bird sang in the tree.
turn|It is my turn to play.
hurt|Did you hurt your knee?
star|The star twinkled at night.
farm|The cows live on the farm.
barn|The horse sleeps in the barn.
corn|We ate corn at dinner.
horse|The horse ran across the field.
fork|Use a fork to eat your peas.
storm|A big storm blew in last night.
shirt|He wore a blue shirt.
sport|Soccer is my favorite sport.
dark|It is dark in the cave.
cloud|One white cloud floated by.
house|Our house has a red door.
mouse|A mouse hid in the wall.
brown|The brown bear ate honey.
clown|The clown made us laugh.
town|We walked to town.
flower|She picked a yellow flower.
coin|I found a coin on the ground.
oil|Oil and water do not mix.
boy|The boy kicked the ball.
toy|My toy is under the bed.
join|Join us for a snack.
hopping|The bunny is hopping across the yard.
running|We are running in the race.
sitting|She is sitting on the porch.
swimming|The ducks are swimming in the pond.
stopped|The bus stopped at the corner.
planned|We planned a surprise party.
making|Dad is making pancakes.
taking|She is taking a picture.
hoping|I am hoping for snow.
riding|He is riding his bike.
babies|The babies are asleep.
puppies|Three puppies played in the yard.
families|Many families came to the show.
boxes|We packed the boxes in the car.
wishes|She made three wishes.
buses|Two buses stopped at the school.
dishes|Please wash the dishes.
friend|My friend lives next door.
said|She said hello to me.
were|We were at the park.
people|Many people came to the fair.
because|I was happy because it was my birthday.
again|Please read it again.
water|I drink a glass of water.
very|The soup is very hot.
once|Once there was a little pig.
only|I have only one pencil.
done|I am done with my chores.
could|I wish I could fly.
would|Would you like some tea?
laugh|The jokes made us laugh.
two|I have two sisters.
eight|The movie starts at eight.`,
5:`unhappy|He was unhappy when the toy broke.
unfair|It is unfair to cut in line.
unlock|Use the key to unlock the door.
unkind|It is unkind to laugh at someone who falls.
undo|Please undo the knot in my shoelace.
replay|Let us replay the song.
rewrite|Please rewrite your story neatly.
preheat|Preheat the oven before you bake.
preview|We watched a preview of the new movie.
disagree|I disagree with that idea.
dislike|I dislike loud noises.
careful|Be careful with the glass.
helpful|She is a very helpful girl.
joyful|The joyful crowd cheered.
painful|A splinter can be painful.
playful|The playful puppy chased his tail.
useless|A broken pencil is useless.
kindness|Her kindness made me smile.
slowly|The turtle walked slowly.
quickly|He ran quickly to the door.
quietly|She tiptoed quietly past the baby.
teacher|My teacher reads to us every day.
knight|The brave knight rode a horse.
knee|I scraped my knee.
knife|Use a knife to cut the apple.
know|Do you know the answer?
write|Write your name at the top.
wrist|He wears a watch on his wrist.
wrong|That answer is wrong.
wrap|Wrap the present in paper.
gnat|A tiny gnat buzzed by my ear.
lamb|The lamb stayed close to its mother.
comb|Comb your hair before school.
climb|We climb the tall hill.
thumb|I hurt my thumb.
listen|Listen to the music.
castle|The castle sits on a hill.
their|The kids put on their coats.
there|Put the book over there.
hear|I can hear birds singing.
here|Come over here and sit.
to|We went to the park.
too|I want to come too.
see|I see a bird in the tree.
sea|The ship sailed on the sea.
son|Their son plays the drums.
new|I got a new bike.
knew|I knew the answer right away.
by|She sat by the window.
buy|We buy fruit at the market.
flour|Mix the flour with the eggs.
week|We have school five days a week.
weak|The baby bird was weak.
tail|The dog wagged its tail.
tale|Grandpa told a tale about a giant.
meet|I will meet you at the gate.
bear|A bear sleeps all winter.
pair|I bought a new pair of shoes.
wood|We burned wood in the fireplace.
would|Would you like some tea?`,
6:`nation|Our nation has fifty states.
station|The train left the station.
action|The movie was full of action.
fraction|One half is a fraction.
question|May I ask a question?
mention|Please do not mention the surprise.
section|Read the first section of the book.
collection|She has a collection of shells.
direction|Which direction is the park?
invention|The lightbulb was a great invention.
vacation|We went to the lake on vacation.
education|A good education opens many doors.
decision|It was a hard decision.
vision|Glasses help improve your vision.
division|We learned long division today.
television|We watched television after dinner.
confusion|There was confusion at the door.
possible|Anything is possible if you try.
terrible|The storm was terrible.
horrible|The monster in the story was horrible.
visible|The moon was visible through the clouds.
sensible|It is sensible to wear a helmet.
comfortable|This chair is very comfortable.
reasonable|The price of the shirt is reasonable.
capable|She is capable of lifting the box.
valuable|The old coin is valuable.
enjoyable|The picnic was enjoyable.
believable|His story was not believable.
separate|Please separate the red beads from the blue.
necessary|It is necessary to wear shoes.
different|My sister and I are different.
beautiful|The garden is beautiful in spring.
favorite|Blue is my favorite color.
interesting|That was an interesting book.
vegetable|A carrot is a vegetable.
library|I borrowed a book from the library.
knowledge|Reading books adds to your knowledge.
government|The government makes the laws.
neighbor|My neighbor waves from her porch.
exercise|We exercise every morning.
important|It is important to drink water.
probably|It will probably rain today.
surprise|The party was a big surprise.
business|He runs a small business.
calendar|Look at the calendar to see the date.
camera|She took a photo with her camera.
thermometer|The thermometer shows the temperature.
telephone|Please answer the telephone.
microscope|We looked at a leaf under the microscope.
autograph|The singer signed an autograph for me.
photograph|I framed a photograph of my family.
geography|In geography we studied maps.
biology|Biology is the study of living things.
automatic|The door is automatic.
century|A century is one hundred years.
describe|Describe the animal you saw.
unusual|A purple cow is unusual.
whether|I wonder whether it will snow.
believe|I believe you are right.
receive|I hope to receive a letter.`,
7:`accommodate|The hotel can accommodate fifty guests.
rhythm|The drummer kept a steady rhythm.
environment|We must protect the environment.
definitely|I will definitely be there.
embarrass|Do not embarrass your little brother.
occasion|A birthday is a special occasion.
occurred|The accident occurred last night.
recommend|I recommend this book to you.
familiar|That song sounds familiar.
committee|The committee voted on the plan.
address|Write your address on the envelope.
success|Hard work leads to success.
across|The bridge goes across the river.
tomorrow|We will visit Grandma tomorrow.
paragraph|Each paragraph has a main idea.
conscience|Her conscience told her to tell the truth.
disappear|The sun will disappear behind the clouds.
disappoint|I did not want to disappoint my coach.
immediately|Please come immediately.
independent|She is an independent girl.
parallel|The two roads run parallel to each other.
privilege|Having a pet is a privilege.
pronounce|Can you pronounce that long word?
restaurant|We ate dinner at the restaurant.
schedule|My schedule is full on Tuesday.
sincerely|I signed my letter Sincerely, Sam.
temperature|The temperature dropped overnight.
vocabulary|She learns new vocabulary every week.
awkward|He felt awkward at the dance.
column|Read the first column of the page.
exaggerate|Do not exaggerate when you tell the story.
foreign|She speaks a foreign language.
height|The height of the tree surprised us.
humorous|The humorous story made us giggle.
jewelry|Her jewelry sparkled in the light.
leisure|He reads in his leisure time.
miniature|The museum had a miniature train.
mischievous|The mischievous kitten unrolled the yarn.
noticeable|The scratch on the car was noticeable.
opportunity|This is a great opportunity to learn.
perseverance|Perseverance helped him finish the race.
physical|Running is good physical activity.
playwright|The playwright wrote a new show.
possession|The coat is my favorite possession.
guarantee|The shop will guarantee the repair.
reference|Use a dictionary for reference.
relevant|Keep your answer relevant to the question.
responsible|I am responsible for feeding the dog.
sandwich|She packed a cheese sandwich.
secretary|The secretary answered the phone.
silhouette|We saw a silhouette against the wall.
suppose|I suppose you are right.
symbol|A dove is a symbol of peace.
technique|She practiced her painting technique.
thorough|He gave the room a thorough cleaning.
twelfth|Her birthday is on the twelfth of June.
unanimous|The vote was unanimous.
variety|The store sells a variety of fruit.
muscle|Your heart is a strong muscle.
yacht|The yacht sailed past the island.`
};

/* ---------- spelling generator (P2-19) ---------- */
/* Skill `spell`, levels 1-7. Data is read only inside these functions (data files load after the code). */
const SPELL_CACHE={};
// [[word, sentence], ...] of a level, parsed once
function spellList(lv){
  if(!SPELL_CACHE[lv])SPELL_CACHE[lv]=String(SPELL_WORDS[lv]||'').split('\n').map(l=>l.split('|'))
    .map(w=>LEARN_W1&&lv==5&&w[0]=='would'?LW1.spell5.slice():w); // LEARN-FIX-1: "would" is a level 4 word too; level 5 gets another homophone
  return SPELL_CACHE[lv];
}
// A picture for words the reading lists already have an emoji for; picFor swaps in the drawing when one exists
function spellPic(w){
  for(const L of [CVC,BLEND,SILENTE,TEAMS])for(const [x,e] of L)if(x==w)return picFor(w,e);
  return '';
}
function genSpell(lv){
  const [w,s]=pick(spellList(lv));
  const blanked=s.replace(new RegExp('\\b'+w+'\\b','i'),'_____'); // the visible clue when speech is off
  const pic=spellPic(w);
  return{kind:'spell',word:w,ans:w,auto:true,after:w,
    html:`${pic?`<div class="emo">${pic}</div>`:''}<div class="bq">${esc(blanked)}</div>`
      +`<div class="lslots">${[...w].map((_,i)=>`<span class="ls" id="ls${i}"></span>`).join('')}</div>`,
    say:`${w}. ${s} ${w}.`,
    hint:{k:'say',w,s:`It has ${w.length} letters and starts with “${w[0]}”.`},
    label:`spelling “${w}”`};
}
/* ---------- fix2 v194: the recorded teacher lines said outside a lesson (BUILT by tools/en-audio.js: never edit by hand; run node tools/en-audio.js --teach-start) ----------
   The lines of src/data/d-teach-audio.js (EN_TEACH, in the teach12 part) that the code or data outside the lessons says word for word
   (Practice prompts, hints), so they play the pet's recording before a lesson part loads and with lessons off. 156 lines. */
const EN_TEACH0={dir:"audio/teach/",ext:".ogg",voice:"luna",lines:{
"A right angle is a square corner.":"35f7d9f064d2",
"A sentence starts with a capital letter.":"ba23de65df4c",
"Add every side.":"e85aa34f679a",
"Again! Again!":"06270f368914",
"Bubbles!":"642c9dcccc2a",
"Check me!":"3aad6d33e964",
"Clap each word.":"78cb83528b4c",
"Clap once for each syllable you say.":"212553b4c2ad",
"Clap once for each syllable.":"bdd9bbfda4c5",
"Count back.":"8fb5f3960048",
"Count on.":"d75a172bf124",
"Count the dots.":"dc3c191195bb",
"Count with me.":"cfc99091d370",
"Crack crack!":"0fae1a9e6b4a",
"Delicious!":"79369f2c760a",
"Do they have the same number?":"08cc5dcf47d6",
"Done.":"ec91bf114d76",
"Drag each piece into its outline.":"bfb823172c56",
"Drag the bear to the flag.":"59d48de75077",
"Drag the pieces into the shape.":"c80d08721f49",
"Each one has its own place.":"d36e9e9ba788",
"Each row, each column and each box needs every animal once.":"0c7aaf755ae0",
"Earn stars to hatch me!":"610c16ec8cff",
"Find the missing number.":"43fb67ea5c7d",
"Find the volume.":"812ef18ce744",
"Find two pictures that are the same.":"0384c4de3c1a",
"Finish a learning round to earn game time!":"ccd7fba627b4",
"Finish a round or a picture to win a sticker!":"ec66bc68e6f2",
"Finish a round to light your flame!":"1bab694b7df3",
"Finish the stop before this one!":"2bb825566627",
"Game time is almost up!":"0f17314959f1",
"Games":"0753f60ba2b5",
"Go Home?":"13ed94e61374",
"Go across first, then up.":"50b1c67a0819",
"Half the perimeter is one long side and one short side.":"28316cad8ee2",
"Heavy for its size sinks.":"caebda8b4880",
"Here is a bookmark for your shelf.":"e410de0284d9",
"Home":"3a2e8ed323a6",
"Hooray!":"dd634f17d21d",
"How long is the missing side?":"9fef2c29a1a5",
"How many apples?":"3167164496e2",
"How many are left?":"1fb548dc2235",
"How many are still on the table?":"3a6196ab33cf",
"How many balloons?":"30b46376d9fd",
"How many balls?":"82c4f1d01aca",
"How many cars?":"7052cfb33f8d",
"How many cents?":"9944ae407a72",
"How many cookies?":"a73ccb965d19",
"How many counters?":"a1ed32f7d1b6",
"How many cubes?":"697758fb4a10",
"How many ducks?":"9b5480ec42f5",
"How many fish?":"6c6cf4fbc50d",
"How many flowers?":"6e46dc431952",
"How many frogs?":"8f98bcadd9db",
"How many in all?":"031d57f3a4da",
"How many more to make ten?":"3d1733cdc5bf",
"How many more?":"0e8e25d0ab2a",
"How many stars?":"cd6815d7458f",
"How many?":"2ab7650c0c2d",
"How much?":"d93970daba6c",
"I am almost ready to hatch!":"a8558a57e88b",
"I love it!":"0168194e3dfd",
"I love stars!":"ff78fa6ad11e",
"Learn":"978e161634a8",
"Let's go on an adventure!":"8db0567a9ed4",
"Let's learn it together!":"8a649386b85e",
"Light for its size floats.":"7fc3082de1af",
"Line up the points.":"525a396b2560",
"Listen to the middle sound.":"88effcc1375f",
"Listen to the very first sound.":"6be7000d4d7f",
"Look again.":"9393e169225e",
"Look at the frame.":"210c34c4d3be",
"Look at the frame. Are there any counters?":"07424ebfddad",
"Look at the pattern.":"d6dfc6b25a32",
"Look at the picture.":"0544fce4fbbd",
"Look for the box with the heart.":"98bf55c09701",
"Look!":"33c159295cf1",
"Looking good!":"03eb8b6ae222",
"Match each big letter to its little letter.":"e56dc1527a5e",
"More digits does not mean bigger.":"7754340cbc32",
"My Pet":"468d6cf0bd75",
"My turn.":"c12cf5d35c5c",
"My turn. Check me!":"0b86cf7ebeae",
"Pick a game!":"5929bf5b0ef6",
"Put the big ones in the big box and the small ones in the small box.":"959642806e2d",
"Put the pin on the missing number.":"7c0ae4f279c8",
"Put them in the rhyme box.":"79653368be44",
"Puzzles":"ed8d82b5f390",
"Read the word.":"ded3b64ce952",
"Read the word. Then tap its picture.":"a0d569f71d42",
"Remember this one?":"4fe62611b819",
"Rows go across.":"00b7e0cac205",
"Say each word.":"5a1169569a3e",
"Say it slowly.":"f040000394af",
"Say it slowly. Listen to the very end.":"c9c3b7458bc7",
"Say it with me.":"36fd724720ef",
"So clean!":"6e2b80f489a3",
"So cool!":"92fc0425ab67",
"Sort the numbers: even or odd?":"9d9e9773f390",
"Sort them!":"a1f469a389ca",
"Splish splash!":"3153d7a6d339",
"Take some away.":"222cdff9de81",
"Tap a piece, then tap it again to turn it.":"619490c2d576",
"Tap a puzzle to play!":"a840abf2a4cc",
"Tap a square, then tap an animal.":"7d7982250db0",
"Tap an item to try it on!":"313ddc9099f3",
"Tap each card to hear it in English and Spanish!":"b4a4bf47657b",
"Tap it.":"8401ba6ad343",
"Tap its little partner.":"a506b9adc606",
"Tap the arrows to help the robot get to the flag.":"86553b9fac84",
"Tap the circle.":"0351139e6e3d",
"Tap the glowing stop to play!":"059490efe8c3",
"Tap the heart part.":"bd7f476fc516",
"Tap the rectangle.":"441416056c96",
"Tap the sentence that proves it.":"cb4c92aade73",
"Tap the square.":"eaf343ffacc1",
"Tap the treasure chest!":"765d2147b441",
"Tap the triangle.":"15c04b7dab8a",
"Tap where the bear should go.":"b6b8a931a748",
"Ten counters are in the frame.":"b6186ed0b47c",
"Thank you!":"de1b2f3452c3",
"That was fun!":"ababe62598da",
"The Puzzle of the Day is open every day.":"521605de4129",
"The e at the end changes the vowel sound.":"53ac8ca2e645",
"The open side faces the bigger number.":"0970d970a58b",
"The others go in no rhyme.":"b811e5534550",
"The short hand shows the hour.":"e54827185ae2",
"Then press Go.":"29e1d4e2d5c8",
"Then tap its picture.":"6be255b0c85a",
"Then tap the pads in the same order.":"4858882e6610",
"These puzzles open when a grown-up unlocks Whistlestop.":"c00bf79c703a",
"This stop opens when a grown-up unlocks Whistlestop.":"d8fea42abca9",
"This world opens when a grown-up unlocks Whistlestop.":"44daf8966631",
"Watch the cat.":"c9e4a3e036aa",
"Watch, then trace it with your finger.":"8a2dfaae1663",
"What comes next?":"0d4762c6ae7b",
"What fraction is shaded?":"04d6b32d8edd",
"What is its area?":"5eb675194b2a",
"What is left?":"f46ac92ea295",
"What is the answer?":"8faffff7ea72",
"What time is it?":"63e4c15c4bd9",
"Wheee!":"703c885a8ef7",
"Which basket has more balls?":"81309e6d47e2",
"Which bowl has more apples?":"27504b269e5a",
"Which box has more cars?":"f7cad697c1e7",
"Which letter is missing?":"a852bc6c1a29",
"Which one does not belong?":"e27939bb4443",
"Which plate has more cookies?":"90c28225a099",
"Which pond has more ducks?":"2104a9837927",
"Which shadow matches the shape?":"b940875cd7ec",
"Which word is this?":"c904ba5834c5",
"You earned game time!":"71561c2eceac",
"You fixed it!":"40de3ffed792",
"You read the whole story!":"a6fdf689c899",
"You're my best friend!":"6c9336952b8c",
"Your turn!":"3b0fd4519e3f",
"Yum yum!":"e5199266125f"}};
/* ---------- tracing glyphs (P2-16 digits; P2-17 adds A-Z and a-z in the same format) ----------
   Read by the tracing engine (src/js/47-trace.js, kind 'trace') only inside functions: this file loads after all code (A11).

   FORMAT
   TRACE.sets[setId] = {
     n:      what one glyph is called when spoken ('number', 'big letter', 'little letter')
     lines:  {top, mid, base[, desc]}  y of the handwriting lines drawn on the board (top line, dashed middle line, base line,
             optional descender line). Digits and capitals sit from top to base; lowercase uses mid as the x-height and desc
             for the tails of g j p q y.
     order:  the glyph keys in teaching order (digits '0'..'9'; P2-17 letters in the same order as abc 1)
     glyphs: {key: {say, s}}
       say   the spoken name ('three'; a letter's name is its capital, 'A', as abc 1 says it: "the little letter A")
       s     the strokes, in handwriting order (1 to 4 per glyph). A stroke is a list of points [x, y] on the centre line of the
             pen, in a fixed 100 x 100 box (x right, y down; whole numbers or one decimal), in the direction the pen moves.
             The pen goes smoothly through the points (a Catmull-Rom curve, drawn and checked as the same curve), so:
               - two points make a straight line;
               - a third value 1 ([x, y, 1]) makes that point a sharp corner (the pen stops and turns: the 7, the foot of the 2,
                 the 4's L, the top of the 9's stem);
               - a stroke whose last point equals its first is a closed loop (0, 8): the curve runs smoothly through the join;
               - a stroke of one point is a dot (the dot of i and j in P2-17): a tap on it.
             Put points about 8 to 14 units apart along curves (ovals: 10 to 12 points), never two equal points in a row.
   Stroke order and direction follow the school manuscript model (top to bottom, left to right, CURRICULUM E-trace):
     0  one stroke: start at the top, curve left (down the left side), around and back up to the start
     1  one stroke: straight down
     2  one stroke: start below the top line on the left, curve up and around to the right, slant down to the bottom left,
        slide right along the base line
     3  one stroke: start top left, curve around to the middle, then around again to the bottom left
     4  two strokes: (1) down from the top, then slide right; (2) the long line down from the top, crossing the slide
     5  two strokes: (1) down from the top to the middle, then around the belly; (2) the top flag, sliding right
     6  one stroke: start top right, curve down and left to the bottom, around and up to close the loop
     7  one stroke: slide right along the top line, then slant down to the base line
     8  one stroke: start at the top, curve left and make an S down to the bottom, then go back up the other way to the start
     9  one stroke: start on the right of the ball, circle up and left all the way around, then straight down
   LETTERS (P2-17): neat school print (manuscript, ball and stick), drawn to sit on Andika bold, the app's font: the sheet
   `node tools/shots.js trace-upper-sheet trace-lower-sheet` shows every stroke over the Andika letter at 30% opacity.
   Like the digits, the pen's centre line runs on the handwriting lines (tops on top or mid, bottoms on base, tails on desc) and
   down the middle of every stem and bowl. Capitals: top 10, middle 50, base 90 (Q's tail dips below the base, as in the font).
   Lowercase: the lines are set to Andika's proportions, ascender 10, x-height (mid) 34, base 75, descender 94; f does not
   descend (Andika's f sits on the base, as in ball-and-stick print). Strokes, in order (lift the pen between strokes):
     A  slant down left from the top; slant down right from the top; slide across
     B  down; from the top: slide right, curve round to the middle; from the middle: curve round to the base
     C  start top right, curve back (left) round to the bottom right                      D  down; from the top round to the base
     E  down; slide right on top; slide right in the middle; slide right on the base       F  down; top slide; middle slide
     G  like C, up the right side to the middle, slide left                               H  down; down; slide across
     I  slide across the top; down the middle; slide across the base                      J  down and curve back left
     K  down; from the top right slant in to the line, then slant out to the base          L  down, slide right
     M  down; from the top: slant down to the middle, slant up, down the right side        N  down; slant down right, push up
     O  start at the top, curve back (left) all the way round                             P  down; from the top round to the middle
     Q  as O; then the tail, slanting right                                               R  as P; then the leg, slanting right
     S  start top right, curve back, then curve forward to the bottom left                 T  slide across the top; down the middle
     U  down, round the bottom, push up                                                   V  slant down right, slant up
     W  slant down, up, down, up                                                          X  slant down right; slant down left
     Y  slant down right to the middle; slant down left to the middle and straight down   Z  slide right, slant down left, slide right
     a  c-curve (start at the right, curve back round and up); then down on the right      b  down; from the line, round the bowl
     c  start at the right, curve back to the bottom right                                d  c-curve; then the tall line down
     e  slide across the middle, then curve back round to the bottom right                f  curve back from the top, down; slide across
     g  c-curve; then down past the base and hook back left                               h  down; from the line, over and down
     i  down; dot                                                                         j  down past the base, hook back left; dot
     k  down; from the middle right slant in to the line, slant out                       l  down
     m  down; over and down; over and down                                                n  down; over and down
     o  start at the top, curve back (left) all the way round                             p  down past the base; from the line, round
     q  c-curve; then down past the base                                                  r  down; from the line, up and over
     s  start top right, curve back, then forward to the bottom left                      t  down and curve right; slide across
     u  down, round the bottom and up; then down on the right                             v  slant down right, slant up
     w  slant down, up, down, up                                                          x  slant down right; slant down left
     y  slant down right to the base; slant down left, down past the base, hook left       z  slide right, slant down left, slide right
   The tests (tools/test.js "tracing P2-16", "tracing letters P2-17") check every stroke: inside the box and between the lines,
   long enough, points apart, the stroke count and start direction above, and that ideal and noisy traces along it pass while
   wrong ones fail. */
const TRACE = {
  sets: {
    digit: {
      n: 'number',
      lines: { top: 10, mid: 50, base: 90 },
      order: ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'],
      glyphs: {
        '0': { say: 'zero', s: [
          [[50, 10], [38.5, 15.4], [30.1, 30], [27, 50], [30.1, 70], [38.5, 84.6], [50, 90], [61.5, 84.6], [69.9, 70], [73, 50],
            [69.9, 30], [61.5, 15.4], [50, 10]],
        ] },
        '1': { say: 'one', s: [
          [[50, 10], [50, 90]],
        ] },
        '2': { say: 'two', s: [
          [[29, 25], [35, 15], [46, 10], [58, 10.5], [68, 16], [71, 27], [68, 39], [59, 51], [46, 65], [28, 90, 1], [74, 90]],
        ] },
        '3': { say: 'three', s: [
          [[30, 19], [39, 12], [51, 10], [63, 13], [69, 22], [67, 33], [58, 42], [46, 47, 1], [60, 51], [70, 59], [73, 71],
            [69, 83], [58, 90], [44, 90], [31, 84]],
        ] },
        '4': { say: 'four', s: [
          [[33, 10], [29, 60, 1], [76, 60]],
          [[62, 10], [62, 90]],
        ] },
        '5': { say: 'five', s: [
          [[34, 10], [32, 47, 1], [43, 41], [56, 41], [67, 47], [72, 58], [72, 71], [66, 83], [55, 90], [42, 90], [31, 85]],
          [[34, 10], [70, 10]],
        ] },
        '6': { say: 'six', s: [
          [[66, 14], [56, 10], [45, 12], [36, 21], [30, 34], [28, 50], [29, 66], [35, 80], [46, 89], [58, 89], [68, 81],
            [72, 69], [68, 57], [58, 50], [46, 50], [36, 55], [29, 63]],
        ] },
        '7': { say: 'seven', s: [
          [[27, 10], [73, 10, 1], [44, 90]],
        ] },
        '8': { say: 'eight', s: [
          [[50, 10], [40, 13], [35, 22], [38, 33], [50, 46], [63, 56], [70, 67], [68, 80], [58, 89], [44, 89], [33, 81], [31, 68],
            [37, 57], [50, 46], [61, 35], [65, 23], [60, 13], [50, 10]],
        ] },
        '9': { say: 'nine', s: [
          [[68, 25], [63, 14], [52, 10], [41, 12], [33, 20], [31, 31], [36, 42], [47, 48], [59, 46], [67, 37], [68, 25, 1],
            [68, 90]],
        ] },
      },
    },
    upper: {
      n: 'big letter',
      lines: { top: 10, mid: 50, base: 90 },
      order: 'SATPINMDGOCKEURHBFLJVWXYZQ'.split(''),
      glyphs: {
        A: { say: 'A', s: [
          [[49.5, 10], [20.5, 90]],
          [[49.5, 10], [78.5, 90]],
          [[29, 66], [70, 66]],
        ] },
        B: { say: 'B', s: [
          [[29, 10], [29, 90]],
          [[29, 10], [44, 10], [56, 11.5], [64, 16], [68, 24], [68.5, 33], [65, 41], [56, 46.5], [44, 48.5], [29, 48.5]],
          [[29, 48.5], [46, 48.5], [58, 49.5], [67, 54], [72, 61], [72.5, 70], [69, 79], [61, 86.5], [50, 89.5], [40, 90], [29, 90]],
        ] },
        C: { say: 'C', s: [
          [[73, 20], [66, 13], [56, 10], [45, 11], [35, 16], [28, 25], [24.5, 37], [24, 50], [25.5, 62], [30, 73], [38, 82], [49, 89],
            [60, 89.5], [69, 86], [75, 80]],
        ] },
        D: { say: 'D', s: [
          [[26, 10], [26, 90]],
          [[26, 10], [40, 10], [52, 11], [62, 15], [70, 22], [74.5, 32], [76.3, 43], [76.3, 55], [74.5, 66], [70, 76], [62, 84], [52, 89],
            [40, 90], [26, 90]],
        ] },
        E: { say: 'E', s: [
          [[34, 10], [34, 90]],
          [[34, 10], [73, 10]],
          [[34, 49], [68, 49]],
          [[34, 90], [74, 90]],
        ] },
        F: { say: 'F', s: [
          [[34, 10], [34, 90]],
          [[34, 10], [74, 10]],
          [[34, 49], [69, 49]],
        ] },
        G: { say: 'G', s: [
          [[73, 20], [66, 13], [56, 10], [45, 11], [35, 16], [28, 25], [23.5, 37], [22.6, 50], [24, 63], [29, 74], [38, 83], [50, 89.5],
            [62, 89], [71, 85], [75.5, 77], [75.5, 65], [75.5, 53.4, 1], [54, 53.4]],
        ] },
        H: { say: 'H', s: [
          [[25.5, 10], [25.5, 90]],
          [[73, 10], [73, 90]],
          [[25.5, 49.4], [73, 49.4]],
        ] },
        I: { say: 'I', s: [
          [[31, 10], [68, 10]],
          [[49.5, 10], [49.5, 90]],
          [[31, 90], [68, 90]],
        ] },
        J: { say: 'J', s: [
          [[60.5, 10], [60.5, 52], [60, 64], [57, 75], [50, 84], [41, 89.5], [32, 87.5], [26, 82]],
        ] },
        K: { say: 'K', s: [
          [[28, 10], [28, 90]],
          [[72, 10], [38, 51, 1], [75, 90]],
        ] },
        L: { say: 'L', s: [
          [[36, 10], [36, 90, 1], [75, 90]],
        ] },
        M: { say: 'M', s: [
          [[17.5, 10], [15.5, 90]],
          [[20, 10], [49.5, 89, 1], [78, 10, 1], [83, 90]],
        ] },
        N: { say: 'N', s: [
          [[24, 10], [24, 90]],
          [[24, 10], [74.5, 90, 1], [74.5, 10]],
        ] },
        O: { say: 'O', s: [
          [[49.4, 10], [40, 12.4], [31.8, 19.4], [25.7, 30], [22.4, 43.1], [22.4, 56.9], [25.7, 70], [31.8, 80.6], [40, 87.6], [49.4, 90],
            [58.8, 87.6], [67, 80.6], [73.1, 70], [76.4, 56.9], [76.4, 43.1], [73.1, 30], [67, 19.4], [58.8, 12.4], [49.4, 10]],
        ] },
        P: { say: 'P', s: [
          [[32, 10], [32, 90]],
          [[32, 10], [46, 10], [58, 11.5], [67, 16.5], [72, 25], [73, 35], [70.5, 45], [63, 52.5], [52, 56], [40, 56.5], [32, 56.5]],
        ] },
        Q: { say: 'Q', s: [
          [[48.2, 10], [38.8, 12.4], [30.6, 19.4], [24.5, 30], [21.2, 43.1], [21.2, 56.9], [24.5, 70], [30.6, 80.6], [38.8, 87.6],
            [48.2, 90], [57.6, 87.6], [65.8, 80.6], [71.9, 70], [75.2, 56.9], [75.2, 43.1], [71.9, 30], [65.8, 19.4], [57.6, 12.4],
            [48.2, 10]],
          [[57, 83], [66, 89], [76, 93], [87, 95]],
        ] },
        R: { say: 'R', s: [
          [[29, 10], [29, 90]],
          [[29, 10], [44, 10], [56, 11.5], [64, 16], [68, 24], [68.5, 33], [65.5, 42], [58, 49], [47, 52.4], [29, 52.4]],
          [[49, 52.4], [75, 90]],
        ] },
        S: { say: 'S', s: [
          [[71, 20], [63, 13], [53, 10], [43, 11], [35, 16], [31.5, 25], [32, 34], [37, 41], [46, 46], [55, 51], [64, 56.5], [69.5, 63],
            [70.5, 71], [67, 80], [59, 87], [48, 90], [37, 89], [29.5, 85], [25.5, 79]],
        ] },
        T: { say: 'T', s: [
          [[20, 10], [79, 10]],
          [[49.3, 10], [49.3, 90]],
        ] },
        U: { say: 'U', s: [
          [[26.2, 10], [26.2, 55], [27.2, 66], [31, 76], [38.5, 84.5], [49.3, 90], [60, 84.5], [67.5, 76], [71.3, 66], [72.3, 55],
            [72.3, 10]],
        ] },
        V: { say: 'V', s: [
          [[21, 10], [49.4, 89, 1], [78, 10]],
        ] },
        W: { say: 'W', s: [
          [[5, 10], [24.5, 89, 1], [49, 10, 1], [74, 89, 1], [93.5, 10]],
        ] },
        X: { say: 'X', s: [
          [[27, 10], [73.5, 90]],
          [[72, 10], [24.5, 90]],
        ] },
        Y: { say: 'Y', s: [
          [[23, 10], [49.4, 52]],
          [[76, 10], [49.4, 52, 1], [49.4, 90]],
        ] },
        Z: { say: 'Z', s: [
          [[25, 10], [76.5, 10, 1], [22, 90, 1], [77, 90]],
        ] },
      },
    },
    lower: {
      n: 'little letter',
      lines: { top: 10, mid: 34, base: 75, desc: 94 },
      order: 'satpinmdgockeurhbfljvwxyzq'.split(''),
      glyphs: {
        a: { say: 'A', s: [
          [[61, 40], [55, 35], [46, 34.5], [39, 39], [35, 47], [34.3, 56], [36, 66], [41.5, 74], [49, 71], [54, 64], [59, 57.5]],
          [[63.5, 34], [65.5, 75]],
        ] },
        b: { say: 'B', s: [
          [[36.5, 10], [36.5, 75]],
          [[37, 46], [42, 38.5], [50, 34.6], [58.5, 36], [63.5, 43], [65.3, 52], [65, 61], [61, 69], [53.5, 74], [45, 74.5], [37.5, 71]],
        ] },
        c: { say: 'C', s: [
          [[62.5, 40.5], [56, 35], [48, 35], [41.5, 40], [38.5, 48], [38.5, 57], [41, 65], [47, 71.5], [55, 74.5], [63, 70]],
        ] },
        d: { say: 'D', s: [
          [[61, 40], [55, 35], [46, 34.5], [38.5, 39], [35, 47], [34.2, 56], [35.5, 65], [41, 72], [49, 74.5], [56.5, 72], [62, 66]],
          [[63.7, 10], [64.8, 75]],
        ] },
        e: { say: 'E', s: [
          [[37.5, 53], [62.5, 53, 1], [61.5, 44.5], [57, 38], [50.5, 34.5], [43.5, 36], [38.5, 42], [36.8, 50.5], [37.3, 59.5], [40.5, 67],
            [47, 72.5], [55.5, 74.5], [63.5, 70]],
        ] },
        f: { say: 'F', s: [
          [[65, 18.5], [58.5, 11.5], [50.5, 12], [48.7, 22], [48.7, 75]],
          [[37, 35.5], [62.5, 35.5]],
        ] },
        g: { say: 'G', s: [
          [[61, 40], [55, 35], [46, 34.5], [39.5, 39], [36.3, 47], [35.8, 56], [37.5, 65], [43, 72], [50.5, 74.5], [57, 71.5], [62, 66]],
          [[63.1, 34], [63.1, 74], [62, 83], [57, 90], [49, 93.5], [41.5, 92], [36, 86.5]],
        ] },
        h: { say: 'H', s: [
          [[36.2, 10], [36.2, 75]],
          [[37, 47], [42, 39], [49.5, 34.8], [57.5, 35.5], [62.5, 41.5], [64.1, 50], [64.1, 75]],
        ] },
        i: { say: 'I', s: [
          [[50, 34], [50.2, 75]],
          [[50, 19.5]],
        ] },
        j: { say: 'J', s: [
          [[50.9, 34], [50.9, 77], [48.5, 86], [42, 92.5], [33.5, 86.5]],
          [[51, 19.5]],
        ] },
        k: { say: 'K', s: [
          [[38.1, 10], [38.1, 75]],
          [[63.5, 34], [44.5, 52.5, 1], [65.5, 75]],
        ] },
        l: { say: 'L', s: [
          [[49.8, 10], [50.2, 75]],
        ] },
        m: { say: 'M', s: [
          [[26, 34], [26.8, 75]],
          [[27.5, 46], [32.5, 38], [40.5, 34.5], [47.5, 37], [50.3, 46], [50.3, 75]],
          [[51, 46], [56, 38], [64, 34.5], [71, 37], [73.8, 46], [73.8, 75]],
        ] },
        n: { say: 'N', s: [
          [[35.5, 34], [36.4, 75]],
          [[37, 46], [42, 38.5], [50, 34.6], [57.5, 35.5], [62.5, 41], [64.3, 50], [64.3, 75]],
        ] },
        o: { say: 'O', s: [
          [[49.9, 34], [42.3, 37.3], [37.2, 46], [36, 57.4], [39.3, 67.9], [46, 74.2], [53.8, 74.2], [60.5, 67.9], [63.8, 57.4], [62.6, 46],
            [57.5, 37.3], [49.9, 34]],
        ] },
        p: { say: 'P', s: [
          [[35.5, 34], [36.8, 94]],
          [[37, 46], [42, 38.5], [50, 34.6], [58.5, 36], [63.5, 43], [65.4, 52], [65, 61], [61, 69], [53.5, 74], [45, 74.5], [37.5, 71]],
        ] },
        q: { say: 'Q', s: [
          [[61, 40], [55, 35], [46, 34.5], [39, 39], [35.8, 47], [35.3, 56], [37, 65], [42.5, 72], [50, 74.5], [57, 71.5], [61.5, 66]],
          [[62.9, 34], [63.3, 94]],
        ] },
        r: { say: 'R', s: [
          [[39.8, 34], [41.4, 75]],
          [[41.4, 58], [41.5, 47], [45, 39], [52, 34.7], [59.5, 36], [64.5, 44]],
        ] },
        s: { say: 'S', s: [
          [[61.5, 40.5], [56, 35.5], [48, 34.5], [41.5, 38], [39.3, 45], [44, 51.5], [52.5, 55.5], [60, 59.5], [62.6, 67.5], [57.5, 73.5],
            [49, 75], [41, 73], [36.5, 67.5]],
        ] },
        t: { say: 'T', s: [
          [[46.6, 21], [46.6, 58], [48.5, 67.5], [55, 74], [63, 70.5]],
          [[35, 35.5], [61, 35.5]],
        ] },
        u: { say: 'U', s: [
          [[36.2, 34], [36.4, 56], [37.5, 65], [42, 72.5], [49, 74], [55.5, 70], [60.5, 63.5], [63.2, 55], [63.3, 34]],
          [[63.3, 34], [65.5, 75]],
        ] },
        v: { say: 'V', s: [
          [[34.5, 34], [50, 74.5, 1], [65.5, 34]],
        ] },
        w: { say: 'W', s: [
          [[25.5, 34], [37.3, 74.5, 1], [49.9, 34, 1], [62.6, 74.5, 1], [74.5, 34]],
        ] },
        x: { say: 'X', s: [
          [[35, 34], [65, 75]],
          [[64.8, 34], [34.5, 75]],
        ] },
        y: { say: 'Y', s: [
          [[35, 34], [50.5, 68]],
          [[65.3, 34], [51, 67, 1], [50.7, 77], [47.5, 86.5], [40.5, 93], [32.5, 87.5]],
        ] },
        z: { say: 'Z', s: [
          [[35.5, 34], [65, 34, 1], [34.5, 75, 1], [65, 75]],
        ] },
      },
    },
  },
};
/* ---------- vocabulary, levels 1-10 (P2-22 levels 1-5, P2-23 levels 6-10; CURRICULUM E-vocab) ---------- */
/* BANK.vocab is built once, when this file loads, from the plain lists below. Nothing here uses rnd(): the same file always gives the
   same items, and the round engine (37-bank.js genBank) does all the shuffling at question time.
   Level 1 opposites, 2 synonyms, 3 compound words, 4 prefixes (un re pre dis mis), 5 suffixes (ful less ly er est able).
   Rows are `a|b|c,d` text, one item per line; an optional last column `name,emoji` is a picture for the prompt word (picFor).
   The distractors are real, plausible mistakes: a synonym when the question asks for an opposite, the other prefix or suffix
   meanings of the same base word, and so on. Every item has exactly one right answer. A test (tools/test.js, "vocabulary") checks it all. */

const VOC_HINT = {
  1: 'Say it as a pair, like "black and white". Which word is the very opposite?',
  2: 'Try each word in a sentence in place of the first one. Which still says the same thing?',
  3: 'Listen to the long word. Break it where you hear two small words, then check the pair.',
  4: 'Split off the little start piece. Read the base word first, then think what the start piece adds.',
  5: 'Cover the ending and read the base word. Then think what the ending adds to it.',
};

const VOC_L1 = `hot|cold|warm,wet|hot,🔥
cold|hot|icy,snowy|snowflake,❄
big|small|huge,tall|elephant,🐘
small|big|tiny,short|mouse,🐭
up|down|over,high
in|out|inside,under
day|night|sunny,morning|day,☀
night|day|dark,moon|night,🌙
open|shut|wide,broken|open,🔓
happy|sad|glad,silly|happy,😊
fast|slow|quick,late|fast,🏎
old|new|dusty,tall
young|old|little,small|young,👶
wet|dry|damp,cold|wet,💧
full|empty|heavy,more|full,🥛
soft|hard|fluffy,furry
loud|quiet|noisy,busy|loud,🔊
stop|go|halt,wait
push|pull|shove,pick
long|short|wide,thin
front|back|side,top
top|bottom|middle,side
give|take|pass,share
awake|asleep|tired,quiet
early|late|soon,first
clean|dirty|tidy,shiny
easy|hard|simple,fun
dark|bright|black,night
left|right|back,up
near|far|close,here
low|high|small,down
smile|frown|grin,laugh|smile,🙂
win|lose|play,race|win,🏆
laugh|cry|giggle,smile
sweet|sour|sugar,tasty|sweet,🍬
come|go|arrive,walk
buy|sell|pay,shop|buy,🛍
start|end|begin,first
yes|no|maybe,okay
above|below|over,high
thick|thin|fat,wide
heavy|light|big,strong
boy|girl|man,baby|boy,👦
same|different|equal,alike
true|false|real,right
before|after|first,early
always|never|often,usually
many|few|lots,plenty
stand|sit|run,jump
sink|float|dive,drop
rough|smooth|bumpy,hard
tight|loose|snug,small
brave|scared|bold,strong
forget|remember|lose,miss
lost|found|missing,gone
narrow|wide|thin,small`;

const VOC_L2 = `happy|glad|sad,tired
big|large|small,tall
small|tiny|huge,heavy
fast|quick|slow,late
smart|clever|silly,quiet
begin|start|end,wait
end|finish|begin,stay
shout|yell|whisper,hum
pretty|beautiful|messy,plain
look|see|hear,taste
tired|sleepy|hungry,angry
mad|angry|sleepy,silly
sad|unhappy|excited,sleepy
scared|afraid|brave,calm
glad|pleased|upset,tired
nice|kind|rude,loud
quiet|silent|noisy,busy
jump|leap|crawl,sit
walk|stroll|sprint,hop
run|dash|crawl,rest
toss|throw|catch,hold
cold|chilly|warm,damp
rock|stone|sand,hill
road|street|bridge,field|road,🛣
home|house|school,room|home,🏠
couch|sofa|chair,table
little|small|loud,long
huge|giant|tiny,heavy
loud|noisy|quiet,slow
speak|talk|listen,write
shut|close|open,lock
choose|pick|leave,lose
grin|smile|frown,laugh
gift|present|party,wrapper|gift,🎁
kid|child|adult,baby
fix|repair|break,buy
simple|easy|hard,short
fall|drop|rise,float
hurry|rush|rest,wait
stop|halt|start,go
giggle|laugh|cry,shout
cry|weep|laugh,sing
sick|ill|well,tired
story|tale|song,poem|story,📖
bunny|rabbit|kitten,puppy
sea|ocean|lake,river|sea,🌊
under|below|above,beside
pull|tug|push,lift
pal|friend|stranger,teacher
rest|relax|work,run
tidy|neat|messy,dirty
soil|dirt|water,grass`;

// word, first part, second part, optional picture name and emoji. Every word is the two parts joined.
const VOC_L3 = `rainbow|rain|bow|rainbow,🌈
sunflower|sun|flower|sunflower,🌻
football|foot|ball
basketball|basket|ball|basketball,🏀
cupcake|cup|cake|cupcake,🧁
bedroom|bed|room|bedroom,🛏
birthday|birth|day|birthday,🎂
butterfly|butter|fly|butterfly,🦋
goldfish|gold|fish|goldfish,🐟
notebook|note|book
pancake|pan|cake
playground|play|ground
popcorn|pop|corn
raincoat|rain|coat
sailboat|sail|boat|boat,⛵
sandbox|sand|box
snowman|snow|man|snowman,⛄
starfish|star|fish|starfish,⭐
toothbrush|tooth|brush
backpack|back|pack
bathtub|bath|tub|tub,🛁
bookshelf|book|shelf
doghouse|dog|house
doorbell|door|bell
firefly|fire|fly
haircut|hair|cut
homework|home|work
ladybug|lady|bug|ladybug,🐞
lunchbox|lunch|box
mailbox|mail|box|mailbox,📬
moonlight|moon|light
newspaper|news|paper
outside|out|side
paintbrush|paint|brush
seashell|sea|shell|shell,🐚
shoelace|shoe|lace
sidewalk|side|walk
sunshine|sun|shine
sunset|sun|set|sunset,🌅
upstairs|up|stairs
windmill|wind|mill
weekend|week|end
airplane|air|plane|airplane,✈
anthill|ant|hill
baseball|base|ball
beehive|bee|hive|beehive,🐝
blueberry|blue|berry
classroom|class|room
daydream|day|dream
fireplace|fire|place
bluebird|blue|bird|bluebird,🐦`;

// prefixes: un (not, or undo), re (again), pre (before), dis (not), mis (wrong).
// kind n = not + adjective, d = not + verb, u = undo (meaning written out), a = again, b = before, m = the wrong way.
// row: kind|prefix|base|meaning (u only)
const VOC_L4A = `n|un|happy
n|un|fair
n|un|safe
n|un|kind
n|un|clear
n|un|lucky
n|dis|honest
d|dis|like
d|dis|agree
d|dis|obey
d|dis|trust
u|un|lock|open a lock
u|un|tie|undo a knot
u|un|pack|take things out of a bag
u|un|wrap|take the wrapping off
u|un|zip|open a zipper
u|un|button|open a button
a|re|do
a|re|read
a|re|write
a|re|play
a|re|fill
a|re|build
a|re|heat
a|re|tell
a|re|paint
a|re|open
a|re|use
b|pre|heat
b|pre|pay
b|pre|wash
b|pre|test
b|pre|view
b|pre|order
m|mis|spell
m|mis|read
m|mis|use
m|mis|label
m|mis|behave
m|mis|judge
m|mis|hear`;

// add-the-start-piece items: prefix|base|meaning. Only the prefix named makes a word with exactly that meaning.
const VOC_L4B = `un|happy|not happy
un|kind|not kind
un|fair|not fair
un|safe|not safe
un|lock|open a lock
un|tie|undo a knot
re|do|do again
re|read|read again
re|write|write again
re|fill|fill again
re|build|build again
pre|heat|heat before
pre|pay|pay before
pre|wash|wash before
pre|view|view before
dis|agree|not agree
dis|obey|not obey
dis|honest|not honest
mis|spell|spell the wrong way
mis|read|read the wrong way
mis|place|put in the wrong place
mis|use|use the wrong way`;

// suffixes. Rows: word|base|ending|meaning; the other meanings come from the base word. Kinds are set by the section.
const VOC_L5_FUL = 'care help hope joy color thank play pain peace use cheer power'.split(' ');
const VOC_L5_LESS = 'care help hope fear end use harm pain sleep thought'.split(' ');
const VOC_L5_LY = 'slow quick quiet soft sad loud brave glad kind bad'.split(' ');
const VOC_L5_ER = 'tall fast small old cold strong slow bright'.split(' ');
const VOC_L5_EST = 'tall fast small old cold strong warm bright'.split(' ');
// agent -er: word|verb|"one who" word|past form for "able to be"
const VOC_L5_AGENT = `teacher|teach|teaches
singer|sing|sings
painter|paint|paints
driver|drive|drives
farmer|farm|farms
builder|build|builds`;
// -able: word|verb|past form|verb with s
const VOC_L5_ABLE = `washable|wash|washed|washes
breakable|break|broken|breaks
readable|read|read|reads
wearable|wear|worn|wears
fixable|fix|fixed|fixes
bendable|bend|bent|bends
playable|play|played|plays`;

const VOC_ROWS = t => t.split('\n').map(r => r.split('|'));
const VOC_EM = c => (c ? c.split(',') : undefined);
const VOC_IT = (lv, topic, q, a, d, form, em) => {
  const it = { lv, q, a, d, topic, hint: VOC_HINT[lv] };
  if (form) it.form = form;
  if (em) it.em = em;
  return it;
};

function vocBuild() {
  const out = [];
  // level 1 opposites and level 2 synonyms
  for (const [w, a, d, em] of VOC_ROWS(VOC_L1)) out.push(VOC_IT(1, 'opposites', `What is the opposite of ${w}?`, a, d.split(','), '', VOC_EM(em)));
  for (const [w, a, d, em] of VOC_ROWS(VOC_L2)) out.push(VOC_IT(2, 'synonyms', `Which word means the same as ${w}?`, a, d.split(','), '', VOC_EM(em)));
  // level 3 compound words: which two words make it, and what do two words make
  const L = VOC_ROWS(VOC_L3), words = new Set(L.map(x => x[0])), n = L.length;
  const other = (i, k, ok) => { // the next part from another compound (k steps on) that passes ok
    for (let j = 1; j < n; j++) { const c = L[(i + k * j) % n]; if (ok(c)) return c; }
    return L[(i + 1) % n];
  };
  L.forEach(([w, a, b, em], i) => {
    const e = em ? em.split(',') : undefined;
    const d1 = other(i, 7, c => c[2] !== b && !words.has(a + c[2]));
    const d2 = other(i, 11, c => c[1] !== a && !words.has(c[1] + b));
    // AUDIT-READ: the third wrong choice was the right two words turned round ("bow + rain" for rainbow): they ARE the two words that
    // make it, so a child who picked them was right. It is the two parts of another compound now (the branch a few items already took).
    const d3 = other(i, 13, c => c[1] !== a && c[2] !== b && !words.has(c[1] + d1[2])).slice(1, 3).join(' + ');
    out.push(VOC_IT(3, 'compound', `Which two words make ${w}?`, a + ' + ' + b, [a + ' + ' + d1[2], d2[1] + ' + ' + b, d3], 'wide', e));
  });
  L.forEach(([w, a, b], i) => {
    if (i % 3) return; // one in three also gets the "put them together" form (16 items)
    const near = L.filter(x => x[0] !== w && (x[1] === a || x[2] === b || x[1] === b || x[2] === a)).map(x => x[0]);
    const d = [...new Set([...near, ...[5, 9, 14, 20].map(k => L[(i + k) % n][0])])].filter(x => x !== w).slice(0, 3);
    out.push(VOC_IT(3, 'compound', `What do ${a} and ${b} make together?`, w, d, ''));
  });
  // level 4 prefixes
  const P4 = ['un', 're', 'pre', 'dis', 'mis'];
  VOC_ROWS(VOC_L4A).forEach(([k, p, b, m]) => {
    const word = p + b, not = `not ${b}`, again = `${b} again`, before = `${b} before`, wrong = `${b} the wrong way`;
    let a, d;
    if (k == 'n') { a = not; d = [`very ${b}`, again, `more ${b}`]; }
    else if (k == 'd') { a = not; d = [again, before, wrong]; }
    else if (k == 'u') { a = m; d = [again, before, wrong]; }
    else if (k == 'a') { a = again; d = [not, before, wrong]; }
    else if (k == 'b') { a = before; d = [not, again, wrong]; }
    else { a = wrong; d = [not, again, before]; }
    out.push(VOC_IT(4, 'prefix', `What does ${word} mean?`, a, d, 'wide'));
  });
  VOC_ROWS(VOC_L4B).forEach(([p, b, m], i) => {
    const sib = p == 'un' ? 'dis' : p == 'dis' ? 'un' : '';
    const rest = P4.filter(x => x != p && x != sib);
    const d = [...(sib ? [sib] : []), ...rest.slice(i % rest.length), ...rest.slice(0, i % rest.length)].slice(0, 3);
    // RELC-WORDS R1 (owner, 2026-11-28): read as words, not "blankfair equals"
    out.push(Object.assign(VOC_IT(4, 'prefix', `___ ${b} means ${m}. Which start piece?`, p, d, ''), {say: `Which start piece makes a word that means ${m}?`}));
  });
  // level 5 suffixes
  const S5 = ['ful', 'less', 'ly', 'er', 'est', 'able'];
  const sfx = (a, i) => { const r = S5.filter(x => x != a); const o = i % 3; return [r[o], r[(o + 2) % 5], r[(o + 3) % 5]]; };
  const A5 = (word, m, d) => out.push(VOC_IT(5, 'suffix', `What does ${word} mean?`, m, d, 'wide'));
  // R-01r: "full of thanks" (not "full of thank"), "in an old way" (not "in a old way")
  const nf = b => b == 'thank' ? 'thanks' : b, way = b => `in ${/^[aeiou]/.test(b) ? 'an' : 'a'} ${b} way`;
  for (const b of VOC_L5_FUL) A5(b + 'ful', `full of ${nf(b)}`, [`without ${nf(b)}`, `more ${nf(b)}`, `the most ${nf(b)}`]);
  for (const b of VOC_L5_LESS) A5(b + 'less', `without ${b}`, [`full of ${b}`, `more ${b}`, `the most ${b}`]);
  for (const b of VOC_L5_LY) A5(b + 'ly', way(b), [`more ${b}`, `the most ${b}`, `not ${b}`]);
  for (const b of VOC_L5_ER) A5(b + 'er', `more ${b}`, [way(b), `the most ${b}`, `not ${b}`]);
  for (const b of VOC_L5_EST) A5(b + 'est', `the most ${b}`, [`more ${b}`, way(b), `not ${b}`]);
  for (const [w, v, s] of VOC_ROWS(VOC_L5_AGENT)) A5(w, `a person who ${s}`, [`${v} again`, `${v} the wrong way`, `${v} before`]);
  for (const [w, v, pp, vs] of VOC_ROWS(VOC_L5_ABLE)) A5(w, `able to be ${pp}`, [`a person who ${vs}`, `${v} again`, `not able to be ${pp}`]);
  // add-the-ending items: base + ___ = meaning
  const B5 = [];
  for (const b of VOC_L5_FUL.slice(0, 4)) B5.push([b, 'ful', `full of ${b}`]);
  for (const b of VOC_L5_LESS.slice(0, 4)) B5.push([b, 'less', `without ${b}`]);
  for (const b of VOC_L5_LY.slice(0, 4)) B5.push([b, 'ly', way(b)]);
  for (const b of VOC_L5_ER.slice(0, 3)) B5.push([b, 'er', `more ${b}`]);
  for (const b of VOC_L5_EST.slice(0, 3)) B5.push([b, 'est', `the most ${b}`]);
  for (const [, v, pp] of VOC_ROWS(VOC_L5_ABLE).slice(0, 3)) B5.push([v, 'able', `able to be ${pp}`]);
  B5.forEach(([b, s, m], i) => out.push(VOC_IT(5, 'suffix', `${b} + ___ = ${m}`, s, sfx(s, i), '')));
  return out;
}


/* ---------- levels 6-10 (P2-23) ----------
   Level 6 homophones (cloze), 7 context clues (the harder word shows in bold), 8 figurative language (idiom meanings and which
   kind of language), 9 Greek and Latin roots, 10 analogies and shades of meaning. Every item has 4 choices and one right answer;
   the tests check that no choice is also right. Order-by-strength needs the `order` builder that does not exist yet (PROGRESS,
   Ideas and issues), so level 10 asks for the strongest or the weakest word as a choice. A word between * stars * prints in bold. */

const VOC_HINT_B = {
  6: 'Say each choice out loud: they sound alike. Pick the spelling whose meaning this sentence needs.',
  7: 'Read the words around the bold word. They give clues. Put each choice in its place and see which one fits.',
  8: 'Do not read the words one by one. Picture what the writer really means, then pick the choice that says it plainly.',
  8.1: 'Look for the clue words "like" or "as". Does a thing act like a person? Is one thing said to BE another? Or is it a saying?',
  9: 'Split the word into its root pieces. Put the piece meanings together, then find the choice that matches.',
  9.1: 'Think of two words you know that share this piece. What do they have in common?',
  10: 'Say how the first pair is connected in a sentence. Then use the very same connection for the second pair.',
  10.1: 'Picture the words as steps on a ladder, from a little to a lot. Which step is at the very end the question asks about?',
};

// level 6: sentence | right word | the word that sounds the same | two words that do not fit
const VOC_L6 = `I can ___ the whole ocean from here.|see|sea|saw,seed
The big ship sailed across the ___.|sea|see|seat,sell
Please ___ your name at the top of the page.|write|right|wrote,wrap
Turn ___ at the stop sign.|right|write|ride,white
I ___ the answer to the riddle yesterday.|knew|new|know,no
She wore a ___ red coat to school today.|new|knew|now,know
The kids hung ___ coats on the hooks.|their|there|they're,them
Look over ___ by the big tree.|there|their|then,these
I think ___ going to win the game.|they're|their|there,them
I have ___ pet fish at home.|two|to|too,tow
Can I come with you, ___?|too|to|two,toe
We walked ___ the park after lunch.|to|too|two,toe
Is this ___ lunch box?|your|you're|you,yours
I think ___ very kind to share.|you're|your|you,yours
The puppy wagged ___ tail.|its|it's|is,it
___ raining outside, so take an umbrella.|It's|Its|Him,His
Can you ___ the music from the next room?|hear|here|hair,heard
Come over ___ and sit next to me.|here|hear|her,hire
I will ___ a new notebook at the store.|buy|by|bye,bay
Wave and say ___ to your friend!|bye|buy|by,bike
Please sit ___ the window.|by|buy|bye,bay
I have ___ crayons in my box.|four|for|fore,fur
This gift is ___ you.|for|four|fore,far
Our team ___ the game on Friday.|won|one|want,own
I ate only ___ cookie after dinner.|one|won|on,own
The ___ is bright and warm today.|sun|son|sin,run
Her ___ plays the drums in a band.|son|sun|sin,soon
Mom mixed ___ and eggs to make a cake.|flour|flower|floor,flow
A bee landed on the yellow ___.|flower|flour|floor,flow
The ___ arrived with a postcard from Gran.|mail|male|mile,pail
A rooster is a ___ chicken.|male|mail|mall,mile
The cat's long ___ was soft and fluffy.|tail|tale|tall,toil
Grandpa told us a funny ___ at bedtime.|tale|tail|tall,tile
The ___ landed safely at the airport.|plane|plain|plan,lane
She wore a ___ white shirt with no pictures.|plain|plane|plan,plant
I ate a juicy ___ for a snack.|pear|pair|peer,pearl
She bought a new ___ of shoes.|pair|pear|peer,pail
Let's ___ at the park at noon.|meet|meat|met,melt
Dad cooked ___ for dinner.|meat|meet|beat,seat
We go to the library once a ___.|week|weak|weep,wick
The baby bird was too ___ to fly.|weak|week|weep,wake
The sky is ___ today.|blue|blew|blow,glue
The wind ___ my hat right off.|blew|blue|blow,glow
She ___ a big lunch at school.|ate|eight|eat,at
I have ___ stickers in my pocket.|eight|ate|eat,at
___ Grandma, thank you for the gift.|Dear|Deer|Door,Dare
We saw a ___ eating grass in the woods.|deer|dear|door,dare
The mole dug a ___ in the yard.|hole|whole|hall,hold
I ate the ___ pizza by myself.|whole|hole|hold,hall
Yesterday we ___ our bikes to school.|rode|road|ride,rod
The car drove down the long ___.|road|rode|ride,rod
The boat has a big white ___.|sail|sale|sell,soil
All the shoes are on ___ at the store.|sale|sail|sell,sole
He walked up each ___ one by one.|stair|stare|star,steer
It is rude to ___ at people.|stare|stair|star,steer
Please ___ for me by the door.|wait|weight|wet,white
The ___ of the backpack surprised me.|weight|wait|wet,white
The table is made of ___.|wood|would|hood,wouldn't
I ___ like some juice, please.|would|wood|hood,wool
I ___ I could fly like a bird.|wish|which|watch,wash
___ coat is yours?|Which|Wish|Watch,With
Be careful not to ___ the glass.|break|brake|bread,bleak
Press the ___ to stop the bike.|brake|break|bark,bake
A tiny red ___ carried a crumb up the leaf.|ant|aunt|and,at
My ___ lives in Texas and sends me cards.|aunt|ant|and,hunt
A big brown ___ ate the berries.|bear|bare|bean,beard
We walked on the sand in our ___ feet.|bare|bear|beard,bar
The brave ___ rode a horse to the castle.|knight|night|light,kit
The stars shine in the dark ___.|night|knight|light,right
I ate a ___ of cake at the party.|piece|peace|pace,place
After the war, the land was at ___.|peace|piece|pole,pearl
We left ___ boots by the door.|our|hour|out,are
The movie was one ___ long.|hour|our|out,ore
Read the poem ___ to the class.|aloud|allowed|aloof,along
Dogs are not ___ in the pool.|allowed|aloud|along,ahead
I wonder ___ it will rain tomorrow.|whether|weather|wither,feather
The ___ is sunny and warm today.|weather|whether|wither,feather
She ___ the ball to me.|threw|through|thrown,three
We walked ___ the long tunnel.|through|threw|though,thought
Have you ___ my red hat?|seen|scene|seem,seat
The last ___ of the play was funny.|scene|seen|seem,scent
The lion shook his big ___.|mane|main|man,mine
The ___ road was busy with cars.|main|mane|man,mean
The bridge is made of strong ___.|steel|steal|stool,steep
It is wrong to ___ a toy from a shop.|steal|steel|steam,stale
Our team will ___ the other team.|beat|beet|bead,belt
The red ___ grew in the garden.|beet|beat|beep,belt
I will ___ my old bike to a neighbor.|sell|cell|sale,seal
The smallest living part of a plant is a ___.|cell|sell|seal,sill
It is not ___ to cheat at games.|fair|fare|far,fire
The bus ___ was two dollars.|fare|fair|far,fire
A cut will ___ in a few days.|heal|heel|heat,head
The back of your foot is your ___.|heel|heal|heat,head
I was ___ on the long car trip.|bored|board|bird,bared
Write your name on the ___ with chalk.|board|bored|bird,beard`;

// level 7: sentence with the hard word in *stars* | its meaning | three meanings that do not fit
const VOC_L7 = `The *enormous* elephant was bigger than our house.|very large|very small,very loud,very old
Sam was *ecstatic*, jumping and cheering for his win.|very happy|very tired,very angry,very scared
The *timid* kitten hid under the bed from the thunder.|shy and easily scared|bold and brave,sleepy,hungry
It was a *scorching* day, and the sand burned our feet.|extremely hot|slightly cool,rainy,windy
The *ancient* ruins were thousands of years old.|very old|brand new,very tall,very clean
Dad was *exhausted* after he ran the long race.|very tired|very hungry,very proud,very excited
The *vast* desert stretched as far as we could see.|huge in size|tiny,very hot,very narrow
Mia *hesitated* at the door, unsure if she should knock.|paused because she was unsure|ran quickly,shouted loudly,walked away angry
The soup was *bland*, so I added salt for flavor.|having little flavor|very spicy,very hot,very sweet
The *fragile* vase broke when it fell on the floor.|easily broken|very heavy,very old,very bright
We were *famished* after hiking all day, so we ate a huge dinner.|very hungry|very sleepy,very cold,very dirty
The thief moved *stealthily* so no one would hear him.|quietly and secretly|loudly,slowly and sadly,quickly and happily
The *dense* fog made it hard to see the road.|thick|thin,warm,fast
Leo was *reluctant* to jump in the cold lake, so he waited.|unwilling|eager,able,allowed
The *meager* meal was only one slice of bread.|very small in amount|very large,very tasty,very hot
The teacher *praised* Ana for her hard work and good grades.|said good things about|scolded,ignored,forgot
A *vivid* rainbow stretched across the sky in bright colors.|bright and clear|dull,faint,tiny
The *novice* skater fell often because it was her first day.|a beginner|an expert,a teacher,a judge
After the storm, the river *swelled* and covered the path.|grew bigger|dried up,froze,slowed down
The *frigid* water made me shiver all over.|very cold|very deep,very clean,very salty
The twins looked *identical*, and I could not tell them apart.|exactly alike|very different,very young,very tall
Be *cautious* when you cross the busy street.|careful|loud,quick,rude
The tiny puppy was *adorable*, and everyone smiled at it.|very cute|very loud,very dirty,very fast
She gave a *brief* talk that lasted only one minute.|short|long,boring,loud
The *rickety* bridge shook and creaked under our feet.|shaky and falling apart|strong and new,very long,very high
My grandpa is *generous* and shares everything he has.|giving and kind|selfish,lazy,loud
The tricky riddle *baffled* us, and we could not figure it out.|confused|bored,frightened,pleased
It was *drizzling*, just a few light drops of rain.|raining lightly|pouring hard,snowing,thundering
The *rowdy* crowd cheered and shouted all night long.|noisy and wild|calm and quiet,tired,hungry
Tom was *furious* when his sister broke his model plane.|very angry|very sad,very surprised,very sleepy
The *sturdy* table held all of the heavy books.|strong|weak,small,old
We *dashed* to the bus when we heard it coming.|ran quickly|walked slowly,crawled,waited
The cave was *gloomy*, with dark shadows in every corner.|dark and sad-looking|bright and cheerful,warm,huge
A *gigantic* wave rose above the tiny boat.|extremely big|extremely thin,extremely slow,extremely loud
The *curious* cat sniffed every corner of the new house.|eager to find out|sleepy,afraid,hungry
The *tranquil* lake was calm and quiet at dawn.|peaceful|stormy,crowded,cold
Please *conserve* water by turning off the tap.|save|waste,pour,boil
He spoke *sternly*, with a serious face, so we listened.|in a strict way|in a silly way,in a sleepy way,in a joyful way
The *abandoned* house had empty rooms and broken windows.|left empty and uncared for|newly built,full of visitors,very small
The *colossal* statue was taller than a ten-story building.|enormous|tiny,fragile,plain
Nora *pondered* the puzzle for a long time before she answered.|thought about it carefully|laughed at it,threw it away,forgot about it
The soldiers were *valiant* and never gave up the fight.|brave|afraid,lazy,rude
His *tattered* coat had holes and loose threads.|old and torn|new and clean,warm,bright
The *spacious* room had plenty of space for everyone to sit.|having a lot of room|crowded,dark,cold
The *nimble* acrobat jumped and twisted with ease.|quick and graceful|slow and clumsy,loud,tall
When the baby cried, Mom *soothed* her with a soft song.|calmed|frightened,woke up,teased
They were *thrilled* by the roller coaster, screaming and laughing.|very excited|bored,sleepy,confused`;

// level 8 idioms: phrase | what it means | three meanings that do not fit
const VOC_L8A = `it's raining cats and dogs|it is raining very hard|pets are falling from the sky,it is raining a little,the rain has stopped
a piece of cake|very easy|a dessert,very hard,a birthday gift
break the ice|start a friendly talk|crack some frozen water,end a fight,go ice skating
under the weather|feeling sick|standing outside,caught in a storm,very cold
spill the beans|tell a secret|drop some food,cook dinner,tell a lie
hit the books|study hard|throw books away,buy new books,close a book
let the cat out of the bag|share a secret by mistake|find a lost pet,open a bag,be very noisy
cost an arm and a leg|be very expensive|hurt a person,be free,be cheap
once in a blue moon|very rarely|every night,when it is dark,on your birthday
bite off more than you can chew|take on too much|eat too fast,take a big bite,be very hungry
on cloud nine|extremely happy|high in the sky,very sad,lost
the ball is in your court|it is your turn to act|you are playing tennis,you lost the ball,you must wait
burn the midnight oil|stay up late working|light a lamp,waste some oil,cook at night
hold your horses|wait and be patient|stop riding,get a horse,hurry up
a blessing in disguise|something good that seemed bad at first|a funny costume,a bad surprise,a hidden gift
a couch potato|someone who sits and watches TV a lot|a kind of vegetable,a farmer,a fast runner
butterflies in my stomach|a nervous feeling|a stomach ache from bugs,a hungry feeling,a tasty snack
through thick and thin|in good times and bad times|in a forest,in a hurry,with a thin friend
go the extra mile|try harder than expected|run a long race,travel far away,quit early
a drop in the bucket|a very small part of what is needed|a leaking pail,a big part,a lot of water
cry over spilled milk|be upset about something that cannot be changed|clean up a mess,drink some milk,pour a glass
the early bird catches the worm|people who start early do well|birds eat worms,wake up late,worms hide
sit on the fence|not choose a side|build a fence,rest outside,climb up high
jump on the bandwagon|join something popular|ride in a parade,play in a band,leave early
feeling blue|feeling sad|feeling cold,feeling sick,feeling sleepy
get cold feet|become nervous and back out|have chilly toes,start to run,feel brave`;

// level 8 kinds of language: phrase | kind (simile, metaphor, personification, idiom)
const VOC_L8B = `as busy as a bee|simile
as cold as ice|simile
ran like the wind|simile
slept like a log|simile
as quiet as a mouse|simile
her eyes sparkled like stars|simile
as light as a feather|simile
as brave as a lion|simile
as sweet as honey|simile
swam like a fish|simile
Time is a thief.|metaphor
Her smile is sunshine.|metaphor
The moon is a silver coin.|metaphor
Life is a roller coaster.|metaphor
The snow was a white blanket.|metaphor
He is a rock in hard times.|metaphor
The city is a jungle.|metaphor
Books are keys to new worlds.|metaphor
The stars were diamonds in the sky.|metaphor
The wind whispered through the trees.|personification
The sun smiled down on us.|personification
The flowers danced in the breeze.|personification
The old house groaned in the storm.|personification
The moon winked at the sleepy town.|personification
The leaves clapped in the wind.|personification
My alarm clock screamed at me.|personification
The waves reached out to hug the shore.|personification
He spilled the beans.|idiom
She is under the weather.|idiom
The test was a piece of cake.|idiom
It cost an arm and a leg.|idiom
Hold your horses!|idiom
We will break the ice.|idiom`;

// level 9 roots: root | meaning | two example words
const VOC_L9R = `bio|life|biology, biography
geo|earth|geography, geology
graph|write|autograph, paragraph
tele|far|telephone, television
photo|light|photograph, photocopy
aqua|water|aquarium, aquatic
port|carry|transport, portable
rupt|break|erupt, interrupt
spect|look|inspect, spectator
struct|build|structure, construct
scrib|write|describe, scribble
dict|say|predict, dictate
micro|small|microscope, microphone
therm|heat|thermometer, thermos
chron|time|chronicle, chronological
phon|sound|telephone, microphone
meter|measure|thermometer, centimeter
ject|throw|eject, reject
aud|hear|audience, audible
auto|self|autograph, automatic
cred|believe|credit, incredible
astro|star|astronaut, astronomy
ped|foot|pedal, pedestrian
dent|tooth|dentist, dental`;

// level 9 words: word | what it means | three meanings that do not fit
const VOC_L9W = `biology|the study of living things|the study of the earth,the study of the stars,the study of water
geography|the study of the earth and its places|the study of living things,the study of heat,the study of sounds
autograph|a person's own signature|a call from far away,a picture made with light,a book about life
telephone|a device that carries sound from far away|a tool that measures how hot or cold something is,a tool for seeing tiny things,a way to write fast
telescope|a tool for seeing things far away|a tool for seeing tiny things,a tool for measuring heat,a tool for writing
microscope|a tool for seeing very small things|a tool for seeing far away,a tool for measuring heat,a tool for writing
thermometer|a tool that measures how hot or cold something is|a tool that sees far away,a tool that measures sound,a tool that measures water
photograph|a picture made with light|a drawing of the earth,a story about a life,a call from far away
aquarium|a tank of water for fish|a cage for birds,a house for plants,a room for heat
aquatic|living or happening in water|living on land,living in the air,living underground
transport|to carry from one place to another|to break apart,to look closely,to write down
portable|able to be carried|able to be broken,able to be seen,able to be built
erupt|to burst out suddenly|to build up slowly,to look at,to write down
interrupt|to break into what someone is saying|to carry across,to write between,to look carefully
inspect|to look at closely|to build up,to break in,to carry in
spectator|a person who watches|a person who builds,a person who writes,a person who carries
structure|something that is built|something that is written,something that is broken,something that is carried
construct|to build|to break,to carry,to write
describe|to write or tell what something is like|to build with care,to break into pieces,to carry far away
scribble|to write quickly and messily|to look quickly,to carry roughly,to build slowly
manuscript|a book or paper written by hand|a tool for seeing far,a picture made with light,a machine that builds
dictate|to say words out loud for someone to write|to build with words,to look at closely,to carry out
predict|to say what will happen before it does|to build ahead,to break in front,to carry before
chronological|in the order that things happened in time|in size order,in alphabet order,in color order
microphone|a tool that picks up sound|a tool that makes far things near,a tool that measures how hot or cold something is,a tool that writes
automatic|working by itself|working far away,working with heat,working in water
biography|the written story of a person's life|a picture of the earth,a tool for tiny things,a map of the sky
geology|the study of the earth's rocks and soil|the study of living things,the study of heat,the study of the stars
export|to carry goods out to another place|to carry goods in,to break goods apart,to look at goods
import|to bring goods in from another place|to send goods out,to build goods,to write about goods
audible|able to be heard|able to be seen,able to be carried,able to be written
audience|a group of people who gather to hear something|a group of people who build something,a group that writes a book,a group that measures time
transmit|to send across a distance|to break across,to see across,to write across
thermal|having to do with heat|having to do with light,having to do with sound,having to do with water
eject|to throw out|to carry out,to break out,to look out
astronaut|a person who travels in space|a collector of rocks,a measurer of heat,a writer of books
pedestrian|a person who travels on foot|a person who travels by train,a person who travels by boat,a person who flies a plane
dentist|a doctor who cares for teeth|a doctor who cares for feet,a doctor who cares for eyes,a doctor who cares for ears`;

// level 10 analogies: first : second :: third : ? | answer | three words that do not fit
const VOC_L10A = `hot : cold :: up : ?|down|high,over,top
big : small :: fast : ?|slow|quick,speedy,race
puppy : dog :: kitten : ?|cat|mouse,bird,fish
bird : nest :: bee : ?|hive|honey,flower,wing
pen : write :: scissors : ?|cut|paper,hand,sharp
finger : hand :: toe : ?|foot|leg,shoe,sock
dog : animal :: rose : ?|flower|garden,red,petal
teacher : school :: doctor : ?|hospital|patient,medicine,nurse
happy : sad :: day : ?|night|sun,sleep,moon
cold : freezing :: hot : ?|scorching|warm,cool,summer
glove : hand :: sock : ?|foot|shoe,toe,leg
sing : song :: paint : ?|picture|brush,color,paper
eye : see :: ear : ?|hear|sound,head,loud
fish : swim :: bird : ?|fly|wing,nest,feather
leaf : tree :: page : ?|book|read,paper,word
cow : milk :: hen : ?|egg|feathers,farm,chicken
shoe : foot :: hat : ?|head|cap,hair,sun
tall : short :: wide : ?|narrow|long,large,deep
cub : bear :: calf : ?|cow|hen,dog,pig
clock : time :: ruler : ?|length|wood,draw,desk
north : south :: east : ?|west|up,sun,map
student : learn :: chef : ?|cook|eat,food,kitchen
smile : happy :: frown : ?|sad|glad,funny,loud
light : dark :: loud : ?|quiet|noisy,sound,big
apple : fruit :: carrot : ?|vegetable|orange,garden,snack
car : road :: boat : ?|water|wheel,sky,sand
wheel : car :: wing : ?|airplane|boat,tree,truck
smooth : rough :: soft : ?|hard|fluffy,quiet,warm
first : last :: begin : ?|end|start,open,middle
hot : sun :: cold : ?|ice|sand,fire,desert
kind : mean :: honest : ?|dishonest|truthful,fair,careful
author : book :: artist : ?|painting|pencil,gallery,museum
mouse : squeak :: dog : ?|bark|bite,tail,fur
scared : terrified :: tired : ?|exhausted|sleepy,bed,rested
week : seven days :: dozen : ?|twelve|ten,twenty,six
island : water :: oasis : ?|desert|ocean,forest,mountain`;

// level 10 shades of meaning: four words from weak to strong | question for the strongest | question for the weakest
const VOC_L10S = `bothered,annoyed,angry,furious|Which word shows the MOST anger?|Which word shows the LEAST anger?
content,glad,joyful,ecstatic|Which word shows the MOST joy?|Which word shows the LEAST joy?
nervous,afraid,frightened,terrified|Which word shows the MOST fear?|Which word shows the LEAST fear?
sleepy,tired,worn out,exhausted|Which word shows the MOST tiredness?|Which word shows the LEAST tiredness?
cool,chilly,cold,freezing|Which word means the coldest?|Which word means the least cold?
mild,warm,hot,scorching|Which word means the hottest?|Which word means the least hot?
small,big,huge,gigantic|Which word means the biggest?|Which word means the smallest?
stroll,walk,jog,sprint|Which word means the fastest way to move?|Which word means the slowest way to move?
whisper,talk,shout,scream|Which word means the loudest way to speak?|Which word means the quietest way to speak?
okay,good,great,fantastic|Which word means the very best?|Which word means just a little good?
mist,drizzle,rain,downpour|Which word means the heaviest rain?|Which word means the lightest rain?
breeze,wind,gale,hurricane|Which word means the strongest wind?|Which word means the gentlest wind?
dim,bright,brilliant,blinding|Which word means the brightest light?|Which word means the faintest light?
few,some,many,countless|Which word means the greatest amount?|Which word means the smallest amount?`;
// RELC-WORDS R4 (owner, 2026-11-28): sleepy or tired, which is less? Never asked (genBank skips an item marked off); the item keeps its
// place so a saved review item (q.bk.bi) still finds its own item
const VOC_OFF = ['Which word shows the LEAST tiredness?'];

function vocBuildB() {
  const out = [];
  // long choices get one button per row (form wide), short ones sit two to a row
  const it = (lv, topic, q, a, d, hint) => {
    const item = { lv, q, a, d, topic, hint: hint || VOC_HINT_B[lv] };
    if (Math.max(a.length, ...d.map(x => x.length)) > 8) item.form = 'wide';
    out.push(item);
  };
  // level 6 homophones: the word that sounds the same is always one of the choices
  VOC_ROWS(VOC_L6).forEach(([s, a, h, d]) => it(6, 'homophones', s, a, [h, ...d.split(',')]));
  // level 7 context clues
  VOC_ROWS(VOC_L7).forEach(([s, a, d]) => it(7, 'context clues', `${s} What does *${s.match(/\*([^*]+)\*/)[1]}* mean?`, a, d.split(',')));
  // level 8 figurative language
  VOC_ROWS(VOC_L8A).forEach(([p, a, d]) => it(8, 'idioms', `What does "${p}" mean?`, a, d.split(',')));
  const KINDS = ['simile', 'metaphor', 'personification', 'idiom'];
  // AUDIT-READ: a second kind that is also right is never offered. A stock simile (as busy as a bee, slept like a log) is a fixed saying
  // too, so "idiom" is left out for the similes; "The test was a piece of cake." says one thing IS another, so "metaphor" is left out.
  const ALSO = (p, k) => (k == 'simile' ? ['idiom'] : k == 'idiom' && / (is|was|are|were) a /.test(p) ? ['metaphor'] : []);
  VOC_ROWS(VOC_L8B).forEach(([p, k]) => it(8, 'figurative language', `Which kind of language is "${p}"?`, k, KINDS.filter(x => x != k && !ALSO(p, k).includes(x)), VOC_HINT_B[8.1]));
  // level 9: what a root means (the wrong choices are other roots' meanings), then what a word built from roots means
  const R = VOC_ROWS(VOC_L9R), meanings = [...new Set(R.map(r => r[1]))];
  R.forEach(([r, m, ex], i) => {
    const pool = meanings.filter(x => x != m);
    it(9, 'word roots', `What does the root *${r}* mean? (${ex})`, m, [0, 7, 13].map(k => pool[(i * 3 + k) % pool.length]), VOC_HINT_B[9.1]);
  });
  VOC_ROWS(VOC_L9W).forEach(([w, a, d]) => it(9, 'word roots', `What does *${w}* mean?`, a, d.split(',')));
  // level 10: analogies, then the strongest and the weakest word of a set
  // RELC-WORDS R2 (owner, 2026-11-28): "glove : hand :: sock : ?" is said "Glove is to hand as sock is to what?"
  VOC_ROWS(VOC_L10A).forEach(([q, a, d]) => {
    it(10, 'analogies', q, a, d.split(','));
    const [x, y, z] = q.split(/ :: | : /);
    out[out.length - 1].say = `${x[0].toUpperCase() + x.slice(1)} is to ${y} as ${z} is to what?`;
  });
  VOC_ROWS(VOC_L10S).forEach(([w, top, low]) => {
    const ws = w.split(',');
    it(10, 'shades of meaning', top, ws[3], ws.slice(0, 3), VOC_HINT_B[10.1]);
    it(10, 'shades of meaning', low, ws[0], ws.slice(1), VOC_HINT_B[10.1]);
    if (VOC_OFF.includes(low)) out[out.length - 1].off = 1;
  });
  return out;
}

BANK.vocab = vocBuild().concat(vocBuildB());
// LEARN-FIX-1: wish / which do not sound alike, so they leave the homophones (marked off: each item keeps its place, so a saved review
// item, q.bk.bi, still finds its own item)
BANK.vocab.forEach(it => { if (it.lv == 6 && /^(wish|which)$/i.test(it.a)) it.off = 1; });

// ---- KINDS2 (docs/KINDS2-SPEC.md 3): mark and sort items, appended at the END so saved review items (q.bk.bi) keep their item ----
// level 7: tap the clue word (an "X, or Y," clue gives the meaning); level 8: literal or figurative (sort 40%, 49b-kinds2.js BANKMIX)
BANK.vocab.push(
  ...[['The room was cluttered, or messy, after the party.', 'cluttered', 'messy'],
    ['The puppy was drowsy, or sleepy, after its long walk.', 'drowsy', 'sleepy'],
    ['The colossal, or huge, whale swam past our boat.', 'colossal', 'huge'],
    ['Sam felt anxious, or worried, before the test.', 'anxious', 'worried'],
    ['The lake water was frigid, or cold, this morning.', 'frigid', 'cold'],
    ['The lion was ferocious, or fierce, when it roared.', 'ferocious', 'fierce']]
    .map(([sent, w, a]) => ({lv: 7, topic: 'context clues', form: 'mark', q: `Tap the clue word that tells what ${w} means.`, sent, a,
      say: `Tap the clue word that tells what ${w} means. ${sent}`, hint: 'Look right after the hard word. The word after "or" can tell you what it means.'})),
  ...[{literal: ['ate a piece of cake', 'a bee in the garden'], figurative: ['as busy as a bee', 'the test was a breeze']},
    {literal: ['ice in my glass', 'slept in a bed'], figurative: ['slept like a log', 'as cold as ice']},
    {literal: ['heavy rain today', 'the dog barked'], figurative: ['raining cats and dogs', 'the wind howled']},
    {literal: ['a bright star', 'a long walk'], figurative: ['Mia is a shining star', 'time flies']},
    {literal: ['a broken window', 'an old clock'], figurative: ['a heart of gold', 'the stars danced']}]
    .map(bins => ({lv: 8, topic: 'figurative language', form: 'sort', q: 'Sort them: literal or figurative?', bins,
      hint: 'Literal words mean just what they say. Figurative language compares, stretches the truth, or gives things human actions.'}))
);
// LEARN-FIX-1: two true homophones in place of wish / which (level 6), appended at the END so saved review items keep their item. They
// wait for the owner: off unless LEARN_W1 (bankRebuild still finds them for a review item saved while they were on)
BANK.vocab.push(...LW1.voc6.map(([q, a, h, d]) => ({lv: 6, topic: 'homophones', q, a, d: [h, ...d.split(',')], hint: VOC_HINT_B[6], off: LEARN_W1 ? 0 : 1})));
/* Wearable drawings (P4-07; DESIGN_SYSTEM.md 6.4). Code and rules: src/js/17-wear.js (helpers wVol, wBall, wLn, wHi, wStar ...; rwStarD / rwSpark from 18-reward-art.js).
   WEAR[id] = markup on the 64 grid, keyed by the item id the save stores (the emoji in 42-paths.js SHOP and BPRIZE).
   Hats: bottom centre (32, 60) sits on the head. Toys: the hand holds (32, 32). WEAR_EMB[id] = a prize emblem on the 64 grid,
   centred on (32, 32), shown on a gold rosette (the boss-prize hats here, and RW.badge on the boss intro).
   This file only builds strings while it loads (the helpers are code, loaded before it). */
// item names, shown and spoken on the shop cards
var WEAR_NAME = {
  '🧢': 'Cap', '🎀': 'Bow', '🎩': 'Top hat', '⛑️': 'Helmet', '🎓': 'Grad cap', '👑': 'Crown',
  '🎈': 'Balloon', '🍭': 'Lollipop', '⚽': 'Ball', '🧸': 'Teddy', '🪁': 'Kite', '🪀': 'Yo-yo', '🏆': 'Trophy',
  '🌼': 'Daisy badge', '⭐': 'Star badge', '🎉': 'Party badge', '🪐': 'Planet badge', '🌈': 'Rainbow badge', '🔥': 'Fire badge',
  '💎': 'Gem badge', '🍀': 'Clover badge', '🌙': 'Moon badge', '⚡': 'Lightning badge', '🍩': 'Donut badge', '🎵': 'Music badge',
};
var WEAR = WEAR || {};
var WEAR_EMB = WEAR_EMB || {};

// ---- hats ----
// cap: a blue cap worn a little sideways, the peak to the right, a gold star on the front
WEAR['🧢'] = wContact(21) +
  wVol('M10 58C9 38 19 25 32 25C45 25 55 38 54 58Q32 64 10 58Z', 'b2', 'b') +
  wLn('M32 27.5Q31 42 32 58M21 31Q18.5 44 20 59M43 31Q45.5 44 44 59', 'b2', 1.6, .7) +
  wHi(19.5, 39, 3.4, 8, 18, 'b1', .9) +
  `<path ${wF('b3')} d="M11 54Q32 60 53.5 54L54 58Q32 64 10 58Z" opacity=".55"/>` +
  `<path ${wF('b3')} d="M37 55Q51 51 61.5 55.5Q63.5 60 58.5 62Q46 65 35 62Z"/>` +
  `<path ${wF('b2')} d="M36 54Q50 49.5 60.5 53.5Q62.5 57.5 58 59.5Q46 62 34.5 59.5Z"/>` +
  `<path ${wF('b')} d="M37 53.5Q49 49.5 58.5 52.5Q55 54.5 46 55.5Q40 56.5 36 56Z"/>` +
  wStar(31, 43, 7.2) +
  `<circle cx="32" cy="25.5" r="3.6" ${wF('b2')}/><circle cx="31.3" cy="24.8" r="2.7" ${wF('b')}/>`;

// bow: a big red bow with a knot and two short tails
WEAR['🎀'] = (() => {
  const loop = 'M30 46C22 35 7 30 4.5 39.5C2.5 48 7 58.5 14.5 58C21 57.5 27 53 30 49.5Z';
  const fold = 'M29 47.5C24 42 16 40 14 43.5C17.5 46 23 48.5 29 50Z';
  const tail = 'M29.5 51L19 63.5L24.5 62.5L26.5 67L33 54Z';
  return wVol(tail, 'r3', 'r2', .9) + wVol(wFlip(tail), 'r3', 'r2', .9) +
    wVol(loop, 'r2', 'r') + wVol(wFlip(loop), 'r2', 'r') +
    `<path ${wF('r3')} d="${fold}" opacity=".7"/><path ${wF('r3')} d="${wFlip(fold)}" opacity=".7"/>` +
    wLn('M25 41.5C18 36.5 10.5 34.5 8.5 39', 'r1', 2.4, .9) + wLn('M39 41.5C45 37 52 35.5 55 37.5', 'r1', 2.2, .6) +
    `<ellipse cx="32.4" cy="49.6" rx="6.6" ry="7.6" ${wF('r2')}/><ellipse cx="31.6" cy="48.6" rx="5.6" ry="6.6" ${wF('r')}/>` +
    wHi(29.8, 45.8, 2, 2.8, 20, 'r1', .95);
})();

// top hat: ink, a red band, the top face catching the light
WEAR['🎩'] = wContact(23) +
  wVol('M5 56.5Q5 50 32 50Q59 50 59 56.5Q59 62.5 32 62.5Q5 62.5 5 56.5Z', 'k', 'k2', .95) +
  `<path ${wF('k')} d="M14.5 53L16.5 24Q32 19.5 47.5 24L49.5 53Q32 58.5 14.5 53Z"/>` +
  `<path ${wF('k2')} d="M14.5 52L16.5 24Q31 20 44.5 23L46 53.5Q30 56.5 14.5 52Z"/>` +
  `<ellipse cx="32" cy="24" rx="15.5" ry="4" ${wF('e3')}/><ellipse cx="31" cy="23.7" rx="12" ry="2.6" ${wF('e2')} opacity=".5"/>` +
  `<path ${wF('r2')} d="M15.2 42.5Q32 47.5 48.8 42.5L49.5 53Q32 58.5 14.5 53Z"/>` +
  `<path ${wF('r')} d="M15.2 42.5Q31 46.8 45.5 43.3L46 51.5Q30 55.5 14.6 51.3Z"/>` +
  wLn('M17.5 45.2Q24 47.2 31 47.4', 'r1', 1.8, .9) +
  wLn('M21 28.5L20 40', 'e2', 3, .45) + wLn('M7 57Q8 53 18 52', 'e2', 2.2, .5);

// helmet: a red rescue helmet with a white cross
WEAR['⛑️'] = wContact(23) +
  wVol('M9 57C9 35 19 22 32 22C45 22 55 35 55 57Q32 61 9 57Z', 'r2', 'r') +
  `<path ${wF('r3')} d="M4.5 56.5Q32 50.5 59.5 56.5Q61.5 61.5 57 62.8Q32 58 7 62.8Q2.5 61.5 4.5 56.5Z"/>` +
  `<path ${wF('r2')} d="M5 55.8Q32 50 59 55.8Q59.5 58.5 56.5 59.6Q32 55 7.5 59.6Q4.5 58.5 5 55.8Z"/>` +
  `<rect x="28.4" y="29.4" width="8.4" height="21" rx="1.6" ${wF('w3')}/><rect x="22.4" y="35.6" width="20.4" height="8.4" rx="1.6" ${wF('w3')}/>` +
  `<rect x="27.6" y="28.6" width="8.2" height="20.6" rx="1.6" ${wF('w')}/><rect x="21.6" y="34.8" width="20.2" height="8.2" rx="1.6" ${wF('w')}/>` +
  wHi(18.5, 35, 3.6, 8.5, 28, 'r1', .9) + wHi(23, 27.5, 1.8, 2.6, 40, 'w', .7);

// graduation cap: an ink board and cap, a gold button and tassel
WEAR['🎓'] = wContact(17) +
  wVol('M15.5 38L15.5 54Q32 62.5 48.5 54L48.5 38Z', 'k', 'k2', .94) +
  `<path ${wF('k')} d="M1.5 33L32 21L62.5 33L62.5 36.5L32 48.5L1.5 36.5Z"/>` +
  `<path ${wF('k2')} d="M1.5 33L32 21L62.5 33L32 45Z"/>` +
  `<path ${wF('e3')} d="M5.5 32.6L32 22.4L32 32.8Z" opacity=".6"/>` +
  wLn('M32 33Q45 34.5 53 37.5L53 47', 'y2', 2.4) +
  `<path ${wF('y2')} d="M50 46.5Q53 44.5 56 46.5L57.5 58Q53 60.5 48.5 58Z"/><path ${wF('y')} d="M50.4 46.4Q52.6 45.2 54.8 46.4L55.6 56.6Q52.4 58.4 49.6 56.6Z"/>` +
  wLn('M51.6 48.5L51.2 55.5', 'y1', 1.6, .9) + wLn('M6.5 33.2L30 24.4', 'e3', 2, .7) +
  `<circle cx="32" cy="33" r="3" ${wF('y2')}/><circle cx="31.4" cy="32.4" r="2.2" ${wF('y')}/><circle cx="30.8" cy="31.8" r=".8" ${wF('y1')}/>`;

// crown: gold, five points with balls, red and blue gems
WEAR['👑'] = wContact(22) +
  wVol('M10 58L7.5 28L20.5 39L32 23L43.5 39L56.5 28L54 58Q32 62.5 10 58Z', 'y2', 'y') +
  `<path ${wF('y3')} d="M10.5 50Q32 54.5 53.5 50L54 58Q32 62.5 10 58Z"/>` +
  `<path ${wF('y2')} d="M10.4 49Q32 53.2 53.6 49L53.8 54.6Q32 58.8 10.3 54.6Z"/>` +
  wBall(7.5, 26.5, 3.8, 'y', 0) + wBall(32, 20.5, 4.2, 'y', 0) + wBall(56.5, 26.5, 3.8, 'y', 0) +
  wLn('M11.5 33L12.8 47', 'y1', 2.4, .9) + wLn('M27 32.5L30.5 27.5', 'y1', 2, .8) +
  `<ellipse cx="32.4" cy="52.4" rx="4.6" ry="3.6" ${wF('r3')}/><ellipse cx="31.8" cy="51.8" rx="3.8" ry="2.9" ${wF('r')}/>` +
  `<circle cx="30.6" cy="50.9" r="1.2" ${wF('w')} opacity=".8"/>` +
  `<circle cx="19.4" cy="51.5" r="2.8" ${wF('b2')}/><circle cx="18.9" cy="51" r="2.1" ${wF('b')}/>` +
  `<circle cx="44.6" cy="51.5" r="2.8" ${wF('b2')}/><circle cx="44.1" cy="51" r="2.1" ${wF('b')}/>`;

// ---- toys (the hand holds 32, 32) ----
// balloon: red, floating up and to the right on a string
WEAR['🎈'] = wLn('M38.5 25C34 28 37 31 33 34C29.5 37 33.5 40 31 44', 'e3', 1.6) +
  wVol('M38.5 -16C48.5 -16 55.5 -7.5 55.5 2.5C55.5 13 47 21.5 38.5 22.5C30 21.5 21.5 13 21.5 2.5C21.5 -7.5 28.5 -16 38.5 -16Z', 'r2', 'r', .93) +
  `<path ${wF('r2')} d="M35.5 25.5L38.5 21.5L41.5 25.5Z"/>` +
  wHi(29.5, -2.5, 4, 8, 22, 'r1', .95) + wHi(30.5, -9.5, 2, 2.6, 30, 'w', .85);

// lollipop: a pink and white swirl on a white stick
WEAR['🍭'] = (() => {
  let sp = '';
  for (let i = 0, n = 36; i <= n; i++) {
    const t = i / n * 4.6 * Math.PI, r = 1.2 + t * .92;
    sp += (i ? 'L' : 'M') + wr1(32 + Math.cos(t) * r) + ' ' + wr1(2 + Math.sin(t) * r);
  }
  return `<path ${wF('w3')} d="M30.2 12L34.2 12L34.2 47Q32.2 49.5 30.2 47Z"/><path ${wF('w')} d="M30.2 12L32.8 12L32.8 47Q31.5 48.4 30.2 47Z"/>` +
    `<circle cx="32.6" cy="2.6" r="17" ${wF('p3')}/><circle cx="31.8" cy="1.8" r="15.9" ${wF('p')}/>` +
    wLn(sp, 'w', 3.2) + wLn('M19.5 11.5Q25 17.5 33.5 17.5Q43 17 47.5 8', 'p2', 3, .55) +
    wHi(23.5, -6, 2.6, 4.6, 40, 'w', .8);
})();

// ball: a white football with ink patches (the ones at the edge are cut by the ball's outline)
WEAR['⚽'] = (() => {
  const X = 31, Y = 29, RB = 13;
  const pent = (x, y, r, a) => {
    let d = '';
    for (let i = 0; i < 5; i++) {
      const q = (a + i * 72) * Math.PI / 180;
      let px = x + Math.cos(q) * r, py = y + Math.sin(q) * r;
      const dx = px - X, dy = py - Y, l = Math.hypot(dx, dy);
      if (l > RB) { px = X + dx / l * RB; py = Y + dy / l * RB; } // keep the patch inside the ball
      d += (i ? 'L' : 'M') + wr1(px) + ' ' + wr1(py);
    }
    return d + 'Z';
  };
  let rim = '', lines = '';
  for (let i = 0; i < 5; i++) {
    const v = (-90 + i * 72) * Math.PI / 180, q = (-54 + i * 72) * Math.PI / 180;
    lines += `M${wr1(X + Math.cos(v) * 4.4)} ${wr1(Y + Math.sin(v) * 4.4)}L${wr1(X + Math.cos(v) * 13)} ${wr1(Y + Math.sin(v) * 13)}`;
    rim += `<path ${wF('k2')} stroke="var(--a-k2)" stroke-width="1.2" stroke-linejoin="round" d="${pent(X + Math.cos(q) * 13.6, Y + Math.sin(q) * 13.6, 4.6, -54 + i * 72 + 180)}"/>`;
  }
  return `<circle cx="32" cy="30" r="16" ${wF('w3')}/><circle cx="32" cy="30.2" r="14.9" ${wF('w2')}/>` +
    `<circle cx="${X}" cy="${Y}" r="13.6" ${wF('w')}/>` + wLn(lines, 'w3', 1.3) + rim +
    `<path ${wF('k2')} stroke="var(--a-k2)" stroke-width="1.4" stroke-linejoin="round" d="${pent(X, Y, 4.8, -90)}"/>` +
    wHi(24.6, 21.6, 2.2, 3.4, 40, 'w', 1);
})();

// teddy: a brown bear with a red bow tie
WEAR['🧸'] = wBall(22.5, 7.5, 5, 'n', 0) + wBall(41.5, 7.5, 5, 'n', 0) +
  `<circle cx="22.4" cy="7.6" r="2.4" ${wF('t')}/><circle cx="41.4" cy="7.6" r="2.4" ${wF('t')}/>` +
  wVol('M32 25C42 25 45 32 45 39C45 47 39 51 32 51C25 51 19 47 19 39C19 32 22 25 32 25Z', 'n2', 'n') +
  `<ellipse cx="31.4" cy="40" rx="6.4" ry="7" ${wF('t')}/>` +
  wVol('M16 30C12.5 31 11.5 37 14 40C16 42.5 19.5 40.5 20.5 37Z', 'n2', 'n', .9) +
  wVol(wFlip('M16 30C12.5 31 11.5 37 14 40C16 42.5 19.5 40.5 20.5 37Z'), 'n2', 'n', .9) +
  `<ellipse cx="24.8" cy="50" rx="6" ry="4.6" ${wF('n2')}/><ellipse cx="24.2" cy="49.4" rx="5.2" ry="3.9" ${wF('n')}/><ellipse cx="24.4" cy="50.3" rx="2.8" ry="2.2" ${wF('t')}/>` +
  `<ellipse cx="39.6" cy="50" rx="6" ry="4.6" ${wF('n2')}/><ellipse cx="39" cy="49.4" rx="5.2" ry="3.9" ${wF('n')}/><ellipse cx="39.2" cy="50.3" rx="2.8" ry="2.2" ${wF('t')}/>` +
  wBall(32, 16.5, 11.6, 'n', 0) +
  `<ellipse cx="32" cy="21" rx="5.6" ry="4.2" ${wF('t1')}/><ellipse cx="32" cy="18.8" rx="2.3" ry="1.7" ${wF('k')}/>` +
  wLn('M30 23.4Q32 24.8 34 23.4', 'k', 1.4) +
  `<circle cx="27.2" cy="14.4" r="1.8" ${wF('k')}/><circle cx="36.8" cy="14.4" r="1.8" ${wF('k')}/>` +
  `<circle cx="26.7" cy="13.8" r=".7" ${wF('w')}/><circle cx="36.3" cy="13.8" r=".7" ${wF('w')}/>` +
  `<path ${wF('r2')} d="M32 28.5L25.5 25L25.5 32ZM32 28.5L38.5 25L38.5 32Z"/><path ${wF('r')} d="M31.5 28.2L26.2 25.5L26.2 30.6ZM32.5 28.2L37.6 25.5L37.6 30.6Z"/>` +
  `<circle cx="32" cy="28.5" r="2.2" ${wF('r2')}/>`;

// kite: a red and yellow diamond kite with a tail of blue bows; the string runs down to the hand
WEAR['🪁'] = (() => {
  const T = [46, -22], R = [62, -5], B = [46, 16], L = [30, -5], C = [46, -5];
  const tri = (a, b, c, f) => `<path ${wF(f)} d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${c[0]} ${c[1]}Z"/>`;
  const bow = (x, y) => `<path ${wF('b2')} d="M${x} ${y}L${x - 4} ${y - 3}L${x - 4} ${y + 3}ZM${x} ${y}L${x + 4} ${y - 3}L${x + 4} ${y + 3}Z"/>` +
    `<path ${wF('b')} d="M${x} ${y}L${x - 3.4} ${y - 2.4}L${x - 3.4} ${y + 1.6}ZM${x} ${y}L${x + 3.4} ${y - 2.4}L${x + 3.4} ${y + 1.6}Z"/>`;
  return wLn('M44.5 -2Q35 14 33 33', 'e3', 1.5) + wLn('M46 16Q53 22 48.5 28.5Q44 35 50 41', 'e3', 1.5) +
    bow(49.5, 25) + bow(47, 36) +
    `<path ${wF('k')} d="M46 -23.5L63.6 -5L46 17.6L28.4 -5Z" opacity=".15"/>` +
    tri(T, C, L, 'y') + tri(T, R, C, 'r') + tri(L, C, B, 'r2') + tri(C, R, B, 'y2') +
    wLn('M46 -21L46 15M31.5 -5L60.5 -5', 'n2', 1.6) + wLn('M38 -11.5L43.5 -17.5', 'y1', 2.2, .9);
})();

// yo-yo: a red yo-yo on its string (the hand holds the string's loop)
WEAR['🪀'] = wLn('M32 6L32 26', 'n2', 1.6) + `<circle cx="32" cy="5" r="3" fill="none" stroke-width="1.6" ${wF('n2').replace('fill=','stroke=')}/>` +
  wBall(32, 38, 13, 'r') + `<circle cx="32" cy="38" r="8.5" ${wF('r3')}/>` + `<circle cx="32" cy="38" r="3.2" ${wF('n2')}/>` +
  wLn('M23.5 32Q27 27.5 32 26.6', 'w', 2.2, .7) + rwSpark(50, 22, 3.6, 'y1');

// trophy: a gold cup with handles on a brown base
WEAR['🏆'] = wLn('M17.5 12Q6.5 11.5 8.5 20Q10.5 27 20 26.5M46.5 12Q57.5 11.5 55.5 20Q53.5 27 44 26.5', 'y2', 3.6) +
  wLn('M17 13.6Q9.2 13.4 10.4 19.4', 'y', 1.8, .9) +
  wVol('M15.5 7L48.5 7Q49 30.5 32 34.5Q15 30.5 15.5 7Z', 'y2', 'y', .93) +
  `<ellipse cx="32" cy="7.5" rx="16.2" ry="3.6" ${wF('y3')}/><ellipse cx="32" cy="8.6" rx="13.4" ry="2.2" ${wF('y2')}/>` +
  wStar(31.6, 19.4, 6.6, 'y') + wLn('M20 12Q20 24 25 29', 'w', 2.2, .6) +
  wVol('M28.5 33L35.5 33L36.5 42L27.5 42Z', 'y2', 'y', .9) +
  wVol('M19.5 42L44.5 42L46.5 51.5L17.5 51.5Z', 'n2', 'n', .95) +
  `<rect x="27" y="44.6" width="10" height="3.8" rx="1.2" ${wF('y1')}/>`;

// ---- boss prizes: emblems (64 grid, centre 32, 32), worn as a gold rosette badge on a headband ----
WEAR_EMB['🌼'] = (() => {
  const petal = 'M32 31C27 26 26 14 32 7C38 14 37 26 32 31Z';
  let sh = '', b = '';
  for (let i = 0; i < 8; i++) {
    sh += `<path ${wF('y2')} d="${wRot(petal, i * 45 + 2, 32.8, 32.8)}"/>`;
    b += `<path ${wF('y')} d="${wRot(wMap(petal, ([x, y]) => [x - .6, y + 1.6]), i * 45, 31.6, 31.6)}"/>`;
  }
  return sh + b + wBall(32, 32, 8.4, 'o', .7);
})();
WEAR_EMB['⭐'] = wStar(32, 33.5, 25);
WEAR_EMB['🎉'] = wVol('M6 58L19.5 25L39 44.5Z', 'y2', 'y', .9) +
  wLn('M11.5 45L21.5 52M15 36.5L29.5 47', 'r', 3.6) +
  `<ellipse cx="29.5" cy="34.5" rx="13" ry="4.4" transform="rotate(45 29.5 34.5)" ${wF('y3')}/>` +
  wLn('M33 28Q36 18 44 17Q52 16 51 8', 'p', 3) + wLn('M38 33Q46 31 50 36Q54 41 60 38', 'b', 3) +
  `<rect x="40" y="22" width="5" height="5" rx="1" transform="rotate(20 42.5 24.5)" ${wF('g')}/>` +
  `<rect x="27" y="10" width="5" height="5" rx="1" transform="rotate(-25 29.5 12.5)" ${wF('v')}/>` +
  `<circle cx="55" cy="22" r="2.8" ${wF('r')}/><circle cx="36" cy="7" r="2.4" ${wF('o')}/><circle cx="48" cy="46" r="2.4" ${wF('v')}/>`;
WEAR_EMB['🪐'] = `<ellipse cx="32" cy="33" rx="28" ry="8" transform="rotate(-18 32 33)" fill="none" stroke="var(--a-o2)" stroke-width="4.4"/>` +
  wBall(32, 32, 17, 'v', .8) + wLn('M18 30Q26 26 40 21', 'v1', 3, .5) +
  `<path fill="none" stroke="var(--a-o)" stroke-width="4.4" stroke-linecap="round" d="M5.2 41.7Q12 47 32 41.5Q52 35.5 58.8 24.3"/>`;
WEAR_EMB['🌈'] = wLn('M8 46C8 32 19 22 32 22C45 22 56 32 56 46', 'r', 4.6) +
  wLn('M12.5 46C12.5 35 21 26.5 32 26.5C43 26.5 51.5 35 51.5 46', 'o', 4.6) +
  wLn('M17 46C17 37.5 23.5 31 32 31C40.5 31 47 37.5 47 46', 'y', 4.6) +
  wLn('M21.5 46C21.5 40 26 35.5 32 35.5C38 35.5 42.5 40 42.5 46', 'g', 4.6) +
  wLn('M26 46C26 42.5 28.5 40 32 40C35.5 40 38 42.5 38 46', 'b', 4.6) +
  [[10, 47], [54, 47]].map(([x, y]) => {
    const cloud = `M${x - 10} ${y + 5}C${x - 11} ${y - 1} ${x - 6} ${y - 4} ${x - 2} ${y - 2}C${x} ${y - 7} ${x + 8} ${y - 6} ${x + 8} ${y - 1}` +
      `C${x + 12} ${y - 1} ${x + 12} ${y + 5} ${x + 8} ${y + 5}Z`;
    return `<path ${wF('w3')} d="${cloud}"/><path ${wF('w')} d="${wMap(cloud, ([u, v]) => [x + 1 + (u - x - 1) * .92 - .6, y + (v - y) * .9 - 1.2])}"/>`;
  }).join('');
WEAR_EMB['🔥'] = wVol('M32 4C39 16 52 23 50 40C49 52 41 59 32 59C23 59 14 52 14 41C14 31 21 27 23 18C28 24 28 30 30 32C29 21 28 13 32 4Z', 'r2', 'r', .93) +
  `<path ${wF('o')} d="M31.5 22C36 30 44 34 43 44C42 51 37 55 31.5 55C25.5 55 20.5 50.5 20.5 44C20.5 37 26 34 27 28C29.5 31 30 34 31 36C31 31 30 27 31.5 22Z"/>` +
  `<path ${wF('y')} d="M31.5 36C34 41 37.5 43 37 48C36.6 52 34.2 54 31.5 54C28.6 54 26 52 26 48.5C26 45 28.6 43.4 29.6 40.4C30.6 42 31 43 31.4 44C31.6 41 31 39 31.5 36Z"/>` +
  wHi(22, 38, 2.4, 5, 20, 'o1', .8);
WEAR_EMB['💎'] = `<path ${wF('c2')} d="M6 25L17 11L47 11L58 25L32 57Z"/>` +
  `<path ${wF('c1')} d="M17 11L25 25L32 11Z"/><path ${wF('c')} d="M32 11L39 25L47 11Z"/>` +
  `<path ${wF('c')} d="M6 25L17 11L25 25Z"/><path ${wF('c2')} d="M47 11L58 25L39 25Z"/>` +
  `<path ${wF('w')} d="M25 25L32 11L39 25Z" opacity=".75"/>` +
  `<path ${wF('c')} d="M6 25L25 25L32 57Z"/><path ${wF('c1')} d="M25 25L39 25L32 57Z"/><path ${wF('c3')} d="M39 25L58 25L32 57Z" opacity=".75"/>` +
  rwSpark(16.5, 18.5, 3.6, 'w');
WEAR_EMB['🍀'] = (() => {
  const leaf = 'M32 31C26 26 18.5 24 18.5 16.5C18.5 10 26.5 8 32 14C37.5 8 45.5 10 45.5 16.5C45.5 24 38 26 32 31Z';
  let h = wLn('M33 33Q37 46 44 56', 'g3', 4);
  for (const a of [0, 90, 180, 270]) h += wVol(wRot(leaf, a), 'g2', 'g', .9);
  return h + wLn('M24 13.5Q22 16 23.5 19.5', 'g1', 2.4, .9) + `<circle cx="32" cy="32" r="3.2" ${wF('g2')}/>`;
})();
WEAR_EMB['🌙'] = wVol('M41 6C25 8 13 20 13 35C13 49 25 59 39 59C47 59 53 55 56 50C47 52 37 49 32 41C25 30 29 14 41 6Z', 'y2', 'y', .93) +
  wLn('M23 20Q18 28 18.5 37', 'y1', 3, .9) + rwSpark(48, 18, 5, 'y1') + rwSpark(53, 34, 3, 'y1');
WEAR_EMB['⚡'] = wVol('M39 3L14 35L30 35L23 61L51 25L35 25L44 3Z', 'y2', 'y', .93) + wLn('M36.5 9L22.5 28.5', 'y1', 2.6, .9);
WEAR_EMB['🍩'] = `<circle cx="32.6" cy="33.6" r="24" ${wF('t2')}/><circle cx="31.6" cy="32.6" r="22.6" ${wF('t')}/>` +
  `<path ${wF('p2')} d="M12 30C12 18 21 11 32 11C44 11 52.5 19 52.5 30C52.5 37 49 38 47 41C45 44 43 46 40 46C37 46 36 48 33 49C29 50 26 46 23 46C19 46 18 42 16 40C13.5 38 12 36 12 30Z"/>` +
  `<path ${wF('p')} d="M12 29C12 17.5 21 10.5 31.5 10.5C43 10.5 51 18 51 28.5C51 35 48 36.5 46 39.5C44 42.5 42 44 39 44C36 44 35 46 32.5 47C29 48 26 44.5 23 44.5C19.5 44.5 18.5 40.5 16.5 38.5C14 36.5 12 34.5 12 29Z"/>` +
  `<circle cx="32" cy="32" r="7.2" ${wF('t3')}/><circle cx="32.6" cy="32.6" r="6" ${wF('w')}/>` +
  [[20, 22, 30, 'y'], [27, 16, -40, 'b'], [41, 17, 20, 'w'], [45, 27, -60, 'y'], [22, 33, 70, 'w'], [38, 41, 10, 'b'], [26, 41, -30, 'y'], [44, 35, 45, 'g']]
    .map(([x, y, a, c]) => `<rect x="${x - 2.6}" y="${y - 1}" width="5.2" height="2" rx="1" transform="rotate(${a} ${x} ${y})" ${wF(c)}/>`).join('') +
  wHi(19, 17, 2.4, 4.4, 45, 'w', .6);
WEAR_EMB['🎵'] = `<path ${wF('v2')} d="M21 15L49 7L49 15L21 23Z"/>` +
  `<rect x="20" y="16" width="4" height="34" rx="1.6" ${wF('v2')}/><rect x="45.4" y="8.6" width="4" height="34" rx="1.6" ${wF('v2')}/>` +
  `<ellipse cx="17.6" cy="50" rx="8" ry="6" transform="rotate(-20 17.6 50)" ${wF('v2')}/><ellipse cx="16.8" cy="49.2" rx="6.8" ry="4.8" transform="rotate(-20 16.8 49.2)" ${wF('v')}/>` +
  `<ellipse cx="43" cy="43" rx="8" ry="6" transform="rotate(-20 43 43)" ${wF('v2')}/><ellipse cx="42.2" cy="42.2" rx="6.8" ry="4.8" transform="rotate(-20 42.2 42.2)" ${wF('v')}/>` +
  `<path ${wF('v')} d="M21 14.2L48.2 6.6L48.2 11.4L21 19Z"/>` + wHi(14.6, 47.6, 2, 1.2, -20, 'v1', .9) + wHi(40, 40.6, 2, 1.2, -20, 'v1', .9);

// the prize hat: a headband in the prize's colour with a gold rosette, the emblem on its white face
(() => {
  const BAND = { '🌼': 'g', '⭐': 'b', '🎉': 'v', '🪐': 'v', '🌈': 'b', '🔥': 'r', '💎': 'c', '🍀': 'g', '🌙': 'b', '⚡': 'v', '🍩': 'p', '🎵': 'r' };
  for (const [id, h] of Object.entries(BAND)) {
    WEAR[id] = wContact(21, 62) +
      wVol('M5 64.5Q5 52 32 52Q59 52 59 64.5L52.5 64.5Q52.5 59 32 59Q11.5 59 11.5 64.5Z', h + '2', h, .96) +
      wLn('M9.5 59Q15 54.6 25 53.8', h + '1', 2, .8) +
      `<path ${wF('y2')} stroke="var(--a-y2)" stroke-width="3" stroke-linejoin="round" d="${rwStarD(32.7, 38.7, 20, 17.2, 14)}"/>` +
      `<path ${wF('y')} stroke="var(--a-y)" stroke-width="2" stroke-linejoin="round" d="${rwStarD(31.7, 37.7, 18.8, 16.2, 14)}"/>` +
      `<circle cx="32" cy="38" r="14" ${wF('y3')}/><circle cx="31.5" cy="37.5" r="13.2" ${wF('w')}/>` +
      `<g transform="translate(31.5 37.5) scale(.46) translate(-32 -32)">${WEAR_EMB[id]}</g>` +
      wLn('M16.5 31Q19 22 27.5 19.2', 'y1', 2.2, .9);
  }
})();

var DATA_VER='v223'; // last line: the whole file ran (checked by dataReady() before the app starts)
