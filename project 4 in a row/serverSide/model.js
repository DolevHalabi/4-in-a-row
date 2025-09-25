const rows = 6;
const cols = 7;
const getValue = {
    red: 0,
    yellow: 1,
    empty: 2
}
let turn = getValue.red;
let matrix = null;

function newwGame() {
    matrix = new Array(rows);
    for (let i = 0; i < rows; i++) {
        matrix[i] = new Array(cols);
    }
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++)
            matrix[i][j] = getValue.empty;
    }
    turn = getValue.red;
    
}
newwGame();

function whoWon(boardMatrix = matrix) {

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j <= cols - 4; j++) {
            if (boardMatrix[i][j] !== getValue.empty && boardMatrix[i][j] === boardMatrix[i][j + 1] && boardMatrix[i][j + 1] === boardMatrix[i][j + 2] && boardMatrix[i][j + 2] === boardMatrix[i][j + 3]) {
                return boardMatrix[i][j];
            }
        }
    }

    for (let i = 0; i <= rows - 4; i++) {
        for (let j = 0; j < cols; j++) {
            if (boardMatrix[i][j] !== getValue.empty && boardMatrix[i][j] === boardMatrix[i + 1][j] && boardMatrix[i + 1][j] === boardMatrix[i + 2][j] && boardMatrix[i + 2][j] === boardMatrix[i + 3][j]) {
                return boardMatrix[i][j];
            }
        }
    }

    for (let i = 0; i <= rows - 4; i++) {
        for (let j = 0; j <= cols - 4; j++) {
            if (boardMatrix[i][j] !== getValue.empty && boardMatrix[i][j] === boardMatrix[i + 1][j + 1] && boardMatrix[i + 1][j + 1] === boardMatrix[i + 2][j + 2] && boardMatrix[i + 2][j + 2] === boardMatrix[i + 3][j + 3]) {
                return boardMatrix[i][j];
            }
        }
    }

    for (let i = 0; i <= rows - 4; i++) {
        for (let j = 3; j < cols; j++) {
            if (boardMatrix[i][j] !== getValue.empty && boardMatrix[i][j] === boardMatrix[i + 1][j - 1] && boardMatrix[i + 1][j - 1] === boardMatrix[i + 2][j - 2] && boardMatrix[i + 2][j - 2] === boardMatrix[i + 3][j - 3]) {
                return boardMatrix[i][j];
            }
        }
    }

    return getValue.empty;
}


function click(col) {
    let numRow = checkFullCol(col);
    if (numRow < 0) {
        return false;
    }
    if (whoWon() !== getValue.empty) {
        return false;
    }
    matrix[numRow][col] = turn;
    turn = turn === getValue.red ? getValue.yellow : getValue.red;
    return true;
}

function getTurn() {
    return turn;
}

function checkFullCol(col) {
    for (let i = rows - 1; i >= 0; i--) {
        if (matrix[i][col] === getValue.empty)
            return i;
    }
    return -1;
}

function getMatrix() {
    let readMatrix = new Array(rows);
    for (let i = 0; i < rows; i++) {
        readMatrix[i] = new Array(cols);
        for (let j = 0; j < cols; j++) {
            if (matrix[i][j] === getValue.red) {
                readMatrix[i][j] = 'red';
            } else if (matrix[i][j] === getValue.yellow) {
                readMatrix[i][j] = 'yellow';
            } else {
                readMatrix[i][j] = null;
            }
        }
    }
    return readMatrix;
}

function stringToMatrix(boardStr) {
    let matrix = [];
    let index = 0;
    for (let i = 0; i < 6; i++) {
        matrix[i] = [];
        for (let j = 0; j < 7; j++) {
            matrix[i][j] = parseInt(boardStr[index]);
            index++;
        }
    }
    return matrix;
}

function matrixToString(matrix) {
    let result = "";
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[i].length; j++) {
            result += matrix[i][j];
        }
    }
    return result;
}


function playMove(boardString, col, turn) {
    let matrix = stringToMatrix(boardString);

    for (let row = 5; row >= 0; row--) {
        if (matrix[row][col] === 2) {
            matrix[row][col] = (turn === "red" ? 0 : 1);

            return {
                ok: true,
                board: matrixToString(matrix),
                nextTurn: (turn === "red" ? "yellow" : "red")
            };
        }
    }

    return { ok: false, board: boardString, nextTurn: turn };
}






exports.newGame = newwGame;
exports.getTurn = getTurn;
exports.click = click;
exports.whoWon = whoWon;
exports.checkFullCol = checkFullCol;
exports.getMatrix = getMatrix;
exports.getValue = getValue;
exports.stringToMatrix = stringToMatrix;
exports.matrixToString = matrixToString;
exports.playMove = playMove;
