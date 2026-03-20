const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const winLine = document.getElementById('winLine');

const popupOverlay = document.getElementById('popupOverlay');
const popupMessage = document.getElementById('popupMessage');
const restartButton = document.getElementById('restartGameBtn');

let currentPlayer = 'X';
let gameActive = true;
let board = ['', '', '', '', '', '', '', '', ''];

const winningConditions = [

    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

function handleCellClick(){
    const index = this.getAttribute('data-index');

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    checkWinner();

    if (gameActive) {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusText.textContent = `Player ${currentPlayer}'s turn`;
    }
}


function checkWinner() {

    for (let condition of winningConditions) {
        const [a, b, c] = condition;

        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            statusText.textContent = `Player ${currentPlayer} wins!`;
            gameActive = false;
            drawWinLine(condition);

            setTimeout(() => {
                showPopup(`Player ${currentPlayer} wins!`);
            }, 700);

            return;
        }
    }

    if (!board.includes('')) {
        statusText.textContent = "It's a draw!";
        gameActive = false;

        setTimeout(() => {
                showPopup("It's a draw!");
            }, 700);
        }
    }

function drawWinLine(combo) {
    const positions = {
        "0,1,2": { top:50, left:0, width:316, angle:0},
        "3,4,5": { top:158, left:0, width:316, angle:0},
        "6,7,8": { top:266, left:0, width:316, angle:0},
        "0,3,6": { top:0, left:50, width:316, angle:90},
        "1,4,7": { top:0, left:158, width:316, angle:90},
        "2,5,8": { top:0, left:266, width:316, angle:90},
        "0,4,8": { top:0, left:10, width:430, angle:45},
        "2,4,6": { top:0, left:306, width:430, angle:135}
    };

    const key = combo.join(',');
    const pos=positions[key];

    winLine.style.top=`${pos.top}px`;
    winLine.style.left=`${pos.left}px`;
    winLine.style.width=`${pos.width}px`;
    winLine.style.transform=`rotate(${pos.angle}deg)`;


    }

    function showPopup(message) {
        popupMessage.textContent = message;
        popupOverlay.style.display = 'flex';
    }

    function closePopup() {
        popupOverlay.style.display = 'none';
    }

function restartGame() {
    board = ['', '', '', '', '', '', '', '', ''];
    currentPlayer = 'X';
    gameActive = true;
    statusText.textContent = "Player X's turn";
    cells.forEach(cell => {
        cell.textContent = '';
    });

    winLine.style.width = '0';
    winLine.style.top = '0';
    winLine.style.left = '0';
    winLine.style.transform = 'rotate(0deg)';

    closePopup();       
                 

}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
restartButton.addEventListener('click', restartGame);