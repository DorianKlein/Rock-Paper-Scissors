humanScore = 0, computerScore = 0;

console.log("Welcome to my game!");

playGame();

function getComputerChoice() {
  const choises = ["rock", "paper", "scissors"];
  const randemNumber = Math.floor(Math.random() * 3);
  console.log("The computer chiose is",choises[randemNumber]);
  return choises[randemNumber];
}

function getHumanChoice() {
  const humanChoice = prompt("rock, paper, or scissors?");
  console.log("The human chiose is",humanChoice);
  return humanChoice.toLowerCase();
}

function playRound (humanChoice, computerChoice) {
  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    console.log("You win this round!");
    humanScore++;
  } else {
    console.log("Computer wins this round!");
    computerScore++;
  }
  console.log(`Score: Human ${humanScore} - Computer ${computerScore}`);
}

function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound(getHumanChoice(), getComputerChoice());
  }
  if (humanScore > computerScore) {
    console.log("Congratulations! You won the game!");
  } else if (computerScore > humanScore) {
    console.log("Computer wins the game! Better luck next time.");
  } else {
    console.log("The game is a tie!");
  }
}