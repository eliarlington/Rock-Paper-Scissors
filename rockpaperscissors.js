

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
    return prompt("Choose: Rock, Paper or Scissors", "Rock");
}

function playRound(computerChoice, humanChoice) {
    humanChoice = humanChoice.toLowerCase();
    console.log(humanChoice)
    console.log(computerChoice)
    if (computerChoice == "Rock" && humanChoice == "paper") {
        console.log("You win, Paper beats Rock!")
        humanScore++
    }
    else if (computerChoice == "Paper" && humanChoice == "rock") {
        console.log("You lose! Paper beats Rock!")
        computerScore++
    }
    else if (computerChoice == "Rock" && humanChoice == "scissors") {
        console.log("You lose! Rock beats Scissors!")
        computerScore++
    }
    else if (computerChoice == "Scissors" && humanChoice == "rock") {
        console.log("You win! Rock beats Scissors!")
        humanScore++
    }
    else if (computerChoice == "Paper" && humanChoice == "scissors") {
        console.log("You win! Scissors beats Paper!")
        humanScore++
    }
    else if (computerChoice == "Scissors" && humanChoice == "paper") {
        console.log("You lose! Scissors beats Paper!")
        computerScore++
    }
    else {
        console.log("Tie! Try again!")
    }
    console.log("Score:\nYou: " + humanScore + " || Opponent: " + computerScore)
}

function playGame() {

humanScore = 0;
computerScore = 0;

playRound(getComputerChoice(), getHumanChoice());
playRound(getComputerChoice(), getHumanChoice());
playRound(getComputerChoice(), getHumanChoice());
playRound(getComputerChoice(), getHumanChoice());
playRound(getComputerChoice(), getHumanChoice());
}

playGame()
