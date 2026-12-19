'use strict';
const pages = require('../lib/pages');
const unlock = Date.parse('2026-12-20T00:00:00+03:00');
const nextBirthday = Date.parse('2027-12-20T00:00:00+03:00');

// UI strings and names are configured separately from the public source.
function localize(template) {
  const labels = JSON.parse(process.env.GIFT_LABELS || '{}');
  const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
  return template.replace(/@@i18n\.(\w+)@@/g, (_, key) =>
    String(labels[key] ?? '').replace(/[&<>"]/g, ch => escapes[ch]));
}

module.exports = function gift(req, res) {
  const now = Date.now();
  const query = new URL(req.url, 'https://localhost').searchParams;
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('Vercel-CDN-Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  function send(body, type = 'text/html') {
    res.setHeader('Content-Type', type + '; charset=utf-8');
    res.end(req.method === 'HEAD' ? undefined : body);
  }
  if (query.has('clock')) return send(JSON.stringify({now, unlock}), 'application/json');
  const future = now >= nextBirthday ? process.env.GIFT_FUTURE : null;
  if (query.has('future')) return send(JSON.stringify({future}), 'application/json');
  if (now < unlock) {
    return send(localize(pages.waiting).replace('@@NOW@@', String(now)).replace('@@UNLOCK@@', String(unlock)));
  }
  const copy = JSON.parse(process.env.GIFT_MESSAGES);
  copy.notes = JSON.parse(process.env.GIFT_NOTES);
  copy.future = future;
  const data = JSON.stringify(copy).replace(/</g, '\\u003c');
  return send(localize(pages.story).replace('@@COPY@@', () => data));
};
