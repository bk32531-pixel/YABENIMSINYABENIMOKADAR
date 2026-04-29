// 🎵 Müzik
const audio = new Audio("https://raw.githubusercontent.com/bk32531-pixel/site/f6fecd5df7977fd1c845e7a3b3ddc25542eac206/Ate-Diger-Yarim-69.mp3");

let isPlaying = false;
const musicBtn = document.getElementById("music-toggle");

musicBtn.addEventListener("click", () => {
  if (isPlaying) {
    audio.pause();
    musicBtn.textContent = "🔇";
  } else {
    audio.play();
    musicBtn.textContent = "🔊";
  }
  isPlaying = !isPlaying;
});

// Butonlar
const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const container = document.querySelector(".buttons");

// ✅ EVET
yesBtn.addEventListener("click", () => {
  alert("Ben de seni seviyorum 😍💖");
});

// ❌ HAYIR KAÇIYOR
noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("click", moveNoButton);

function moveNoButton() {
  const maxX = container.clientWidth - noBtn.offsetWidth;
  const maxY = container.clientHeight - noBtn.offsetHeight;

  const randomX = Math.random() * maxX;
  const randomY = Math.random() * maxY;

  noBtn.style.position = "absolute";
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
}