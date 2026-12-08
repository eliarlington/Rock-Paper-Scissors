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

function getHumanChoice() {
    return prompt("Choose: Rock, Paper or Scissors", "Scissors");
}

function playRound(computerChoice, humanChoice) {
    humanChoice = humanChoice.toLowerCase();
    console.log(humanChoice)
    console.log(computerChoice)
    if (computerChoice == "Rock" && humanChoice == "paper") {
        console.log("You win, Paper beats Rock!")

    }
    else if (computerChoice == "Paper" && humanChoice == "rock") {
        console.log("You lose! Paper beats Rock!")
    }
    else if (computerChoice == "Rock" && humanChoice == "scissors") {
        console.log("You lose! Rock beats Scissors!")
    }
    else if (computerChoice == "Scissors" && humanChoice == "rock") {
        console.log("You win! Rock beats Scissors!")
    }
    else if (computerChoice == "Paper" && humanChoice == "scissors") {
        console.log("You win! Scissors beats Paper!")
    }
    else if (computerChoice == "Scissors" && humanChoice == "paper") {
        console.log("You lose! Scissors beats Paper!")
    }
    else {
        console.log("Tie! Try again!")
    }


}

const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();

playRound(computerSelection, humanSelection);
