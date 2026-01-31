// Define constants for the players. 'X' is the human player, and 'O' is the AI.
const humanPlayer = 'X';
const aiPlayer = 'O';

// Define the size of the Tic Tac Toe board. This is a 3x3 board.
const boardSize = 3; // 3x3
// Initialize an empty array to represent the game board.
let board = [];

// This function initializes the game board as a 2D array and sets all cells to 0, which means they are empty.
function createBoard() {
    for (let i = 0; i < boardSize; i++) {
        board[i] = []; // Create a new row in the board.
        for (let j = 0; j < boardSize; j++) {
            board[i][j] = 0; // Set all cells to 0, representing an empty cell.
        }
    }
}

// This function renders the game board in the HTML. It creates the grid of cells based on the 'board' array.
function renderBoard() {
    // Get the container element from the HTML where the game board will be displayed.
    const boardContainer = document.getElementById("game-container");
    // Clear the existing board to ensure a fresh render every time.
    boardContainer.innerHTML = "";
    // Loop through each row of the board.
    for (let i = 0; i < boardSize; i++) {
        // Create a 'div' element for the row.
        const row = document.createElement("div");
        row.setAttribute("class", "row");
        // Loop through each cell in the current row.
        for (let j = 0; j < boardSize; j++) {
            // Create a 'div' element for the cell.
            const cell = document.createElement("div");
            cell.setAttribute("class", "column");
            // If the cell is not empty (i.e., it has 'X' or 'O'), display the symbol.
            if (board[i][j] !== 0) {
                cell.innerText = board[i][j];
            }
            // Add an event listener to each cell so that when it's clicked, the 'handleCellClick' function is called.
            cell.addEventListener("click", () => handleCellClick(i, j));
            // Add the cell to the current row.
            row.appendChild(cell);
        }
    // Add the row to the game board container.
    boardContainer.appendChild(row);
    }
}

// This function checks if there is a winner or if the game is a tie.
function checkWinner() {
    // Check all rows for a winning combination.
    for (let i = 0; i < boardSize; i++) {
        if (board[i][0] !== 0 && board[i][0] === board[i][1] && board[i][0] === board[i][2]) {
            return board[i][0]; // Return the winner ('X' or 'O').
        }
    }
    // Check all columns for a winning combination.
    for (let i = 0; i < boardSize; i++) {
        if (board[0][i] !== 0 && board[0][i] === board[1][i] && board[0][i] === board[2][i]) {
            return board[0][i]; // Return the winner.
        }
    }
    // Check the two diagonals for a winning combination.
    if (board[0][0] !== 0 && board[0][0] === board[1][1] && board[0][0] === board[2][2]) {
        return board[0][0]; // Return the winner.
    }
    if (board[0][2] !== 0 && board[0][2] === board[1][1] && board[0][2] === board[2][0]) {
        return board[0][2]; // Return the winner.
    }
    // Check if the game is a tie (i.e., all cells are filled and there is no winner).
    let isTie = true;
    for (let i = 0; i < boardSize; i++) {
        for (let j = 0; j < boardSize; j++) {
            if (board[i][j] === 0) {
                isTie = false; // If there is an empty cell, it's not a tie.
                break;
            }
        }
        if (!isTie) {
            break;
        }
    }
    if (isTie) {
        return 'tie'; // Return 'tie' if the game is a draw.
    }
    // If there is no winner and it's not a tie, return null.
    return null;
}

// This function is called when a player clicks on a cell.
function handleCellClick(row, col) {
    // Check if the clicked cell is empty.
    if (board[row][col] === 0) {
        // If the cell is empty, place the human player's symbol ('X') in it.
        board[row][col] = humanPlayer;
        // Re-render the board to show the new move.
        renderBoard();
        // Check if the human player's move resulted in a win or a tie.
        let winner = checkWinner();
        if (winner) {
            // If there is a winner or a tie, show an alert and end the game.
            alert(winner === 'tie' ? "It's a tie!" : `Player ${winner} wins!`);
            return;
        }

        // AI's turn to make a move.
        // Find all empty cells on the board.
        const emptyCells = [];
        for (let i = 0; i < boardSize; i++) {
            for (let j = 0; j < boardSize; j++) {
                if (board[i][j] === 0) {
                    emptyCells.push({ i, j });
                }
            }
        }
        // If there are empty cells, the AI makes a random move.
        if (emptyCells.length > 0) {
            const randomIndex = Math.floor(Math.random() * emptyCells.length);
            const { i, j } = emptyCells[randomIndex];
            board[i][j] = aiPlayer; // Place the AI's symbol ('O') in the random empty cell.
            // Re-render the board to show the AI's move.
            renderBoard();
            // Check if the AI's move resulted in a win or a tie.
            winner = checkWinner();
            if (winner) {
                // If there is a winner or a tie, show an alert.
                alert(winner === 'tie' ? "It's a tie!" : `Player ${winner} wins!`);
            }
        }
    }
}

// Initialize the game by creating the board and rendering it for the first time.
createBoard();
renderBoard();