console.log("Hello World");

let cc = 0;
function getComputerChoice() {
    cc = Math.random();
    if (cc >= 0 && cc < 0.33) {
        return "rock";
    } else if (cc >= 0.33 && cc < 0.66) {
        return "paper";
    } else {
        return "scissors";
    }
}