const model = require("./model");
const { players } = require("./players");
const db = require('./db');

function state(method, query, res) {
    if (method === 'GET') {
        boardState(query, res);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>');
    }
}

async function boardState(query, res) {
    let roomCode = query.get("roomCode");

    if (roomCode == null) {
        res.writeHead(400, { "Content-Type": "text/html" });
        res.end("<h1>missing roomCode</h1>");
        return;
    }

    const [rows] = await db.query("SELECT board, turn FROM games WHERE roomCode = ?", [roomCode]);

    if (rows.length === 0) {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>room not found</h1>");
        return;
    }
    let game = rows[0];

    let numbertoMatrix = model.stringToMatrix(game.board);
    let matrix = [];

    for (let i = 0; i < 6; i++) {
        matrix[i] = [];
        for (let j = 0; j < 7; j++) {
            if (numbertoMatrix[i][j] === 0) {
                matrix[i][j] = "red";
            } else if (numbertoMatrix[i][j] === 1) {
                matrix[i][j] = "yellow";
            } else {
                matrix[i][j] = null;
            }
        }
    }

    let winner = model.whoWon(numbertoMatrix);
    let whoWon = null;
    if (winner === model.getValue.red) 
        whoWon = "red";
    else if (winner === model.getValue.yellow)
        whoWon = "yellow";

    let jsonFormat = JSON.stringify({
        matrix: matrix,
        turn: game.turn,
        whoWon: whoWon
    });

    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(jsonFormat);
}

exports.state = state;