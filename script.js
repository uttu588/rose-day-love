const loveBtn = document.getElementById("loveBtn");
const message = document.getElementById("message");
const animation = document.getElementById("animation");
const music = document.getElementById("bgMusic");

loveBtn.addEventListener("click", () => {
  message.classList.remove("hidden");

  // Play music
  music.play();

  // Heart burst
  for (let i = 0; i < 25; i++) {
    createHeart();
  }

  // Continuous animations
  setInterval(createHeart, 300);
  setInterval(createRose, 400);

  // Disable multiple clicks
  loveBtn.disabled = true;
});

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerText = Math.random() > 0.5 ? "❤️" : "💖";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 30 + 25 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  animation.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}

function createRose() {
  const rose = document.createElement("div");
  rose.classList.add("rose");
  rose.innerText = "🌹";

  rose.style.left = Math.random() * 100 + "vw";
  rose.style.fontSize = Math.random() * 25 + 25 + "px";
  rose.style.animationDuration = Math.random() * 4 + 5 + "s";

  animation.appendChild(rose);

  setTimeout(() => rose.remove(), 8000);
}
