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