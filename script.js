const cells = document.querySelectorAll('.cell');
const statusText = document.querySelector('#status');
const scoreDisplay = document.querySelector('#score');
const restartBtn = document.querySelector('#restartBtn');
const back = document.querySelector('#backBtn');
const computerBtn = document.querySelector("#computerMove");
const manualBtn = document.querySelector("#manual");
const selectionBox = document.querySelector('.selection-box');
const board = document.querySelector('.board');

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;
let isComputerMode = true;
let xScore = 0;
let oScore = 0;

const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
];

window.onload = () => {
    selectionBox.style.display = "flex";
    board.style.display = "none";
    restartBtn.style.display = "none";
    back.style.display = "none";
    statusText.style.display = "none";
    scoreDisplay.style.display = "none";
};

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartBtn.addEventListener('click', restartGame);
back.addEventListener('click', goBack);
computerBtn.addEventListener("click", () => startGame("computer"));
manualBtn.addEventListener("click", () => startGame("friend"));

function startGame(mode) {
    if (mode === "computer") {
        isComputerMode = true;
        currentPlayer = "X";
        statusText.textContent = "Playing vs Computer (You are X)";
    } else {
        isComputerMode = false;
        currentPlayer = "X";
        statusText.textContent = "Playing vs Friend (X's Turn)";
    }
    selectionBox.style.display = "none";
    board.style.display = "grid";
    restartBtn.style.display = "block";
    back.style.display = "block";
    statusText.style.display = "block";
    scoreDisplay.style.display = "block";
    running = true;
}

function handleCellClick() {
    const cellIndex = this.getAttribute("data-index");

    if (options[cellIndex] != "" || !running) return;
    
    if (isComputerMode && currentPlayer === "O") return;

    updateCell(this, cellIndex);
    checkWinner();

    if (running && isComputerMode && currentPlayer === "O") {
        setTimeout(computerMove, 500);
    }
}

function updateCell(cell, index) {
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
}

function changePlayer() {
    currentPlayer = (currentPlayer === "X") ? "O" : "X";
    
    if (isComputerMode) {
        statusText.textContent = currentPlayer === "X" ? "Your Turn" : "Computer Thinking...";
    } else {
        statusText.textContent = `Player ${currentPlayer}'s Turn`;
    }
}

function checkWinner() {
    let roundWon = false;

    for (let i = 0; i < winConditions.length; i++) {
        const [a, b, c] = winConditions[i];
        if (options[a] == "" || options[b] == "" || options[c] == "") continue;
        if (options[a] == options[b] && options[b] == options[c]) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `Player ${currentPlayer} Wins!`;
        statusText.style.color = "gold";
        
        if (currentPlayer === "X") xScore++;
        else oScore++;
        
        scoreDisplay.textContent = `Score X:${xScore} - O:${oScore}`;
        running = false;
    } else if (!options.includes("")) {
        statusText.textContent = "Draw!";
        running = false;
    } else {
        changePlayer();
    }
}

function computerMove() {
    let indexToPlay = null;

    indexToPlay = findCriticalMove("O");
    
    if (indexToPlay === null) {
        indexToPlay = findCriticalMove("X");
    }

    if (indexToPlay === null && options[4] === "") {
        indexToPlay = 4;
    }
    
    if (indexToPlay === null) {
        let emptyIndices = [];
        options.forEach((val, idx) => { if (val === "") emptyIndices.push(idx); });
        if (emptyIndices.length > 0) {
            indexToPlay = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
        }
    }

    if (indexToPlay !== null) {
        const cell = document.querySelector(`.cell[data-index='${indexToPlay}']`);
        updateCell(cell, indexToPlay);
        checkWinner();
    }
}

function findCriticalMove(player) {
    for (let i = 0; i < winConditions.length; i++) {
        const [x, y, z] = winConditions[i];
        const a = options[x], b = options[y], c = options[z];
        if (a == player && b == player && c == "") return z;
        if (a == player && c == player && b == "") return y;
        if (b == player && c == player && a == "") return x;
    }
    return null;
}

function restartGame() {
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    
    if (isComputerMode) statusText.textContent = "Your Turn (X)";
    else statusText.textContent = "Player X's Turn";
    
    statusText.style.color = "#bbb";
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("x", "o");
    });
    running = true;
}

function goBack() {
    selectionBox.style.display = "flex";
    board.style.display = "none";
    restartBtn.style.display = "none";
    back.style.display = "none";
    statusText.style.display = "none";
    scoreDisplay.style.display = "none";
    
    xScore = 0; 
    oScore = 0;
    scoreDisplay.textContent = `Score X:0 - O:0`;
    restartGame();
    running = false;
}