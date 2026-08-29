let timer2 = null;

const startBtn = document.querySelector("#start-btn");
const timerDisplay = document.querySelector("#timer-display");
const animationBox = document.querySelector("#animation-box");

startBtn.disabled = false;

const handleBtnStart = () => {
  let timeInMs = 30000;
  clearInterval(timer2);

  animationBox.style.transform = "scale(1)";
  startBtn.disabled = true;

  timer2 = setInterval(() => {
    timeInMs -= 10;
    timerDisplay.textContent = timeInMs / 1000;

    if (timeInMs === 10000) {
      animationBox.style.transform = "scale(1.5)";
      console.log("Анімацію запущено!");
    }

    if (timeInMs <= 0) {
      clearInterval(timer2);
      timeInMs = 0;
      timerDisplay.textContent = "0.000";
      startBtn.disabled = false;
      console.log("Таймер завершився. Кнопка активна.");
    }
  }, 10);
};

startBtn.addEventListener("click", handleBtnStart);
