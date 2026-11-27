// Get the buttons
const rock = document.getElementById("rock");
const paper = document.getElementById("paper");
const scissors = document.getElementById("scissors");

// Get the result elements
const playerChoiceText = document.getElementById("playerChoice");
const computerChoiceText = document.getElementById("computerChoice");
const resultText = document.getElementById("result");

// Get the score elements
const playerScoreText = document.getElementById("playerScore");
const computerScoreText = document.getElementById("computerScore");

// Get reset button
const resetButton = document.getElementById("reset");

// Scores
let playerScore = 0;
let computerScore = 0;

// Computer chooses randomly
function computerChoice() {
  const choices = ["rock", "paper", "scissors"];

  const randomIndex = Math.floor(Math.random() * choices.length);

  return choices[randomIndex];
}

// Decide who wins
function playGame(playerChoice, computer) {
  // Draw
  if (playerChoice === computer) {
    return "Draw! 🤝";
  }

  // Player wins
  if (
    (playerChoice === "rock" && computer === "scissors") ||
    (playerChoice === "paper" && computer === "rock") ||
    (playerChoice === "scissors" && computer === "paper")
  ) {
    playerScore++;

    return "You win! 🎉";
  }

  // Computer wins
  computerScore++;

  return "Computer wins! 🤖";
}

// Rock button
rock.addEventListener("click", function () {
  const playerChoice = "rock";
  const computer = computerChoice();

  const result = playGame(playerChoice, computer);

  playerChoiceText.textContent = "You chose: ✊ Rock";
  computerChoiceText.textContent = "Computer chose: " + computer;

  resultText.textContent = result;

  playerScoreText.textContent = "Your Score: " + playerScore;
  computerScoreText.textContent = "Computer Score: " + computerScore;
});

// Paper button
paper.addEventListener("click", function () {
  const playerChoice = "paper";
  const computer = computerChoice();

  const result = playGame(playerChoice, computer);

  playerChoiceText.textContent = "You chose: ✋ Paper";
  computerChoiceText.textContent = "Computer chose: " + computer;

  resultText.textContent = result;

  playerScoreText.textContent = "Your Score: " + playerScore;
  computerScoreText.textContent = "Computer Score: " + computerScore;
});

// Scissors button
scissors.addEventListener("click", function () {
  const playerChoice = "scissors";
  const computer = computerChoice();

  const result = playGame(playerChoice, computer);

  playerChoiceText.textContent = "You chose: ✌️ Scissors";
  computerChoiceText.textContent = "Computer chose: " + computer;

  resultText.textContent = result;

  playerScoreText.textContent = "Your Score: " + playerScore;
  computerScoreText.textContent = "Computer Score: " + computerScore;
});

// Reset game
resetButton.addEventListener("click", function () {
  playerScore = 0;
  computerScore = 0;

  playerChoiceText.textContent = "You chose:";
  computerChoiceText.textContent = "Computer chose:";
  resultText.textContent = "Choose an option!";

  playerScoreText.textContent = "Your Score: 0";
  computerScoreText.textContent = "Computer Score: 0";
});

console.log("built by Tesema:💻");
