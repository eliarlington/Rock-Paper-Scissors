humanScore = 0;
computerScore = 0;

function getComputerChoice() {
    let choice = Math.floor(Math.random() * 3);

    if (choice == 0) {
        return "Rock";
    }
    else if (choice == 1) {
        return "Paper";
    }
    else {
        return "Scissors";
    }
}

console.log(getComputerChoice());



// function humanChoice() {
//     return prompt("Choose: Rock, Paper or Scissors", "Rock");
// }

// console.log(humanChoice())

// function playRound(getComputerChoice, humanChoice()) {
//     return humanChoice().toLowerCase();
// }

// console.log(playRound)