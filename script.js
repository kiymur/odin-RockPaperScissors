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

let humanScore = 0;
let computerScore = 0;
function playGame() {
    const results = document.querySelector("#results");
    const score = document.querySelector("#score");
    score.textContent = `Human Score: ${humanScore} \n\n Computer Score: ${computerScore}`;
    function playRound(humanChoice, computerChoice) {
        if (humanChoice === "rock" && computerChoice === "paper"){
            results.textContent = "You lose! Paper covers rock.";
            ++computerScore;
        } else if (humanChoice === "rock" && computerChoice === "scissors"){
            results.textContent = "You win! Rock crushes scissors.";
            ++humanScore;
        } else if (humanChoice === "paper" && computerChoice === "rock"){
            results.textContent = "You win! Paper covers rock.";
            ++humanScore;
        } else if (humanChoice === "paper" && computerChoice === "scissors"){
            results.textContent = "You lose! Scissors cuts paper.";
            ++computerScore;
        } else if (humanChoice === "scissors" && computerChoice === "rock"){
            results.textContent = "You lose! Rock crushes scissors.";
            ++computerScore;
        } else if (humanChoice === "scissors" && computerChoice === "paper"){
            results.textContent = "You win! Scissors cuts paper.";
            ++humanScore;
        } else {
            results.textContent = "It's a tie!";
        }
        //console.log(`inside: ${humanScore}`);
        //console.log(`inside: ${computerScore}`);

        if (humanScore < 5 && computerScore < 5) {
            score.textContent = `Human Score: ${humanScore} \n\n Computer Score: ${computerScore}`;
        } else if (humanScore == 5) {
            results.textContent = `Final Result: ${humanScore} - ${computerScore} You win! Congratulations!`;
            humanScore = 0;
            computerScore = 0;
            score.textContent = "Click one to start a new game";
        } else if (computerScore == 5) {
            results.textContent = `Final Result: ${humanScore} - ${computerScore} You lose! Better luck next time!`;
            humanScore = 0;
            computerScore = 0;
            score.textContent = "Click one to start a new game";
        }
    }
    //console.log(`outside: ${humanScore}`);
    //console.log(`outside: ${computerScore}`);

    const rockBtn = document.querySelector('.rockBtn');
    const paperBtn = document.querySelector('.paperBtn');
    const scissorsBtn = document.querySelector('.scissorsBtn');

    rockBtn.addEventListener("click", () => playRound("rock", getComputerChoice()));
    rockBtn.focus();
    paperBtn.addEventListener("click", () => playRound("paper", getComputerChoice()));
    paperBtn.focus();
    scissorsBtn.addEventListener("click", () => playRound("scissors", getComputerChoice()));
    scissorsBtn.focus(); 
}

playGame();