/* ---------- play-test 1 (part hints): hold + or − on a model's stepper and it goes on ----------
   KIND.make's steppers (.mmb[data-d]): held 0.45 s, the button taps itself every 0.12 s until let go or the model stops (it shakes at
   its end): a 6-digit number or a 9 x 10 array took up to 30 taps. The click that ends a hold is not counted again. No words. */
const HOLD = {t: 0, n: 0, b: null,
  stop() { clearTimeout(HOLD.t); clearInterval(HOLD.t); HOLD.t = 0; },
  go(b) {
    const v = b.closest('.mmw') && b.closest('.mmw').querySelector('.mmv');
    if (!b.isConnected || b.disabled || HOLD.n > 80) return HOLD.stop();
    if (v) v.classList.remove('k2shake');
    HOLD.n++;
    b.click();
    if (v && v.classList.contains('k2shake')) HOLD.stop();
  }};
if (typeof document != 'undefined' && document.addEventListener && !HOLD.on) {
  HOLD.on = 1;
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest && e.target.closest('.mmw .mmb[data-d]');
    HOLD.stop();
    HOLD.n = 0;
    HOLD.b = b;
    if (b && !e.button) HOLD.t = setTimeout(() => { HOLD.t = setInterval(() => HOLD.go(b), 120); }, 450);
  }, true);
  for (const k of ['pointerup', 'pointercancel']) document.addEventListener(k, HOLD.stop, true);
  document.addEventListener('pointerout', e => { if (e.target === HOLD.b && !HOLD.b.contains(e.relatedTarget)) HOLD.stop(); }, true);
  document.addEventListener('click', e => {
    if (!e.isTrusted) return;
    if (HOLD.n && HOLD.b && HOLD.b.contains(e.target)) { e.stopImmediatePropagation(); e.preventDefault(); }
    HOLD.n = 0;
  }, true);
}
// play-test 1: a key typed while a hint card has scrolled the question away brings the answer box back into view (a 5th grader typed
// into the hidden answer, thinking the hint's boxes were for it). Not Check (.go): the hint it opens scrolls into view (hintIn)
if (typeof document != 'undefined' && document.addEventListener) document.addEventListener('click', e => {
  const s = e.target.closest && e.target.closest('.qpad .key:not(.go)') && document.querySelector('#slot');
  if (s) s.scrollIntoView({block: 'nearest'});
});
