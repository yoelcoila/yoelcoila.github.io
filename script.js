const gameArea = document.getElementById("game-area");
const scoreDisplay = document.getElementById("score");
const progress = document.querySelector(".progress");
const sorpresaBtn = document.getElementById("sorpresa-btn");
let score = 0;

// Crear corazones que caen
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.textContent = "❤️";
  heart.style.left = Math.random() * (gameArea.offsetWidth - 30) + "px";
  heart.style.animationDuration = (Math.random() * 3 + 2) + "s";

  heart.addEventListener("click", () => {
    score++;
    scoreDisplay.textContent = score;
    progress.style.width = (score / 10) * 100 + "%";
    heart.remove();

    if (score >= 10) {
      // Explosión gigante de corazones
      pushHeart(window.innerWidth / 2, window.innerHeight / 2, 500, 60);

      // Mostrar botón sorpresa
      sorpresaBtn.classList.add("show");
    }
  });

  gameArea.appendChild(heart);

  // Eliminar si llega abajo
  setTimeout(() => {
    if (gameArea.contains(heart)) {
      heart.remove();
    }
  }, 5000);
}

// Generar corazones cada segundo
setInterval(createHeart, 1000);

// ------------------ Fondo con partículas ------------------
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3 + 1;
    this.speedX = Math.random() * 1 - 0.5;
    this.speedY = Math.random() * 1 - 0.5;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
    if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
  }

  draw() {
    ctx.fillStyle = "rgba(255, 255, 255, 0.7)";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  for (let i = 0; i < 100; i++) {
    particles.push(new Particle());
  }
}
initParticles();

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  requestAnimationFrame(animateParticles);
}
animateParticles();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
});
