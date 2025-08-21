const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const container = document.getElementById("container");
const celebration = document.getElementById("celebration");
const emojiContainer = document.getElementById("emoji-container");

// No button bergerak & mengecil
let noBtnSize = 1;
noBtn.addEventListener("click", () => {
  const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
  const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;

  noBtnSize *= 0.9; // mengecil setiap klik
  noBtn.style.transform = `scale(${noBtnSize})`;
});

// Yes button event
yesBtn.addEventListener("click", () => {
  container.classList.add("hidden");
  celebration.classList.remove("hidden");

  // Emoji jatuh cinta
  setInterval(() => {
    const emoji = document.createElement("div");
    emoji.classList.add("emoji");
    emoji.innerText = Math.random() > 0.5 ? "🌸" : "❤️";
    emoji.style.left = Math.random() * window.innerWidth + "px";
    emoji.style.top = window.innerHeight + "px";
    emojiContainer.appendChild(emoji);

    setTimeout(() => emoji.remove(), 3000);
  }, 300);
});

// Bintang jatuh di background
const canvas = document.getElementById("star-canvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

class Star {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 2;
    this.speed = Math.random() * 1 + 0.5;
  }

  draw() {
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }

  update() {
    this.y += this.speed;
    if (this.y > canvas.height) {
      this.x = Math.random() * canvas.width;
      this.y = 0;
    }
    this.draw();
  }
}

function initStars() {
  stars = [];
  for (let i = 0; i < 100; i++) {
    stars.push(new Star());
  }
}

function animateStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  stars.forEach((star) => star.update());
  requestAnimationFrame(animateStars);
}

initStars();
animateStars();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initStars();
});
