# Birthday S

A mobile-first Arabic birthday story with an original piano theme, flowers, two games, a birthday cake and a printable star card.

## Run locally
Use the Vercel CLI with `vercel dev`. The root URL is served by `api/gift.js`. The birthday and anniversary checks run on the server in UTC+03:00. Until the reveal, only the countdown is sent to the browser. Responses containing the gift are never cached by the CDN.

Personal copy is provided as runtime environment variables. Do not commit private messages, preview builds or .env files. The public assets include the illustrations, the interface code, and embedded font licenses.
