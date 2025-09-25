const model = require("./model.js");
const { players } = require("./players.js");
const db = require("./db");

function checkForNewGame(method, query, res) {
    if (method === 'GET') {
        Make(query, res);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>');
    }
}

async function Make(query, res) {
    let username = query.get('username');
    let roomCode = query.get('roomCode');

    if (username == null || roomCode == null) {
        res.writeHead(400, { 'Content-Type': 'text/html' });
        res.end('<h1>missing username or roomCode</h1>');
        return;
    }
    const [rows] = await db.query("SELECT * FROM games WHERE roomCode = ?", [roomCode]);


    let emptyBoard = "";
    for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 7; j++) {
            emptyBoard += "2";
        }
    }

    if (rows.length > 0) {
        await db.query("UPDATE games SET board = ?, turn = ?, status = ?, winner = NULL WHERE roomCode = ?", [emptyBoard, "red", "playing", roomCode]);
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end("Game restarted");
    } else {
        if (username !== "player1") {
            res.writeHead(400, { "Content-Type": "text/plain" });
            res.end("Only player1 can create a new room");
            return;
        }

        await db.query("INSERT INTO games (player1, board, turn, status, roomCode) VALUES (?, ?, ?, ?, ?)", [username, emptyBoard, "red", "waiting", roomCode]);
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end("Room created, you are player1");
    }
}


exports.checkForNewGame = checkForNewGame;

