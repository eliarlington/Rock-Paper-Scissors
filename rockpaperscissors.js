humanScore = 0;
computerScore = 0;

function getComputerChoice(max) {
    return Math.floor(Math.random() * max);
}

let computerChoice = getComputerChoice(3)

if (computerChoice == 0) {
    computerChoice = "Rock"
    console.log(computerChoice);
}
else if (computerChoice == 1) {
    computerChoice = "Paper"
    console.log(computerChoice);
}
else if (computerChoice == 2) {
    computerChoice = "Scissors"
    console.log(computerChoice);
}


function getHumanChoice() {
    return prompt("Choose: Rock, Paper or Scissors", "Input");
}

console.log(getHumanChoice())
