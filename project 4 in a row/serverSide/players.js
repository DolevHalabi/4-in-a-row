const model=require("./model.js");

const players = {
    whoPlay: ["player1", "player2"],
    player1: model.getValue.red,
    player2: model.getValue.yellow
};

exports.players=players;