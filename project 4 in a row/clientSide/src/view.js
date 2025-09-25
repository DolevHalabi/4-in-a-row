function view() {
    const board = document.getElementById('boardBody');
    const newGameBtn = document.getElementById('newGame');

    function startNewGame(newG) {
        document.getElementById("newGameBtn").onclick = newG;
    }

    board.innerHTML = "";

    let _rows = 0;
    let _cols = 0;
    let matrixx = null;

    function creatTable(rows, cols, onclick) {
        _rows = rows;
        _cols = cols;
        matrixx = new Array(_rows);
        board.innerHTML = '';

        for (let i = 0; i < _rows; i++) {
            matrixx[i] = new Array(_cols);
            let row = document.createElement('tr');

            for (let j = 0; j < _cols; j++) {
                let col = document.createElement('td');
                col.innerHTML = '';
                col.onclick = () => onclick(j);
                row.appendChild(col);
                matrixx[i][j] = col;
            }
            board.appendChild(row);
        }
    }

    function lockcol(colIndex) {
        if (matrixx != null && colIndex < _cols) {
            for (let i = 0; i < _rows; i++) {
                matrixx[i][colIndex].classList.add('locked');
            }
        }
    }

    function draw(row, col, value) {
        if (matrixx != null && col < _cols && row < _rows) {
            if (value === "red") {
                matrixx[row][col].style.backgroundColor = "#e81e33ff";
            } else if (value === "yellow") {
                matrixx[row][col].style.backgroundColor = "#f3dc11ff";
            } else {
                matrixx[row][col].style.backgroundColor = "";
            }
        }
    }

    const getValue = {
        red: "red",
        yellow: "yellow"
    }

    return {
        draw,
        getValue,
        lockcol,
        creatTable,
        startNewGame
    };
}

export default view;