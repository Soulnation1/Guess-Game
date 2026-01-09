
const gameStatus = document.getElementById("gameStatus");
const buttons = document.querySelectorAll(".guessBtn");
const guessOutcome = document.getElementById("guessOutcome");
let guessNumber = 0;
let guessBtn;

function guess(event) {
 guessNumber = Math.floor(Math.random() * 10) + 1;

  guessOutcome.innerHTML = guessNumber;

  guessBtn = Number(event.target.value);

  if (guessBtn === guessNumber) {
    gameStatus.innerHTML = "Game Won";
    gameStatus.style.color = "green";
  } else {
    gameStatus.innerHTML = "Game Lost";
    gameStatus.style.color = "red";
  }
}

// buttons.forEach(btn => btn.addEventListener("click", guess));
buttons.forEach(btn => btn.onclick = guess);
