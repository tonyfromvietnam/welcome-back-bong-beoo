// Hiệu ứng dùng chung: pháo tim và mưa tim giấy
const canvas = document.getElementById("confetti");
const ctx = canvas ? canvas.getContext("2d") : null;
let particles = [];

function resizeCanvas() {
  if (!canvas) return;
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
if (canvas) {
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
}

function addParticle(x, y, emoji) {
  particles.push({
    x: x,
    y: y,
    vx: (Math.random() - 0.5) * 6,
    vy: -Math.random() * 6 - 2,
    life: 90,
    emoji: emoji
  });
}

function burstHearts() {
  if (!ctx) return;
  for (let i = 0; i < 24; i++) {
    addParticle(window.innerWidth / 2, window.innerHeight / 2, "💗");
  }
  animate();
}

function confettiRain() {
  if (!ctx) return;
  for (let i = 0; i < 80; i++) {
    addParticle(Math.random() * window.innerWidth, -20, ["💗", "✨", "🎉"][i % 3]);
  }
  animate();
}

function animate() {
  if (!ctx) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter(p => p.life > 0);
  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.15;
    p.life -= 1;
    ctx.font = "22px serif";
    ctx.fillText(p.emoji, p.x, p.y);
  });
  if (particles.length > 0) requestAnimationFrame(animate);
}

// Tim bay nền trên mọi trang
(function floatingHearts() {
  const wrap = document.createElement("div");
  wrap.className = "float-hearts";
  wrap.setAttribute("aria-hidden", "true");
  const hearts = ["💗", "💖", "✨", "🌸"];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement("span");
    el.textContent = hearts[i % hearts.length];
    el.style.left = (4 + Math.random() * 92) + "%";
    el.style.animationDuration = (9 + Math.random() * 9) + "s";
    el.style.animationDelay = (-Math.random() * 14) + "s";
    el.style.fontSize = (14 + Math.random() * 14) + "px";
    wrap.appendChild(el);
  }
  document.body.appendChild(wrap);
})();

// Vệt tim lấp lánh theo con trỏ (chỉ máy tính)
if (window.matchMedia("(pointer: fine)").matches) {
  let lastTrail = 0;
  document.addEventListener("pointermove", (e) => {
    const now = Date.now();
    if (now - lastTrail < 90) return;
    lastTrail = now;
    const s = document.createElement("span");
    s.className = "trail-heart";
    s.textContent = Math.random() > 0.5 ? "💗" : "✨";
    s.style.left = e.clientX + "px";
    s.style.top = e.clientY + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  });
}
