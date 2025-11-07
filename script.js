let startTime, timeoutID;
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const resultScreen = document.getElementById('result-screen');
const reactionArea = document.getElementById('reaction-area');
const reactionTimeText = document.getElementById('reaction-time');

function showScreen(screen) {
  startScreen.style.display = 'none';
  gameScreen.style.display = 'none';
  resultScreen.style.display = 'none';
  screen.style.display = 'block';
}

function startGame() {
  showScreen(gameScreen);
  reactionArea.style.backgroundColor = '#333';
  reactionArea.textContent = 'Wait for green...';
  const delay = Math.floor(Math.random() * 3000) + 2000; // random delay 2–5 sec
  timeoutID = setTimeout(() => {
    reactionArea.style.backgroundColor = '#00ff7f';
    reactionArea.textContent = 'CLICK!';
    startTime = new Date().getTime();
  }, delay);
}

function recordReaction() {
  const currentColor = reactionArea.style.backgroundColor;
  if (currentColor !== 'rgb(0, 255, 127)') {
    clearTimeout(timeoutID);
    reactionArea.style.backgroundColor = 'red';
    reactionArea.textContent = 'Too soon!';
    setTimeout(startGame, 1500);
    return;
  }

  const reactionTime = new Date().getTime() - startTime;
  showScreen(resultScreen);
  reactionTimeText.textContent = reactionTime;
}

function playAgain() {
  startGame();
}

function exitToHome() {
  showScreen(startScreen);
}

// Start on the home screen
showScreen(startScreen);
