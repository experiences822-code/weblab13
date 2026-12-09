(() => {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const enter = document.getElementById('enterStudio');
  const skip = document.getElementById('skipIntro');
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let width = 0, height = 0, particles = [], raf = 0;

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.6);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.floor(width * dpr); canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px'; canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(115, Math.floor(width * height / 10500));
    particles = Array.from({length: count}, () => ({x:Math.random()*width,y:Math.random()*height,r:Math.random()*1.15+.2,a:Math.random()*.48+.12,s:Math.random()*.16+.025,p:Math.random()*Math.PI*2}));
  }
  function draw() {
    ctx.clearRect(0,0,width,height);
    for (const p of particles) {
      p.p += .006; p.y -= p.s; if (p.y < -3) {p.y = height + 3; p.x = Math.random()*width;}
      const alpha = p.a * (.7 + Math.sin(p.p)*.3);
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = `rgba(218,183,122,${alpha})`; ctx.shadowBlur = 8; ctx.shadowColor = 'rgba(205,163,96,.45)'; ctx.fill();
    }
    ctx.shadowBlur = 0;
    raf = requestAnimationFrame(draw);
  }
  resize(); window.addEventListener('resize', resize, {passive:true});
  if (!reduced) draw();
  const go = (event) => {
    if (event) event.preventDefault();
    document.body.classList.add('leaving');
    const target = 'inicio.html';
    if (reduced) { location.href = target; return; }
    document.querySelector('.awakening').animate([
      {opacity:1, transform:'scale(1)', filter:'blur(0)'},
      {opacity:0, transform:'scale(1.12)', filter:'blur(12px)'}
    ], {duration:850,easing:'cubic-bezier(.65,0,.25,1)',fill:'forwards'}).onfinish = () => location.href = target;
    setTimeout(() => { if (!document.hidden) location.href = target; }, 1100);
  };
  enter.addEventListener('click', go);
  skip.addEventListener('click', go);
  window.addEventListener('pagehide', () => { cancelAnimationFrame(raf); });
})();
