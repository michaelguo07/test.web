// Custom cursor + particle trail
(function () {
  const cursor = document.getElementById('custom-cursor');
  const trail = document.getElementById('particle-trail');
  if (!cursor || !trail) return;

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let lastSpawn = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    // Throttle particle spawn
    const now = Date.now();
    if (now - lastSpawn > 24) {
      lastSpawn = now;
      const p = document.createElement('span');
      p.style.left = mouseX + 'px';
      p.style.top = mouseY + 'px';
      trail.appendChild(p);
      setTimeout(() => p.remove(), 800);
    }
  });

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
  });

  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
  });

  function animate() {
    cursorX += (mouseX - cursorX) * 0.2;
    cursorY += (mouseY - cursorY) * 0.2;
    cursor.style.left = cursorX + 'px';
    cursor.style.top = cursorY + 'px';
    requestAnimationFrame(animate);
  }
  animate();
})();
