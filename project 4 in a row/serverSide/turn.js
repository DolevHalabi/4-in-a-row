const model = require("./model.js");
const { players } = require("./players");
const db = require("./db");


function turn(method, query, res) {
    if (method === 'GET') {
        playTurn(query, res);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>');
    }
}

async function playTurn(query, res) {
    let colString = query.get('col');
    let username = query.get('username');
    let roomCode = query.get("roomCode");

    if (username == null || colString == null) {
        res.writeHead(400, { 'Content-Type': 'text/html' });
        res.end('<h1>missing parameters</h1>');
        return;
    }
    if (roomCode == null) {
        res.writeHead(400, { "Content-Type": "text/html" });
        res.end("<h1>missing roomCode</h1>");
        return;
    }

    let col = parseInt(colString);
    if (isNaN(col)) {
        res.writeHead(400, { 'Content-Type': 'text/html' });
        res.end('<h1>col are not a number</h1>');
        return;
    }

    const [rows] = await db.query("SELECT board, turn, player1, player2 FROM games WHERE roomCode = ?", [roomCode]);
    if (rows.length === 0) {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>room not found</h1>");
        return;
    }
    let game = rows[0];

    if (!((username === game.player1 && game.turn === "red") || (username === game.player2 && game.turn === "yellow"))) {
        res.writeHead(401, { "Content-Type": "text/html" });
        res.end("<h1>not your turn</h1>");
        return;
    }
    let result = model.playMove(game.board, col, game.turn);

    if (!result.ok) {
        res.writeHead(400, { "Content-Type": "text/plain" });
        res.end("false");
        return;
    }

    let winner = model.whoWon(model.stringToMatrix(result.board));

    if (winner !== model.getValue.empty) {

        await db.query("UPDATE games SET board=?, turn=?, status=? WHERE roomCode=?", [result.board, result.nextTurn, "finished", roomCode]);
    } else {
        await db.query("UPDATE games SET board=?, turn=? WHERE roomCode=?", [result.board, result.nextTurn, roomCode]);
    }

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("true");


}

exports.turn = turn;