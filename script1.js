const canvas2 = document.getElementById("myCanvas");
const ctx2 = canvas2.getContext("2d");

canvas2.width = window.innerWidth;
canvas2.height = window.innerHeight;

const hearts = [];

function createHeart(x, y, size, speedX, speedY) {
  return { x, y, size, speedX, speedY };
}

function drawHeart(heart) {
  ctx2.beginPath();
  const topCurveHeight = heart.size * 0.3;
  ctx2.moveTo(heart.x, heart.y + topCurveHeight);

  ctx2.bezierCurveTo(
    heart.x, heart.y,
    heart.x - heart.size / 2, heart.y,
    heart.x - heart.size / 2, heart.y + topCurveHeight
  );

  ctx2.bezierCurveTo(
    heart.x - heart.size / 2, heart.y + (heart.size + topCurveHeight) / 2,
    heart.x, heart.y + (heart.size + topCurveHeight) / 2,
    heart.x, heart.y + heart.size
  );

  ctx2.bezierCurveTo(
    heart.x, heart.y + (heart.size + topCurveHeight) / 2,
    heart.x + heart.size / 2, heart.y + (heart.size + topCurveHeight) / 2,
    heart.x + heart.size / 2, heart.y + topCurveHeight
  );

  ctx2.bezierCurveTo(
    heart.x + heart.size / 2, heart.y,
    heart.x, heart.y,
    heart.x, heart.y + topCurveHeight
  );

  ctx2.closePath();
  ctx2.fillStyle = "red";
  ctx2.strokeStyle = "darkred";
  ctx2.fill();
  ctx2.stroke();
}

function updateHearts() {
  for (let i = 0; i < hearts.length; i++) {
    const heart = hearts[i];
    heart.x += heart.speedX;
    heart.y += heart.speedY;
    heart.size -= 0.2;
    heart.speedY += 0.1; // gravedad

    if (heart.size <= 0 || heart.y > canvas2.height) {
      hearts.splice(i, 1);
      i--;
    }
  }
}

function animate() {
  requestAnimationFrame(animate);
  ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
  updateHearts();
  hearts.forEach(drawHeart);
}

function pushHeart(x, y, numParticles, blastSize) {
  for (let i = 0; i < numParticles; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 4 + 1;
    const speedX = Math.cos(angle) * speed;
    const speedY = Math.sin(angle) * speed;
    const size = Math.random() * blastSize + 10;
    hearts.push(createHeart(x, y, size, speedX, speedY));
  }
}

// Clic para explotar corazones
canvas2.addEventListener("click", e => {
  pushHeart(e.clientX, e.clientY, 30, 30);
});

// Explosión inicial
pushHeart(canvas2.width / 2, canvas2.height / 2, 300, 50);
animate();
