let timeLeft = 30; // ÒãÇä Çæáíå ÈÇÒí
let timer; // ãÊÛíÑ ÊÇíãÑ

// Ï˜ãååÇ æ ÇÓÎåÇ
const correctAnswer = 'ÒÈÇä';
const options = document.querySelectorAll('.option');
const resultDiv = document.getElementById('result');
const timeLeftElement = document.getElementById('time-left');

// ÔÑæÚ ÊÇíãÑ
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    timeLeftElement.textContent = timeLeft;
    if (timeLeft <= 0) {
      clearInterval(timer);
      endGame('ÒãÇä ÊãÇã ÔÏ!');
    }
  }, 1000);
}

// ÈÑÑÓí ÇÓÎ
function checkAnswer(answer) {
  clearInterval(timer);
  if (answer === correctAnswer) {
    endGame('ÇÓÎ ÏÑÓÊ ÈæÏ!');
  } else {
    endGame('ÇÓÎ ÇÔÊÈÇå ÈæÏ!');
  }
}

// ÇíÇä ÈÇÒí
function endGame(message) {
  resultDiv.textContent = message;
  resultDiv.style.fontSize = '24px';
  setTimeout(() => {
    // ÈÚÏ ÇÒ 3 ËÇäíå ÕİÍå ÑÇ ÑíÓÊ ãí˜äíã
    resetGame();
  }, 3000);
}

// ÑíÓÊ ˜ÑÏä ÈÇÒí
function resetGame() {
  timeLeft = 30;
  timeLeftElement.textContent = timeLeft;
  resultDiv.textContent = '';
  startTimer();
}

// ÂÛÇÒ ÈÇÒí
startTimer();
