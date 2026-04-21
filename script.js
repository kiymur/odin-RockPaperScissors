console.log("Hello World");

let cc = "";
function getComputerChoice() {
    x = Math.random();
    if (x >= 0 && x < 0.33) {
        cc = "rock";
    } else if (x >= 0.33 && x < 0.66) {
        cc = "paper";
    } else {
        cc = "scissors";
    }
    return cc;
}