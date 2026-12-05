// Nieve cayendo en un <canvas id="nieve">
(() => {
  const canvas = document.getElementById('nieve');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let copos = [];

  function ajustar() {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    const cantidad = Math.min(220, Math.floor(innerWidth / 6));
    copos = Array.from({ length: cantidad }, () => nuevoCopo(true));
  }

  function nuevoCopo(inicio) {
    return {
      x: Math.random() * canvas.width,
      y: inicio ? Math.random() * canvas.height : -10,
      r: Math.random() * 3 + 1,
      vy: Math.random() * 1 + 0.5,
      fase: Math.random() * Math.PI * 2,
      alpha: Math.random() * 0.5 + 0.5,
    };
  }

  function dibujar() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const c of copos) {
      c.fase += 0.01;
      c.y += c.vy;
      c.x += Math.sin(c.fase) * 0.6;
      if (c.y > canvas.height + 10) Object.assign(c, nuevoCopo(false));
      ctx.beginPath();
      ctx.fillStyle = `rgba(255,255,255,${c.alpha})`;
      ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(dibujar);
  }

  addEventListener('resize', ajustar);
  ajustar();
  dibujar();
})();
