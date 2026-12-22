function playStation(canvas, onBoarded) {
  const ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  const platform = new Image();
  platform.src = 'index.platform.png';
  const passenger = new Image();
  passenger.src = 'index.passenger-chibi.png';
  const cell = 96;
  const started = performance.now();

  function rect(x, y, width, height, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, width, height);
  }

  function draw(now) {
    const sec = (now - started) / 1000;
    const walk = Math.min(1, sec / 2.6);
    const step = Math.min(1, Math.max(0, (sec - 2.6) / 0.55));
    const door = Math.min(1, Math.max(0, (sec - 3.2) / 0.55));
    if (platform.naturalWidth) ctx.drawImage(platform, 0, 0, 192, 192);

    if (passenger.naturalWidth) {
      const x = Math.round(23 + walk * 113);
      const feet = Math.round(149 - step * 16);
      const stride = step > 0 ? sec - 2.6 : sec;
      const frame = step === 1 ? 0 : Math.floor(stride * 5) % 2;
      const row = step > 0 ? 4 : 2;
      ctx.save();
      if (step === 1) {
        ctx.beginPath();
        ctx.rect(125, 89, 23, 45);
        ctx.clip();
      }
      ctx.drawImage(passenger, frame * cell, row * cell, cell, cell, x - 23, feet - 42, 46, 46);
      ctx.restore();
    }

    const panel = Math.round(door * 12);
    for (const x of [125, 148 - panel]) {
      rect(x, 89, panel, 44, '#ad4942');
      if (panel > 4) rect(x + 2, 93, panel - 4, 15, '#ecc693');
      if (panel >= 10) rect(x, 112, panel, 2, '#f3bf75');
    }
    if (door < 1) requestAnimationFrame(draw);
    else onBoarded();
  }
  requestAnimationFrame(draw);
}
