const STICKER_COUNT = 35;
const STICKER_SIZE = 80; // px, matches width/height in CSS

const stickers = [];

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

for(let i=0; i<STICKER_COUNT; i++) {
  const el = document.getElementById('sticker'+i);
  stickers.push({
    el,
    x: rand(0, window.innerWidth - STICKER_SIZE),
    y: rand(0, window.innerHeight - STICKER_SIZE),
    angle: rand(0, 360),
    speedX: rand(-2, 2) || 1, // Never exactly zero
    speedY: rand(-2, 2) || -1,
    rotationSpeed: rand(0.5, 2.5) * (Math.random() > 0.5 ? 1 : -1)
  });
}

// Handle resizing
window.addEventListener('resize', () => {
  for (const sticker of stickers) {
    sticker.x = Math.min(sticker.x, window.innerWidth - STICKER_SIZE);
    sticker.y = Math.min(sticker.y, window.innerHeight - STICKER_SIZE);
  }
});

function animate() {
  const w = window.innerWidth;
  const h = window.innerHeight;
  for (const sticker of stickers) {
    sticker.x += sticker.speedX;
    sticker.y += sticker.speedY;
    sticker.angle += sticker.rotationSpeed;

    // Bounce off edges
    if (sticker.x < 0) { sticker.x = 0; sticker.speedX *= -1; }
    if (sticker.x > w - STICKER_SIZE) { sticker.x = w - STICKER_SIZE; sticker.speedX *= -1; }
    if (sticker.y < 0) { sticker.y = 0; sticker.speedY *= -1; }
    if (sticker.y > h - STICKER_SIZE) { sticker.y = h - STICKER_SIZE; sticker.speedY *= -1; }

    sticker.el.style.transform =
      `translate(${sticker.x}px,${sticker.y}px) rotate(${sticker.angle}deg)`;
  }
  requestAnimationFrame(animate);
}
animate();