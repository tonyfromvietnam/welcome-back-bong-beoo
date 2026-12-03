const yesBtn = document.querySelector("#yesBtn");
const noBtn = document.querySelector("#noBtn");
const askScreen = document.querySelector("#screen-ask");
const gameScreen = document.querySelector("#screen-game");
const finalScreen = document.querySelector("#screen-final");
const gameArea = document.querySelector("#gameArea");
const scoreEl = document.querySelector("#score");

let score = 0;
let heartTimer = null;

// No button runs away, same as the Valentine page
noBtn.addEventListener("mouseover", () => {
  const wrapper = askScreen;
  const wrapperRect = wrapper.getBoundingClientRect();
  const noBtnRect = noBtn.getBoundingClientRect();
  const maxX = wrapperRect.width - noBtnRect.width;
  const maxY = wrapperRect.height - noBtnRect.height;
  const randomX = Math.min(Math.floor(Math.random() * maxX), maxX);
  const randomY = Math.min(Math.floor(Math.random() * maxY), maxY);
  noBtn.style.left = randomX + "px";
  noBtn.style.top = randomY + "px";
});

// Yes goes to the heart-catching game
yesBtn.addEventListener("click", () => {
  askScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  startGame();
});

function startGame() {
  heartTimer = setInterval(spawnHeart, 700);
}

function spawnHeart() {
  if (score >= 10) return;
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = "💗";
  const maxX = gameArea.clientWidth - 40;
  const maxY = gameArea.clientHeight - 40;
  heart.style.left = Math.floor(Math.random() * maxX) + "px";
  heart.style.top = Math.floor(Math.random() * maxY) + "px";
  heart.addEventListener("click", () => {
    score += 1;
    scoreEl.textContent = score;
    heart.remove();
    if (score >= 10) {
      clearInterval(heartTimer);
      gameScreen.classList.add("hidden");
      finalScreen.classList.remove("hidden");
      if (typeof confettiRain === "function") confettiRain();
    }
  });
  gameArea.appendChild(heart);
  setTimeout(() => heart.remove(), 1800);
}
