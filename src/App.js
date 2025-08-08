import { use, useEffect, useState } from "react";

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, ancho, onPlay }) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares, ancho)) {
      return;
    }

    const nextSquares = squares.slice();

    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares);
  }
  const winner = calculateWinner(squares, ancho);
  let status;

  if (winner) {
    status = "Winner: " + winner;
  } else {
    status = "Next Player: " + (xIsNext ? "X" : "O");
  }

  console.log(squares);
  console.log(squares.length / ancho);
  return (
    <>
      <div className="status">{status}</div>
      <div className="board">
        {[...Array(squares.length / ancho)].map((_, filaIndex) => {
          const start = filaIndex * ancho;
          const end = start + ancho;
          const filaSquares = squares.slice(start, end);

          return (
            <div key={filaIndex} className="board-row">
              {filaSquares.map((square, columnaIndex) => {
                const index = start + columnaIndex;
                return (
                  <Square
                    key={index}
                    value={square}
                    onSquareClick={() => handleClick(index)}
                  />
                );
              })}
            </div>
          );
        })}
      </div>
    </>
  );
}

function calculateWinner(squares, ancho) {
  // horizontal
  for (let i = 0; i < squares.length; i += ancho) {
    for (let j = 0; j < ancho - 2; j++) {
      const puntero = i + j;
      if (
        squares[puntero] &&
        squares[puntero] === squares[puntero + 1] &&
        squares[puntero] === squares[puntero + 2]
      ) {
        return squares[puntero];
      }
    }
  }

  //vertical
  const altura = squares.length / ancho;
  for (let columna = 0; columna < ancho; columna++) {
    // fila * ancho tablero + i = columna
    for (let fila = 0; fila < altura - 2; fila++) {
      const puntero = columna + (fila * ancho);
      if (
        squares[puntero] &&
        squares[puntero] === squares[1 * ancho + puntero] &&
        squares[puntero] === squares[2 * ancho + puntero]
      ) {
        return squares[puntero];
      }
    }
  }

  //diagonal principal
for (let i = 0; i < squares.length; i++) {
  for (let j = 0; j < altura - 2; j++) {
    const puntero = j * (ancho + 1);
    if (
      squares[puntero] &&
      squares[puntero] === squares[puntero + (ancho + 1)] &&
      squares[puntero] === squares[puntero + 2 * (ancho + 1)]
    ) {
      return squares[puntero];
    }
  }
}

  //diagonal secundaria
  for (let i = 0; i < squares.length; i++) {
    // fila * ancho tablero + col

    if (Math.floor(i / 3) + (i % 3) === 3 - 1) {
      let i = 0 * 3 + 2;
      if (
        squares[i] &&
        squares[i] === squares[1 * 3 + 1] &&
        squares[i] === squares[2 * 3 + 0]
      ) {
        return squares[i];
      }
    }
  }
  return null;
}

export default function Game() {
  const [ancho, setAncho] = useState(3);
  const [history, setHistory] = useState([Array(3 * ancho).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [currentHover, setCurrentHover] = useState(null);

  const xIsNext = currentMove % 2 === 0;
  const tableShow = currentHover !== null ? currentHover : currentMove;
  const currentSquares = history[tableShow];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function pageBoard({ alto, ancho }) {
    setAncho(ancho);
    setHistory([Array(alto * ancho).fill(null)]);
    setCurrentMove(0);
    setCurrentHover(null);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  const moves = history.map((squares, move) => {
    let description;
    if (move > 0) {
      description = "Ir al movimiento #" + move;
    } else {
      description = "Ir al inicio del juego";
    }
    return (
      <li key={move}>
        <button
          onMouseOver={() => setCurrentHover(move)}
          onMouseOut={() => setCurrentHover(null)}
          onClick={() => jumpTo(move)}
        >
          {" "}
          {description}
        </button>
      </li>
    );
  });

  return (
    <div className="game">
      <div className="game-board">
        <FormularioBoard onChange={pageBoard} />
        <br></br>
        <Board
          xIsNext={xIsNext}
          squares={currentSquares}
          onPlay={handlePlay}
          ancho={ancho}
        />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}

function FormularioBoard({ onChange }) {
  //onChange recibe una prop envia los datos al componente padre
  const [filas, setFilas] = useState(3);
  const [columnas, setColumnas] = useState(3);

  return (
    <form>
      <label>
        {" "}
        Filas:
        <input
          type="number"
          value={filas}
          onChange={(e) => setFilas(e.target.value)}
        />{" "}
      </label>
      <label>
        {" "}
        Columnas:{" "}
        <input
          type="number"
          value={columnas}
          onChange={(e) => setColumnas(e.target.value)}
        />{" "}
      </label>
      <button
        type="button"
        onClick={() =>
          onChange({ alto: parseInt(filas), ancho: parseInt(columnas) })
        }
      >
        Enviar
      </button>
    </form>
  );
}
