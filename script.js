const cells = document.querySelectorAll('[data-cell]');
const board = document.getElementById('board');
const statusDisplay = document.getElementById('status');
const restartButton = document.getElementById('restartButton');

let isXTurn = true;
let gameState = ['', '', '', '', '', '', '', '', ''];
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const handleCellClick = (e) => {
    const cell = e.target;
    const cellIndex = Array.from(cells).indexOf(cell);

    if (gameState[cellIndex] !== '' || !isGameActive()) {
        return;
    }

    gameState[cellIndex] = isXTurn ? 'X' : 'O';
    cell.textContent = gameState[cellIndex];
    cell.classList.add('pop');
    setTimeout(() => {
        cell.classList.remove('pop');
    }, 300);
    
    if (checkWin()) {
        statusDisplay.textContent = `${isXTurn ? 'X' : 'O'} has won!`;
    } else if (isDraw()) {
        statusDisplay.textContent = 'Draw!';
    } else {
        isXTurn = !isXTurn;
        statusDisplay.textContent = `It's ${isXTurn ? 'X' : 'O'}'s turn`;
    }
};

const checkWin = () => {
    return winningConditions.some(condition => {
        return condition.every(index => {
            return gameState[index] === (isXTurn ? 'X' : 'O');
        });
    });
};

const isDraw = () => {
    return gameState.every(cell => {
        return cell !== '';
    });
};

const isGameActive = () => {
    return !checkWin() && !isDraw();
}

const restartGame = () => {
    gameState = ['', '', '', '', '', '', '', '', ''];
    isXTurn = true;
    statusDisplay.textContent = `It's X's turn`;
    cells.forEach(cell => {
        cell.textContent = '';
    });
};

cells.forEach(cell => {
    cell.addEventListener('click', handleCellClick);
});

restartButton.addEventListener('click', restartGame);

statusDisplay.textContent = `It's X's turn`;
