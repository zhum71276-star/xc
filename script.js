const canvas = document.querySelector('#particles');
const ctx = canvas.getContext('2d');
let particles = [];
function resize() {
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = innerWidth * dpr; canvas.height = innerHeight * dpr;
  canvas.style.width = `${innerWidth}px`; canvas.style.height = `${innerHeight}px`;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  particles = Array.from({ length: Math.min(110, Math.floor(innerWidth / 12)) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 1.25 + .2, v: Math.random() * .18 + .04, a: Math.random() * .45 + .08
  }));
}
function draw() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  for (const p of particles) {
    p.y -= p.v; if (p.y < -5) { p.y = innerHeight + 5; p.x = Math.random() * innerWidth; }
    ctx.beginPath(); ctx.fillStyle = `rgba(102,198,255,${p.a})`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  }
  requestAnimationFrame(draw);
}
resize(); draw(); addEventListener('resize', resize);

const scene = document.querySelector('#emblemScene');
const emblem = document.querySelector('#emblemWrap');
let interactive = false;
setTimeout(() => interactive = true, 2300);
scene.addEventListener('pointermove', (event) => {
  if (!interactive) return;
  const rect = scene.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  emblem.style.animation = 'none';
  emblem.style.transform = `translateY(-8px) rotateX(${10 - y * 28}deg) rotateY(${x * 34}deg)`;
});
scene.addEventListener('pointerleave', () => {
  if (!interactive) return;
  emblem.style.animation = 'hover 5s ease-in-out infinite';
  emblem.style.transform = '';
});
document.querySelector('#replay').addEventListener('click', () => {
  interactive = false; emblem.style.animation = 'none'; emblem.style.transform = '';
  void emblem.offsetWidth;
  emblem.style.animation = 'heroEntrance 2.25s cubic-bezier(.14,.89,.22,1) both, hover 5s ease-in-out 2.3s infinite';
  setTimeout(() => interactive = true, 2300);
});
