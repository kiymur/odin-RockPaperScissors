console.log("Hello World");

let computerChoice = "";
function getComputerChoice() {
    x = Math.random();
    if (x >= 0 && x < 0.33) {
        computerChoice = "rock";
    } else if (x >= 0.33 && x < 0.66) {
        computerChoice = "paper";
    } else {
        computerChoice = "scissors";
    }
    return computerChoice;
}

let humanChoice = "";
function getHumanChoice() {
    let x = prompt("Choose rock, paper, or scissors:");
    humanChoice = x.toLowerCase();
    return humanChoice;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;
    const results = document.querySelector("#results");
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === "rock" && computerChoice === "paper"){
            results.textContent = "You lose! Paper covers rock.";
            computerScore++;
        } else if (humanChoice === "rock" && computerChoice === "scissors"){
            results.textContent = "You win! Rock crushes scissors.";
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "rock"){
            results.textContent = "You win! Paper covers rock.";
            humanScore++;
        } else if (humanChoice === "paper" && computerChoice === "scissors"){
            results.textContent = "You lose! Scissors cuts paper.";
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "rock"){
            results.textContent = "You lose! Rock crushes scissors.";
            computerScore++;
        } else if (humanChoice === "scissors" && computerChoice === "paper"){
            results.textContent = "You win! Scissors cuts paper.";
            humanScore++;
        } else {
            results.textContent = "It's a tie!";
        }
    }

    const rockBtn = document.querySelector('.rockBtn');
    const paperBtn = document.querySelector('.paperBtn');
    const scissorsBtn = document.querySelector('.scissorsBtn');

    rockBtn.addEventListener("click", () => playRound("rock", getComputerChoice()));
    rockBtn.focus();
    paperBtn.addEventListener("click", () => playRound("paper", getComputerChoice()));
    paperBtn.focus();
    scissorsBtn.addEventListener("click", () => playRound("scissors", getComputerChoice()));
    scissorsBtn.focus();

    if (humanScore > computerScore) {
        console.log("You win! Congratulations!")
    } else if (humanScore < computerScore) {
        console.log("You lose! Better luck next time!")
    } else {
        console.log("It's a tie!")
    }
}

playGame();