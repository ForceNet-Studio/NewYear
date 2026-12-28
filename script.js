(() => {
  const canvas = document.getElementById('snow');
  const ctx = canvas.getContext('2d');
  const video = document.getElementById('greeting-video');
  const hint = document.getElementById('video-hint');
  let width = 0, height = 0, flakes = [];

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth; height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(150, Math.round(width * height / 6500));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width, y: Math.random() * height,
      r: Math.random() * 2.3 + .6, speed: Math.random() * 1.1 + .35,
      drift: (Math.random() - .5) * .55, alpha: Math.random() * .55 + .25
    }));
  }
  function draw() {
    ctx.clearRect(0, 0, width, height);
    for (const f of flakes) {
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${f.alpha})`;
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
      f.y += f.speed; f.x += f.drift + Math.sin(f.y / 55) * .22;
      if (f.y > height + 5) { f.y = -5; f.x = Math.random() * width; }
      if (f.x < -5) f.x = width + 5;
      if (f.x > width + 5) f.x = -5;
    }
    requestAnimationFrame(draw);
  }
  video.addEventListener('loadeddata', () => hint.classList.add('hidden'));
  video.addEventListener('error', () => hint.classList.remove('hidden'));
  resize(); draw();
  window.addEventListener('resize', resize);
})();
