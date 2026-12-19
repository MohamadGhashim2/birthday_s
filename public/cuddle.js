(() => {
  const button = document.querySelector('.cuddle');
  const caption = button.querySelector('.hug-note');
  const words = ['حضن صغير لوقت العيد!', 'كمان حضن؟', 'هي كمان وحدة!', 'الدبدوب مبسوط فيكِ!'];
  let count = 0, reset;
  button.addEventListener('click', () => {
    clearTimeout(reset);
    caption.textContent=words[count++ % words.length];
    button.classList.add('hugging');
    reset=setTimeout(()=>button.classList.remove('hugging'),1900);
    if (matchMedia('(prefers-reduced-motion:reduce)').matches || !button.animate) return;
    button.animate([{transform:'scale(1)'},{transform:'scale(.92) rotate(-4deg)'},{transform:'scale(1.05) rotate(3deg)'},{transform:'scale(1)'}],{duration:530,easing:'ease-in-out'});
    for(let i=0;i<13;i++){
      const d=document.createElementNS('http://www.w3.org/2000/svg','svg');
      d.classList.add('kiss');
      d.style.color=['#9c5636','#ffc763','#f89a86'][i%3];
      d.innerHTML=i%3===1?'<use href="#spark"/>':'<use href="#heart"/>';
      button.append(d);
      const angle=i*2.4, r=button.clientWidth*(.5+Math.random()*.27);
      d.animate([{transform:'translate(-50%,-50%) scale(.15)'},{opacity:1,offset:.58},{transform:'translate('+Math.cos(angle)*r+'px,'+(Math.sin(angle)*r-68)+'px) scale(1.3) rotate('+(angle*12)+'deg)',opacity:0}],{duration:930+Math.random()*400,easing:'ease-out'}).onfinish=()=>d.remove();
    }
  });
})();
