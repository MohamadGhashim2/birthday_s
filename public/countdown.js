(() => {
  'use strict';
  const gate = document.getElementById('countdown');
  const motes = document.getElementById('motes');
  const fields = ['days', 'hours', 'minutes', 'seconds'].map(id => document.getElementById(id));
  const hint = gate.querySelector('.hint');
  const initialHint = hint.textContent;
  const digits = new Intl.NumberFormat('ar-EG-u-nu-arab', { minimumIntegerDigits: 2, useGrouping: false });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const now = () => performance.now();
  let deadline = now() + (Number(gate.dataset.unlock) - Number(gate.dataset.now));
  let checkAt = 0, fetching = false, opening = false, failed = false, timer;
  if (!Number.isFinite(deadline)) deadline = now();

  for (let i = 0; motes && i < 64; i++) {
    const mote = document.createElement('i');
    const isStar = i % 6 === 0;
    if (isStar) mote.className = 'star';
    const size = isStar ? 7 + Math.random() * 8 : 1 + Math.random() * 3;
    mote.style.cssText = '--x:' + Math.random() * 100 + '%;--y:' + Math.random() * 100 +
      '%;--w:' + size + 'px;--t:' + (2 + Math.random() * 4) + 's;--d:-' + Math.random() * 6 + 's';
    motes.append(mote);
  }

  function tick() {
    clearTimeout(timer);
    if (document.hidden || opening) return;
    const time = now();
    const left = Math.max(0, deadline - time);
    const seconds = Math.ceil(left / 1000);
    [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60]
      .forEach((n, i) => {
        const label = digits.format(n);
        const field = fields[i];
        if (field.textContent === label) return;
        field.textContent = label;
        if (!reduced.matches && field.animate) {
          field.animate([{ opacity: .7, transform: 'translateY(-2px)' }, { opacity: 1, transform: 'none' }], { duration: 200 });
        }
      });
    const note = left > 0 ? initialHint : failed ?
      'تأكّدي من اتصال الإنترنت، رح نجرّب نفتح الهدية تلقائياً.' : 'لحظة وبتنفتح هديّتك…';
    if (note !== hint.textContent) hint.textContent = note;
    if (!fetching && time >= checkAt) sync();
    const nextDigit = left > 0 ? left - (seconds - 1) * 1000 : 1000;
    timer = setTimeout(tick, Math.max(25, Math.min(nextDigit + 4, fetching ? 1000 : checkAt - time)));
  }

  // A local zero can trigger a check, but only a server confirmation can open the gift.
  async function sync() {
    fetching = true;
    const start = now();
    const request = new AbortController();
    const timeout = setTimeout(() => request.abort(), 8000);
    try {
      const response = await fetch('/api/gift?clock=1', { cache: 'no-store', signal: request.signal });
      if (!response.ok) throw Error('Clock unavailable');
      const data = await response.json();
      if (!Number.isFinite(data.now) || !Number.isFinite(data.unlock)) throw Error('Invalid clock');
      if (data.now >= data.unlock) {
        opening = true;
        location.reload();
        return;
      }
      const received = now();
      const transit = Math.min(1000, (received - start) / 2);
      deadline = received + data.unlock - data.now - transit;
      checkAt = Math.max(received + 500, Math.min(deadline, received + 120000));
      failed = false;
    } catch {
      failed = true;
      checkAt = now() + (deadline - now() > 30000 ? 30000 : 4000);
    } finally {
      clearTimeout(timeout);
      fetching = false;
      tick();
    }
  }

  function wake() {
    if (!document.hidden) checkAt = 0;
    tick();
  }
  document.addEventListener('visibilitychange', wake);
  window.addEventListener('pageshow', event => { if (event.persisted) wake(); });
  window.addEventListener('online', wake);
  tick();
})();
