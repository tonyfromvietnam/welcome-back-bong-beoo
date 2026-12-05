const yesBtn = document.querySelector("#yesBtn");
const noBtn = document.querySelector("#noBtn");
const askScreen = document.querySelector("#screen-ask");
const gameScreen = document.querySelector("#screen-game");
const finalScreen = document.querySelector("#screen-final");
const gameArea = document.querySelector("#gameArea");
const scoreEl = document.querySelector("#score");

let score = 0;
let doughTimer = null;
const buddy = document.querySelector("#phuongBuddy");
const speech = document.querySelector("#speech");
let speechTimer = null;

function buddyCheer() {
  if (!buddy) return;
  buddy.classList.remove("happy");
  void buddy.offsetWidth;
  buddy.classList.add("happy");
  const cheers = ["Ngon quáaa!", "Thêm một viên nữa!", "Cookie Doughhh!"];
  speech.textContent = cheers[Math.floor(Math.random() * cheers.length)];
  clearTimeout(speechTimer);
  speechTimer = setTimeout(() => { speech.textContent = "Cookie Doughhh"; }, 1200);
}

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

// Yes goes to the cookie-dough-catching game
yesBtn.addEventListener("click", () => {
  askScreen.classList.add("hidden");
  gameScreen.classList.remove("hidden");
  startGame();
});

function startGame() {
  doughTimer = setInterval(spawnDough, 700);
}

function spawnDough() {
  if (score >= 10) return;
  const dough = document.createElement("span");
  dough.className = "dough";
  dough.setAttribute("role", "button");
  dough.setAttribute("aria-label", "cookie dough");
  const maxX = gameArea.clientWidth - 44;
  const maxY = gameArea.clientHeight - 44;
  dough.style.left = Math.floor(Math.random() * maxX) + "px";
  dough.style.top = Math.floor(Math.random() * maxY) + "px";
  dough.addEventListener("click", () => {
    score += 1;
    scoreEl.textContent = score;
    dough.remove();
    buddyCheer();
    if (score >= 10) {
      clearInterval(doughTimer);
      gameScreen.classList.add("hidden");
      finalScreen.classList.remove("hidden");
      if (typeof confettiRain === "function") confettiRain();
    }
  });
  gameArea.appendChild(dough);
  setTimeout(() => dough.remove(), 1800);
}
