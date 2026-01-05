const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');
const resultDiv = document.getElementById('resultText');
const playerText = document.getElementById('playerNumber');

let p1Choice = "";
let currentPlayer = 1;

updateTurnText();
document.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase(); // Convert to lowercase for safety
    if (currentPlayer === 1) {
        if (key === 'a') handleChoice('rock');
        if (key === 's') handleChoice('paper');
        if (key === 'd') handleChoice('scissors');
    }
    else if (currentPlayer === 2) {
        if (key === 'arrowleft') handleChoice('rock');
        if (key === 'arrowdown') handleChoice('paper');
        if (key === 'arrowright') handleChoice('scissors');
    }
})

function handleChoice(choice) {
    if (currentPlayer === 1) {
        p1Choice = choice;
        currentPlayer = 2;
        updateTurnText();
        resultDiv.textContent = "Player 1 locked in! 🔒";
        resultDiv.style.color = "#a5a5b5";
    } else {
        const p2Choice = choice;
        determineWinner(p1Choice, p2Choice);
        currentPlayer = 1;
        setTimeout(() => {
            playerText.textContent = "Player 1 (Use A, S, D)";
            playerText.style.color = "#cacad3ff";
        }, 2000);
    }
}

function updateTurnText() {
    if (currentPlayer === 1) {
        playerText.textContent = "Player 1's Turn";
        playerText.style.color = "#4facfe"; 
    } else {
        playerText.textContent = "Player 2's Turn";
        playerText.style.color = "#ff5858"; 
    }
}

function determineWinner(p1, p2) {
    let message = "";
    let color = "";

    if (p1 === p2) {
        message = `Draw! Both chose ${p1} 😐`;
        color = "white";
    } else if (
        (p1 === 'rock' && p2 === 'scissors') ||
        (p1 === 'paper' && p2 === 'rock') ||
        (p1 === 'scissors' && p2 === 'paper')
    ) {
        message = `Player 1 Wins! ${p1} BEATS ${p2} 🎉`;
        color = "#4facfe"; 
    } else {
        message = `Player 2 Wins! ${p2} BEATS ${p1} 🎉`;
        color = "#ff5858"; 
    }

    resultDiv.textContent = message;
    resultDiv.style.color = color;
}