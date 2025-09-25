import { sendHttpGetRequest, sendHttpPostRequest } from "./send.js";
export default controller;


function controller(view) {
    let username = document.getElementById('username');
    let gameBoard = null;

    function init() {
        view.startNewGame(newGame);
        document.getElementById("joinBtn").onclick = joinRoom;
    }

    let gameOver = false;

    function newGame() {
        let existingWinMsg = document.getElementById("winMessage");
        if (existingWinMsg) {
            existingWinMsg.remove();
            
        }
        gameOver = false;
        gameBoard=null;
        view.creatTable(6, 7, clickedByView);

        let usernameVal = document.getElementById("username").value;
        let roomCodeVal = document.getElementById("roomCode").value;

        sendHttpGetRequest(`http://localhost:3000/newGame?username=${usernameVal}&roomCode=${roomCodeVal}`, (data, status) => {
            if (status === 200) {
                console.log("New game started");
                render();
            } else {
                console.log("Failed to start new game");
            }
        });
    }


    function joinRoom() {
        console.log("join clicked");
        let usernameVal = document.getElementById("username").value;
        let roomCodeVal = document.getElementById("roomCode").value;

         gameBoard = null;

        sendHttpGetRequest(`http://localhost:3000/joinRoom?username=${usernameVal}&roomCode=${roomCodeVal}`, (data, status) => {
            if (status === 200) {
                console.log("Joined room: " + roomCodeVal);
                render();
            } else {
                console.error("Failed to join room");
            }
        });
    }


    function clickedByView(col) {
        let usernameVal = document.getElementById("username").value;
        let roomCodeVal = document.getElementById("roomCode").value;

        sendHttpGetRequest(`http://localhost:3000/turn?username=${usernameVal}&roomCode=${roomCodeVal}&col=${col}`, (data, status) => {
            if (status === 200) {
                console.log("Move result:", data);
            } else {
                console.error("Turn failed, status:", status);
            }
        });
    }

    gameOver = false;

    function render() {

        let roomCodeVal = document.getElementById("roomCode").value;

        sendHttpGetRequest('http://localhost:3000/state?roomCode=' + roomCodeVal, (data, status) => {
            if (status === 200) {
                let json = JSON.parse(data);
                let matrix = json.matrix;

                if (!gameBoard) {
                    view.creatTable(6, 7, clickedByView);
                    gameBoard = true;
                }

                if (matrix != null) {
                    for (let i = 0; i < matrix.length; i++) {
                        for (let j = 0; j < matrix[i].length; j++) {
                            if (matrix[i][j] === 'red') {
                                view.draw(i, j, "red");
                            } else if (matrix[i][j] === 'yellow') {
                                view.draw(i, j, "yellow");
                            } else {
                                view.draw(i, j, "");
                            }
                        }
                    }
                }

                if (json.whoWon && !gameOver) {
                    gameOver = true;
                    let msg = document.createElement("div");
                    msg.id = "winMessage";
                    msg.innerText = json.whoWon + " won";
                    msg.style.fontSize = "24px";
                    msg.style.fontWeight = "bold";
                    document.body.appendChild(msg);
                    console.log("Winner:", json.whoWon);
                } else {
                    console.log("Current turn:", json.turn);
                }

            } else {
                console.error("Failed to get game state:", status, data);
            }

            if (!gameOver) {
                setTimeout(render, 500);
            }
        });
    }


    return {
        init,
        render,
        joinRoom
    };
}