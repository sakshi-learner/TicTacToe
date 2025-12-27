let board = ['', '', '', '', '', '', '', '', ''];
let currentPlayer = '♚';
let gameActive = true;
let soundOn = true;

// 🔊 Sounds
const turnSound = new Audio("./sounds/turn.mp3");
const winSound = new Audio("./sounds/win.mp3");

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
];

function playSound(sound) {
    if (!soundOn) return;
    sound.currentTime = 0;
    sound.play();
}

function makeMove(index) {
    if (board[index] !== '' || !gameActive) return;

    board[index] = currentPlayer;
    document.getElementById(`cell-${index}`).textContent = currentPlayer;

    playSound(turnSound);
    checkForWinner();
}

function checkForWinner() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];

        if (board[a] && board[a] === board[b] && board[b] === board[c]) {
            roundWon = true;
            highlightWinningCells(a, b, c);
            break;
        }
    }

    if (roundWon) {
        playSound(winSound);
        document.getElementById('status').textContent =
            `Player ${currentPlayer} Wins! 🎉`;
        gameActive = false;
        return;
    }

    if (!board.includes('')) {
        document.getElementById('status').textContent = "It's a Draw! 🤝";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === '♚' ? '♘' : '♚';
    document.getElementById('status').textContent =
        `Player ${currentPlayer}'s Turn`;
}

function highlightWinningCells(a, b, c) {
    document.getElementById(`cell-${a}`).classList.add('winning');
    document.getElementById(`cell-${b}`).classList.add('winning');
    document.getElementById(`cell-${c}`).classList.add('winning');
}

function resetGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = '♚';
    gameActive = true;

    document.getElementById('status').textContent = "Player ♚'s Turn";
    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('winning');
    });
}

// 🔇 Sound Toggle
function toggleSound() {
    soundOn = !soundOn;
    document.getElementById("soundBtn").textContent =
        soundOn ? "🔊 Sound ON" : "🔇 Sound OFF";
}
