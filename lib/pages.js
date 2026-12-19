'use strict';
const cake = require('./cake');
exports.waiting = `<!doctype html>
<html lang="ar" dir="rtl" data-scene="lock">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#fffaee">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="description" content="@@i18n.text1@@">
<title>@@i18n.text2@@</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 50'%3E%3Cpath d='M25 45C-21 14 13 -6 25 13C37 -6 71 14 25 45' fill='%23f86989'/%3E%3C/svg%3E">
<link rel="preload" href="/art/hero.webp" as="image">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<svg aria-hidden="true" class="symbols" xmlns="http://www.w3.org/2000/svg"><defs>
<symbol id="spark" viewBox="0 0 36 36"><path stroke="#5b3123" stroke-width="2.6" stroke-linejoin="round" d="M15 5Q18-1 21 5L24 11 31 12Q37 13 32 18L27 23 28 30Q29 36 23 33L18 30 12 33Q6 36 7 29L8 23 3 18Q-1 13 5 12L12 11Z" fill="currentColor"/><path d="M15 11L17 7" stroke="#fff8dc" stroke-width="2.2" stroke-linecap="round"/></symbol>
<symbol id="heart" viewBox="0 0 32 32"><path stroke="#623124" stroke-width="2" d="M16 29C12 26 1 18 1 10C1 1 12 0 16 8C20 0 31 1 31 10C31 18 20 26 16 29Z" fill="currentColor"/><path d="M5 10Q6 5 10 6" stroke="#fff0c7" stroke-width="2" stroke-linecap="round" fill="none" opacity=".75"/></symbol>
<symbol id="mail" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><rect x="2" y="4.5" width="20" height="15.5" rx="2.5"/><path d="M3 6.5L12 13L21 6.5 M3 18L9.5 12 M21 18L14.5 12"/></g><use href="#heart" x="8" y="9" width="8" height="8"/></symbol>
<symbol id="save" viewBox="0 0 24 24"><path d="M12 3v13m-5-5 5 5 5-5M4 16v4h16v-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="note" viewBox="0 0 24 24"><path d="M9 16V6l11-3v11M9 10l11-3" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"/><g fill="currentColor"><ellipse cx="6" cy="17" rx="3.8" ry="2.9" transform="rotate(-20 6 17)"/><ellipse cx="17" cy="15" rx="3.8" ry="2.9" transform="rotate(-20 17 15)"/></g></symbol>
<symbol id="loop" viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" fill="none"/></symbol>
</defs></svg>
<div class="party" aria-hidden="true">
 <svg class="garland" viewBox="0 0 440 174" fill="none" stroke="#5c3429" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-12 44Q207 140 427 -40"/>
 <path fill="#ff94ae" d="M-6 47L51 66 10 117Z"/>
 <path fill="#ffdd70" d="M58 68L119 76 81 133Z"/>
 <path fill="#9fe0cb" d="M126 76L187 74 158 137Z"/>
 <path fill="#ffa8bc" d="M195 73L253 61 238 129Z"/>
 <path fill="#ffe889" d="M260 60L320 36 316 105Z"/>
 <path fill="#c5b4f6" d="M327 33L381 3 385 67Z"/>
 <path fill="#ff8aa4" d="M388 0L435 -38 451 18Z"/>
 <g stroke="#fff9e9" stroke-width="7" stroke-dasharray=".5 15">
 <path d="M7 66L30 74M11 84l9 3M210 85l30 -7M223 99l12 -3"/>
 </g>
 <path stroke="#fff8ea" stroke-width="6" d="M70 91l31-4M145 99l22-11M150 112l17-8M349 34l20-14M297 74L309 55"/>
 </svg>
 <svg class="swirl" viewBox="0 0 135 106" fill="none" stroke-linecap="round" stroke-width="7"><path stroke="#f77b98" d="M11 9q44-7 37 31C40 79 6 62 29 45c25-18 54 4 61 24q8 21 27 20"/><path stroke="#feb941" d="M74 9l4 11m27 6-9 7"/></svg>
 <svg class="ribbon" viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-width="7"><path stroke="#80c7ac" d="M18 6q22 9 17 34c-3 15-22 13-16-1q7-17 29 3c14 12 8 29 1 33s-15-3-8-10c7-6 27 0 47 20"/></svg>
 <i class="sticker s1"><svg><use href="#spark"/></svg></i>
 <i class="sticker s2"><svg><use href="#heart"/></svg></i>
 <i class="sticker s3"><svg><use href="#spark"/></svg></i>
 <i class="sticker s4"><svg><use href="#heart"/></svg></i>
</div>

<div id="motes" aria-hidden="true"></div>
<div id="effects" aria-hidden="true"></div>
<div id="countdown" data-now="@@NOW@@" data-unlock="@@UNLOCK@@">
 <button class="cuddle" type="button" aria-label="حضن من الدبدوب"><img id="coverImg" draggable="false" src="/art/hero.webp" alt=""><span class="hug-note" role="status"></span></button>
 <div class="gateBox">
  <div class="eyebrow">@@i18n.text3@@</div>
  <h1 class="name">@@i18n.recipient@@</h1>
  <h2>@@i18n.text5@@</h2>
  <p>@@i18n.text6@@</p>
  <div role="timer" id="clock" dir="ltr"><span><b id="days">–</b>@@i18n.text7@@</span><span><b id="hours">–</b>@@i18n.text8@@</span><span><b id="minutes">–</b>@@i18n.text9@@</span><span><b id="seconds">–</b>@@i18n.text10@@</span></div>
  <p class="hint">@@i18n.text11@@</p>
  <noscript>@@i18n.text12@@</noscript>
 </div>
</div>
<script src="/countdown.js"></script>
<script src="/cuddle.js"></script>
</body></html>`;
exports.story = `<!doctype html>
<html lang="ar" dir="rtl" data-scene="intro">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#fffaee">
<meta name="robots" content="noindex,nofollow,noarchive">
<meta name="description" content="@@i18n.text1@@">
<title>@@i18n.text2@@</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 50'%3E%3Cpath d='M25 45C-21 14 13 -6 25 13C37 -6 71 14 25 45' fill='%23f86989'/%3E%3C/svg%3E">
<link rel="preload" href="/art/hero.webp" as="image">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<svg aria-hidden="true" class="symbols" xmlns="http://www.w3.org/2000/svg"><defs>
<symbol id="spark" viewBox="0 0 36 36"><path stroke="#5b3123" stroke-width="2.6" stroke-linejoin="round" d="M15 5Q18-1 21 5L24 11 31 12Q37 13 32 18L27 23 28 30Q29 36 23 33L18 30 12 33Q6 36 7 29L8 23 3 18Q-1 13 5 12L12 11Z" fill="currentColor"/><path d="M15 11L17 7" stroke="#fff8dc" stroke-width="2.2" stroke-linecap="round"/></symbol>
<symbol id="heart" viewBox="0 0 32 32"><path stroke="#623124" stroke-width="2" d="M16 29C12 26 1 18 1 10C1 1 12 0 16 8C20 0 31 1 31 10C31 18 20 26 16 29Z" fill="currentColor"/><path d="M5 10Q6 5 10 6" stroke="#fff0c7" stroke-width="2" stroke-linecap="round" fill="none" opacity=".75"/></symbol>
<symbol id="mail" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round"><rect x="2" y="4.5" width="20" height="15.5" rx="2.5"/><path d="M3 6.5L12 13L21 6.5 M3 18L9.5 12 M21 18L14.5 12"/></g><use href="#heart" x="8" y="9" width="8" height="8"/></symbol>
<symbol id="save" viewBox="0 0 24 24"><path d="M12 3v13m-5-5 5 5 5-5M4 16v4h16v-4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="note" viewBox="0 0 24 24"><path d="M9 16V6l11-3v11M9 10l11-3" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" fill="none"/><g fill="currentColor"><ellipse cx="6" cy="17" rx="3.8" ry="2.9" transform="rotate(-20 6 17)"/><ellipse cx="17" cy="15" rx="3.8" ry="2.9" transform="rotate(-20 17 15)"/></g></symbol>
<symbol id="loop" viewBox="0 0 24 24"><path d="M3 11a9 9 0 1 1 2 7M3 5v6h6" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6" fill="none"/></symbol>
</defs></svg>
<div class="party" aria-hidden="true">
 <svg class="garland" viewBox="0 0 440 174" fill="none" stroke="#5c3429" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">
 <path d="M-12 44Q207 140 427 -40"/>
 <path fill="#ff94ae" d="M-6 47L51 66 10 117Z"/>
 <path fill="#ffdd70" d="M58 68L119 76 81 133Z"/>
 <path fill="#9fe0cb" d="M126 76L187 74 158 137Z"/>
 <path fill="#ffa8bc" d="M195 73L253 61 238 129Z"/>
 <path fill="#ffe889" d="M260 60L320 36 316 105Z"/>
 <path fill="#c5b4f6" d="M327 33L381 3 385 67Z"/>
 <path fill="#ff8aa4" d="M388 0L435 -38 451 18Z"/>
 <g stroke="#fff9e9" stroke-width="7" stroke-dasharray=".5 15">
 <path d="M7 66L30 74M11 84l9 3M210 85l30 -7M223 99l12 -3"/>
 </g>
 <path stroke="#fff8ea" stroke-width="6" d="M70 91l31-4M145 99l22-11M150 112l17-8M349 34l20-14M297 74L309 55"/>
 </svg>
 <svg class="swirl" viewBox="0 0 135 106" fill="none" stroke-linecap="round" stroke-width="7"><path stroke="#f77b98" d="M11 9q44-7 37 31C40 79 6 62 29 45c25-18 54 4 61 24q8 21 27 20"/><path stroke="#feb941" d="M74 9l4 11m27 6-9 7"/></svg>
 <svg class="ribbon" viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-width="7"><path stroke="#80c7ac" d="M18 6q22 9 17 34c-3 15-22 13-16-1q7-17 29 3c14 12 8 29 1 33s-15-3-8-10c7-6 27 0 47 20"/></svg>
 <i class="sticker s1"><svg><use href="#spark"/></svg></i>
 <i class="sticker s2"><svg><use href="#heart"/></svg></i>
 <i class="sticker s3"><svg><use href="#spark"/></svg></i>
 <i class="sticker s4"><svg><use href="#heart"/></svg></i>
</div>

<div id="motes" aria-hidden="true"></div>
<div id="effects" aria-hidden="true"></div>
<header id="topbar">
 <button id="music" aria-label="@@i18n.text13@@" aria-pressed="false"><svg class="icon"><use href="#note"/></svg><span>@@i18n.text14@@</span><i class="equalizer" aria-hidden="true"><i></i><i></i><i></i><i></i></i></button>
 <button class="subtle" id="prev" hidden>@@i18n.text15@@</button>
</header>
<main id="journey">
 <section class="scene" id="intro" aria-labelledby="name">
   <button class="cuddle" type="button" aria-label="حضن من الدبدوب"><img id="coverImg" draggable="false" src="/art/hero.webp" alt=""><span class="hug-note" role="status"></span></button>
   <div class="coverText">
    <div class="eyebrow">@@i18n.text16@@</div>
    <h1 class="name" id="name">@@i18n.recipient@@</h1>
    <h2>@@i18n.greeting@@</h2>
    <p>@@i18n.text18@@ @@i18n.text19@@</p>
    <button id="begin" class="cta" data-go="bears"><svg class="icon"><use href="#mail"/></svg>@@i18n.text20@@</button>
    <div class="byline">@@i18n.text21@@ <svg><use href="#heart"/></svg></div>
   </div>
 </section>
 <section class="scene" id="bears" hidden aria-labelledby="bearTitle">
   <div class="eyebrow">@@i18n.text22@@</div>
   <h2 id="bearTitle">@@i18n.text23@@</h2>
   <p class="hint">@@i18n.text24@@</p>
   <div id="friends" dir="ltr">
    <img src="/art/bears.webp" alt="@@i18n.text25@@" draggable="false">
    <button class="friend" aria-pressed="false" aria-label="@@i18n.text26@@"><span class="hotspot"></span></button>
    <button class="friend" aria-pressed="false" aria-label="@@i18n.text27@@"><span class="hotspot"></span></button>
    <button class="friend" aria-pressed="false" aria-label="@@i18n.text28@@"><span class="hotspot"></span></button>
   </div>
   <div id="bearTalk" class="words" aria-live="polite">@@i18n.text29@@</div>
   <div id="sugar" class="choices" hidden><button>@@i18n.text30@@</button><button>@@i18n.text31@@</button><button>@@i18n.text32@@</button></div>
   <button class="cta" data-go="garden">@@i18n.text33@@</button>
 </section>
 <section class="scene" id="garden" hidden aria-labelledby="gardenTitle">
   <div class="eyebrow">@@i18n.text34@@</div>
   <h2 id="gardenTitle">@@i18n.text35@@</h2>
   <p class="hint">@@i18n.text36@@</p>
   <div class="arrange">
    <canvas width="1020" height="840" id="bouquet" role="img" aria-label="@@i18n.text37@@"></canvas>
    <img hidden id="stems" src="/art/roses.webp" alt="">
    <div class="palette">
     <div class="palette-row">
       <button data-rose="0" aria-label="@@i18n.text38@@"><span></span>@@i18n.text39@@</button>
       <button data-rose="1" aria-label="@@i18n.text40@@"><span></span>@@i18n.text41@@</button>
       <button data-rose="2" aria-label="@@i18n.text42@@"><span></span>@@i18n.text43@@</button>
     </div>
     <div class="words" id="petalText" aria-live="polite">@@i18n.text44@@</div>
     <div class="undoRow"><span id="nflowers"></span><button class="subtle" id="undo">@@i18n.text45@@</button></div>
    </div>
   </div>
   <button class="cta" data-go="hearts" id="keep">@@i18n.text46@@</button>
 </section>
 <section class="scene" id="hearts" hidden aria-labelledby="heartsTitle">
   <div class="eyebrow">@@i18n.text47@@</div>
   <h2 id="heartsTitle">@@i18n.text48@@</h2>
   <p class="hint" id="rules">@@i18n.text49@@</p>
   <div class="playarea">
    <div class="hud"><span id="tally">@@i18n.text50@@</span><div class="meter"><i></i></div><span id="secondsLeft">@@i18n.text51@@</span></div>
    <div id="field">
     <div id="prompt">
      <div class="ruby" aria-hidden="true"><svg viewBox="0 0 32 32"><use href="#heart"/><g stroke="#60291f" fill="none" stroke-width="1.1" stroke-linecap="round"><path d="M9 14q1-3 3 0M20 14q1-3 3 0M14 15q2 3 4 0"/></g><g fill="#ffe7cc"><ellipse cx="8" cy="16" rx="1.6" ry=".9"/><ellipse cx="24" cy="16" rx="1.6" ry=".9"/></g></svg></div>
      <p id="won" aria-live="polite" hidden></p>
      <button class="cta" id="startGame">@@i18n.text52@@</button>
     </div>
    </div>
   </div>
   <button class="subtle" data-go="cake" id="leaveGame">@@i18n.text53@@</button>
 </section>
 <section class="scene" id="cake" hidden aria-labelledby="cakeTitle">
   <div class="eyebrow">@@i18n.text54@@</div>
   <h2 id="cakeTitle">@@i18n.text55@@</h2>
   <p id="cakeHint" class="hint" aria-live="polite">@@i18n.text56@@</p>
   <div class="dessert">${cake}</div>
   <button class="cta" id="blow">@@i18n.text57@@</button>
   <button class="subtle" id="repeatCake" hidden>@@i18n.text58@@</button>
 </section>
<section class="scene" id="initial" hidden aria-labelledby="initialTitle">
 <div class="eyebrow">@@i18n.text59@@</div>
 <h2 id="initialTitle" data-result="@@i18n.pair@@">@@i18n.text60@@</h2>
 <p class="hint" id="drawHelp">@@i18n.text61@@</p>
 <div id="drawing" dir="ltr" role="group" aria-label="@@i18n.text62@@">
  <svg id="traceSvg" viewBox="0 0 420 326" aria-hidden="true">
   <defs><filter id="neon" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
    <path id="sLetter" d="M 373 103 C 334 61 272 98 300 132 C 315 151 374 151 378 194 C 382 242 313 264 278 214"/>
   </defs>
   <g id="mPath">
    <path d="M53 276V49L210 194L367 49V276" id="dashes"/>
    <polyline id="traceGlow" filter="url(#neon)"/>
    <polyline id="trace"/>
    <line id="pencil" opacity="0"/>
   </g>
   <g class="afterM"><use href="#sLetter" class="softline" filter="url(#neon)"/><use href="#sLetter" class="sharpline"/>
    <use href="#heart" x="184" y="139" width="52" height="52" class="sweet"/>
    <use href="#spark" width="23" height="23" x="362" y="91"/><use href="#spark" width="24" height="24" x="322" y="226"/><use href="#spark" width="16" height="16" x="288" y="105"/><use href="#spark" width="16" height="16" x="361" y="166"/><use href="#spark" width="22" height="22" x="267" y="203"/>
   </g>
  </svg>
  <div id="guide"></div>
 </div>
 <div class="traceBar" id="traceBar">
  <span id="stepLabel" role="status">@@i18n.text63@@</span>
  <button class="subtle" id="erase"><svg class="icon"><use href="#loop"/></svg>@@i18n.text64@@</button>
 </div>
 <p id="together" class="words" hidden>@@i18n.text65@@</p>
 <button class="subtle" id="skipM">@@i18n.text66@@</button>
 <button class="cta" id="openLetter" data-go="letter" hidden><svg class="icon"><use href="#mail"/></svg>@@i18n.text67@@</button>
 <button class="subtle" id="redoM" hidden>@@i18n.text68@@</button>
</section>
 <section class="scene" id="letter" hidden aria-labelledby="letterTitle">
  <div class="eyebrow">@@i18n.text69@@</div>
  <h2 id="letterTitle">@@i18n.text70@@</h2>
  <div id="sealed">
   <button id="envelope" aria-label="@@i18n.text71@@" aria-expanded="false" aria-controls="paper">
    <span class="flap"></span>
    <span class="wax"><svg><use href="#heart"/></svg></span>
   </button>
   <p class="hint">@@i18n.text72@@</p>
  </div>
  <article id="paper" hidden tabindex="-1"><h3>@@i18n.text73@@</h3>
    <div id="letterCopy"></div>
    <div class="signed">@@i18n.signature@@</div>
  </article>
  <button class="cta" data-go="stars" id="showStars" hidden><svg class="icon"><use href="#spark"/></svg>@@i18n.text75@@</button>
 </section>
 <section class="scene" id="stars" hidden aria-labelledby="starsTitle">
  <div class="eyebrow">@@i18n.text76@@</div>
  <h2 id="starsTitle">@@i18n.starTitle@@</h2>
  <p class="hint">@@i18n.text78@@</p>
  <div id="constellation" dir="ltr">
   <svg viewBox="0 0 376 307" id="thread" aria-hidden="true"><path/></svg>
   <div class="goldnumber">24</div>
  </div>
  <div class="words" id="starWord" aria-live="polite"></div>
  <div class="finalActions">
   <button class="cta" id="keepsake"><svg class="icon"><use href="#save"/></svg>@@i18n.text79@@</button>
   <button class="subtle" id="surprise">@@i18n.text80@@</button>
  </div>
  <div class="endlinks">
   <button id="future" class="subtle"><svg class="icon"><use href="#mail"/></svg>@@i18n.text81@@</button>
   <button class="subtle" id="restart"><svg class="icon"><use href="#loop"/></svg>@@i18n.text82@@</button>
  </div>
 </section>
 <nav id="chapters" hidden aria-label="@@i18n.text83@@"></nav>
</main>
<dialog id="later" aria-labelledby="futureHeading">
 <button class="close" data-close aria-label="@@i18n.text84@@">×</button>
 <h2 id="futureHeading">@@i18n.text85@@</h2>
 <p id="futureText"></p>
 <p class="futureDate">@@i18n.text86@@</p>
</dialog>
<dialog id="cardDialog" aria-label="@@i18n.text87@@">
 <button class="close" data-close aria-label="@@i18n.text84@@">×</button>
 <img id="cardPreview" alt="@@i18n.text88@@">
 <a class="cta" id="downloadCard" download="Birthday.png"><svg class="icon"><use href="#save"/></svg>@@i18n.text89@@</a>
 <p class="hint">@@i18n.text90@@</p>
</dialog>
<div id="toast" role="status"></div>
<script type="application/json" id="giftCopy">@@COPY@@</script>
<script src="/music.js"></script>
<script src="/story.js"></script>
<script src="/cuddle.js"></script>
</body></html>`;
