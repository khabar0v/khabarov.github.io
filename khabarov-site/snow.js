const canvas = document.getElementById("snowCanvas");
const ctx = canvas.getContext("2d");
const snowToggle = document.getElementById("snowToggle");

let snowEnabled = true;
let width = (canvas.width = window.innerWidth);
let height = (canvas.height = window.innerHeight);

window.addEventListener("resize", () => {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
});

const flakeCount = Math.min(110, Math.floor(width / 12));
const flakes = Array.from({ length: flakeCount }, () => ({
  x: Math.random() * width,
  y: Math.random() * height,
  r: Math.random() * 2.8 + 1.2,
  speedY: Math.random() * 1.1 + 0.4,
  speedX: Math.random() * 0.6 - 0.3,
  opacity: Math.random() * 0.55 + 0.25
}));

function drawSnow() {
  ctx.clearRect(0, 0, width, height);

  if (snowEnabled) {
    for (const f of flakes) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(224, 242, 254, " + f.opacity + ")";
      ctx.fill();

      f.y += f.speedY;
      f.x += f.speedX + Math.sin(f.y * 0.01) * 0.25;

      if (f.y > height + 5) {
        f.y = -5;
        f.x = Math.random() * width;
      }
      if (f.x > width + 5) f.x = -5;
      if (f.x < -5) f.x = width + 5;
    }
  }

  requestAnimationFrame(drawSnow);
}

snowToggle.addEventListener("click", () => {
  snowEnabled = !snowEnabled;
  snowToggle.textContent = snowEnabled ? "❄ Снег: ВКЛ" : "❄ Снег: ВЫКЛ";
});

drawSnow();