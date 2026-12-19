'use strict';
// Keep the custom illustration in the hosting project, outside the public theme.
// A plain two-candle version also works when the artwork has not been configured.
const plain = '<div style="display:flex;justify-content:center;gap:2rem;font-size:4rem">' +
  [0, 1].map(i => '<button class="wick" aria-pressed="false" data-candle="' + i +
  '" aria-label="Candle ' + (i + 1) + '">🕯️</button>').join('') +
  '</div><style>.wick.out{opacity:.28;filter:grayscale(1)}</style>';

const picture = process.env.GIFT_DESSERT || '';
module.exports = /^<svg\s/.test(picture) && !/<(?:script|foreignObject|iframe|image|a)\b|\son\w+\s*=|(?:href\s*=\s*['"]|url\()(?!#)/i.test(picture)
  ? picture : plain;
