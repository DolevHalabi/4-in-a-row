
const { log } = require('console');
const http = require('http');
const url = require('url');
const model = require('./model');
const newGame = require('./newGame');
const turn = require("./turn");
const state = require("./state");
const players = require("./players");
const db = require('./db');
const rooms = require("./rooms");
const fs = require("fs");
const path = require("path");


const staticPath = path.join(__dirname, "staticFile");

const server = http.createServer((req, res) => {
    const method = req.method;
    const requrl = req.url;
    const parsedUrl = new URL(requrl, `http://${req.headers.host}`);
    const pathName = parsedUrl.pathname;
    const query = parsedUrl.searchParams;
    
    let filePath = path.join(staticPath, pathName === "/" ? "index.html" : pathName);

    if (fs.existsSync(filePath) && fs.lstatSync(filePath).isFile()) {
        const ext = path.extname(filePath);
        let contentType = "text/plain";
        switch (ext) {
            case ".html": contentType = "text/html"; break;
            case ".css": contentType = "text/css"; break;
            case ".js": contentType = "application/javascript"; break;
            case ".svg": contentType = "image/svg+xml"; break;
            case ".png": contentType = "image/png"; break;
            case ".jpg": contentType = "image/jpeg"; break;
        }
        fs.readFile(filePath, (err, data) => {
            if (err) {
                res.writeHead(500);
                res.end("Server Error");
            } else {
                res.writeHead(200, { "Content-Type": contentType });
                res.end(data);
            }
        });
        return;
    }

    res.setHeader('Access-Control-Allow-Origin', '*');
    if (pathName === '/turn') {
        turn.turn(method, query, res)
    } else if (pathName === '/newGame') {
        newGame.checkForNewGame(method, query, res)
    } else if (pathName === '/state') {
        state.state(method, query, res)
    } else if (pathName === '/joinRoom') {
        rooms.joinRoom(method, query, res);
    } else {
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>');
    }
})

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});





