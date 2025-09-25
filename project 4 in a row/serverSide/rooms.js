const db = require("./db");

function joinRoom(method, query, res) {
    if (method === "GET") {
        makeRoom(query, res);
    } else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 Not Found</h1>");
    }
}

async function makeRoom(query, res) {
    
    let username = query.get("username");
    let roomCode = query.get("roomCode");
    console.log("JOIN request:", { username, roomCode });

    if (username == null || roomCode == null) {
        res.writeHead(400, { "Content-Type": "text/html" });
        res.end("<h1>missing username or roomCode</h1>");
        return;
    }

    const [rows] = await db.query("SELECT player1, player2 FROM games WHERE roomCode = ?", [roomCode]);


    if (rows.length === 0) {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>room not found</h1>");
        return;
    }

    const game = rows[0];

    if (game.player1 && game.player2) {
        res.writeHead(400, { "Content-Type": "text/plain" });
        res.end("room already has 2 players");
        return;
    }


    if (game.player1 === username) {
        res.writeHead(400, { "Content-Type": "text/plain" });
        res.end("you are already player1, cannot join as player2");
        return;
    }

    if (game.player2 && game.player2 !== username) {
        res.writeHead(400, { "Content-Type": "text/plain" });
        res.end("room already has 2 players");
        return;
    }

    await db.query("UPDATE games SET player2 = ?, status = 'playing' WHERE roomCode = ?", [username, roomCode]);

    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("joined successfully as player2");
}

exports.joinRoom = joinRoom;
